import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  BellOff,
  Radio,
  RefreshCw,
  ShieldAlert,
  Siren,
  Timer,
  Vibrate,
  Volume2,
} from 'lucide-react';
import {
  subscribeEmscLiveStream,
  type SeismicStreamStatus,
} from '../services/earthquakeService';
import type { RegionOption } from '../types/environment';
import {
  startEmergencyAlarm,
  stopEmergencyAlarm,
  unlockAudioContext,
} from '../utils/alarmAudio';
import {
  calculateDistanceKm,
  classifyMagnitude,
  computeAccelerationDelta,
  computeTiltDelta,
  estimateWaveArrival,
  evaluateMultiSensorSeismic,
  getPWaveThreshold,
  getSensorSampleIntervalMs,
  getShakeThreshold,
  isNearbySignificantQuake,
  type EarthquakeEvent,
  type GyroSample,
  type OrientationSample,
  type ShakeSample,
  type ShakeSensitivity,
} from '../utils/earthquake';
import {
  ensureNotificationPermissionOnArm,
  sendUrgentOrSummaryNotification,
} from '../utils/nativeBridge';
import { useLanguage } from '../contexts/LanguageContext';
import { translateMagnitudeSeverity } from '../utils/i18n';

interface EarlyWarningState {
  event: EarthquakeEvent;
  distanceKm: number;
  remainingSec: number;
  isSimulation: boolean;
}

interface SensorTelemetry {
  accel: number;
  gyro: number;
  tilt: number;
}

interface EarthquakePanelProps {
  region: RegionOption;
  events: EarthquakeEvent[];
  loading: boolean;
  sourceLabel: 'live' | 'cached';
  updatedAt: string;
  defaultSensitivity: ShakeSensitivity;
  defaultMinMagnitude: number;
  alarmSoundEnabled: boolean;
  alarmVibrationEnabled: boolean;
  powerSaverActive?: boolean;
  onRefresh: () => void;
  onSensorStateChange?: (active: boolean) => void;
  onIncomingLiveQuake?: (event: EarthquakeEvent) => void;
  onNotificationPermissionChange?: (perm: NotificationPermission | 'unsupported') => void;
}

export function EarthquakePanel({
  region,
  events,
  loading,
  sourceLabel,
  updatedAt,
  defaultSensitivity,
  defaultMinMagnitude,
  alarmSoundEnabled,
  alarmVibrationEnabled,
  powerSaverActive = false,
  onRefresh,
  onSensorStateChange,
  onIncomingLiveQuake,
  onNotificationPermissionChange,
}: EarthquakePanelProps) {
  const { t, localeCode } = useLanguage();
  const [sensorActive, setSensorActive] = useState(false);
  const [sensitivity, setSensitivity] = useState<ShakeSensitivity>(defaultSensitivity);
  const [sensorMessage, setSensorMessage] = useState<string | null>(null);
  const [sensorTelemetry, setSensorTelemetry] = useState<SensorTelemetry>({
    accel: 0,
    gyro: 0,
    tilt: 0,
  });
  const [streamStatus, setStreamStatus] = useState<SeismicStreamStatus>('disconnected');

  const [pWaveWarning, setPWaveWarning] = useState<string | null>(null);
  const [earlyWarning, setEarlyWarning] = useState<EarlyWarningState | null>(null);

  const [alarmActive, setAlarmActive] = useState(false);
  const [alarmReason, setAlarmReason] = useState<string | null>(null);
  const [minMagFilter, setMinMagFilter] = useState<number>(defaultMinMagnitude);

  const prevSampleRef = useRef<ShakeSample | null>(null);
  const prevOrientationRef = useRef<OrientationSample | null>(null);
  const latestTiltDeltaRef = useRef<number>(0);
  const lastOrientationSampleRef = useRef<number>(0);
  const pWaveStreakRef = useRef<number>(0);
  const lastPWaveAtRef = useRef<number>(0);
  const lastSeenQuakeIdRef = useRef<string | null>(null);
  const alarmCooldownRef = useRef<number>(0);
  const lastMotionSampleRef = useRef<number>(0);
  const lastTelemetryUiUpdateRef = useRef<number>(0);

  useEffect(() => {
    setSensitivity(defaultSensitivity);
  }, [defaultSensitivity]);

  useEffect(() => {
    setMinMagFilter(defaultMinMagnitude);
  }, [defaultMinMagnitude]);

  const triggerAlarm = useCallback(
    (reasonText: string, notificationTitle?: string) => {
      const now = Date.now();
      if (now - alarmCooldownRef.current < 1500 && alarmActive) return;
      alarmCooldownRef.current = now;
      startEmergencyAlarm({
        soundEnabled: alarmSoundEnabled,
        vibrationEnabled: alarmVibrationEnabled,
      });
      setAlarmActive(true);
      setAlarmReason(reasonText);
      void sendUrgentOrSummaryNotification({
        title: notificationTitle ?? `${t.earthquake.liveNotifPrefix} · ${t.earthquake.activeAlarmTitle}`,
        body: reasonText,
        urgent: true,
      });
    },
    [alarmActive, alarmSoundEnabled, alarmVibrationEnabled, t.earthquake.liveNotifPrefix, t.earthquake.activeAlarmTitle]
  );

  const activateEarlyWarning = useCallback(
    (event: EarthquakeEvent, isSimulation = false) => {
      const est = estimateWaveArrival(event, region.lat, region.lon);
      setEarlyWarning({
        event,
        distanceKm: est.distanceKm,
        remainingSec: est.sWaveRemainingSec,
        isSimulation,
      });

      const alarmMsg = `${t.earthquake.liveNotifPrefix}: ${est.distanceKm} km · M${event.magnitude.toFixed(1)} (${event.place}). ${t.earthquake.sWavePrefix} ${est.sWaveRemainingSec} s. ${t.earthquake.dropCoverHold}`;

      startEmergencyAlarm({
        soundEnabled: alarmSoundEnabled,
        vibrationEnabled: alarmVibrationEnabled,
      });
      setAlarmActive(true);
      setAlarmReason(alarmMsg);

      void sendUrgentOrSummaryNotification({
        title: isSimulation
          ? t.earthquake.simNotifTitle
          : `${t.earthquake.liveNotifPrefix} · M${event.magnitude.toFixed(1)} (${est.distanceKm} km)`,
        body: alarmMsg,
        urgent: true,
      });
    },
    [
      region.lat,
      region.lon,
      alarmSoundEnabled,
      alarmVibrationEnabled,
      t.earthquake.liveNotifPrefix,
      t.earthquake.sWavePrefix,
      t.earthquake.dropCoverHold,
      t.earthquake.simNotifTitle,
    ]
  );

  const handleStopAlarm = useCallback(() => {
    stopEmergencyAlarm();
    setAlarmActive(false);
    setAlarmReason(null);
    setPWaveWarning(null);
    setEarlyWarning(null);
  }, []);

  // Stop alarm on unmount
  useEffect(() => {
    return () => {
      stopEmergencyAlarm();
    };
  }, []);

  // Live 1Hz countdown for active S-wave early warning
  useEffect(() => {
    if (!earlyWarning || earlyWarning.remainingSec <= 0) return;
    const timer = window.setInterval(() => {
      setEarlyWarning((prev) => {
        if (!prev) return null;
        if (prev.remainingSec <= 1) {
          return { ...prev, remainingSec: 0 };
        }
        return { ...prev, remainingSec: prev.remainingSec - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [earlyWarning !== null && earlyWarning.remainingSec > 0]);

  // Connect real-time EMSC WebSocket stream only when sensor/early-warning is armed
  useEffect(() => {
    if (!sensorActive) {
      setStreamStatus('disconnected');
      return;
    }

    const unsubscribe = subscribeEmscLiveStream((liveEvent) => {
      onIncomingLiveQuake?.(liveEvent);
      const est = estimateWaveArrival(liveEvent, region.lat, region.lon);
      if (est.isEarlyWarningCandidate) {
        activateEarlyWarning(liveEvent, false);
      }
      if (isNearbySignificantQuake(liveEvent, region.lat, region.lon)) {
        triggerAlarm(
          `${liveEvent.place} M${liveEvent.magnitude.toFixed(1)} (${est.distanceKm} km)`
        );
      }
    }, setStreamStatus);

    return unsubscribe;
  }, [
    sensorActive,
    region.lat,
    region.lon,
    onIncomingLiveQuake,
    activateEarlyWarning,
    triggerAlarm,
  ]);

  // Watch polled earthquakes as secondary safeguard for early warning & alarm
  useEffect(() => {
    if (events.length === 0) return;
    const latest = events[0];
    if (lastSeenQuakeIdRef.current === null) {
      lastSeenQuakeIdRef.current = latest.id;
      return;
    }
    if (latest.id !== lastSeenQuakeIdRef.current) {
      lastSeenQuakeIdRef.current = latest.id;
      if (sensorActive) {
        const est = estimateWaveArrival(latest, region.lat, region.lon);
        if (est.isEarlyWarningCandidate) {
          activateEarlyWarning(latest, false);
        }
        if (isNearbySignificantQuake(latest, region.lat, region.lon)) {
          triggerAlarm(
            `M${latest.magnitude} (${latest.place})`
          );
        }
      }
    }
  }, [events, sensorActive, region.lat, region.lon, activateEarlyWarning, triggerAlarm]);

  useEffect(() => {
    onSensorStateChange?.(sensorActive);
  }, [sensorActive, onSensorStateChange]);

  // Multi-sensor seismic monitoring: Accelerometer + Gyroscope + Orientation/Tilt
  useEffect(() => {
    if (!sensorActive) {
      prevSampleRef.current = null;
      prevOrientationRef.current = null;
      latestTiltDeltaRef.current = 0;
      pWaveStreakRef.current = 0;
      setSensorTelemetry({ accel: 0, gyro: 0, tilt: 0 });
      return;
    }

    const sampleIntervalMs = getSensorSampleIntervalMs(powerSaverActive);

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta === null || event.gamma === null) return;
      const now = Date.now();
      if (now - lastOrientationSampleRef.current < 240) return;
      lastOrientationSampleRef.current = now;

      const currentTilt: OrientationSample = {
        beta: event.beta,
        gamma: event.gamma,
      };
      latestTiltDeltaRef.current = computeTiltDelta(
        currentTilt,
        prevOrientationRef.current
      );
      prevOrientationRef.current = currentTilt;
    };

    const handleMotion = (event: DeviceMotionEvent) => {
      const now = Date.now();
      if (now - lastMotionSampleRef.current < sampleIntervalMs) return;
      lastMotionSampleRef.current = now;

      const acc = event.accelerationIncludingGravity ?? event.acceleration;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;

      const sample: ShakeSample = {
        x: acc.x ?? 0,
        y: acc.y ?? 0,
        z: acc.z ?? 0,
      };
      const accelDelta = computeAccelerationDelta(sample, prevSampleRef.current);
      prevSampleRef.current = sample;

      const rot = event.rotationRate;
      const gyro: GyroSample | null =
        rot && (rot.alpha !== null || rot.beta !== null || rot.gamma !== null)
          ? {
              alpha: rot.alpha ?? 0,
              beta: rot.beta ?? 0,
              gamma: rot.gamma ?? 0,
            }
          : null;

      const evalResult = evaluateMultiSensorSeismic({
        accelDelta,
        gyro,
        tiltDeltaDeg: latestTiltDeltaRef.current,
        sensitivity,
      });

      if (evalResult.sWaveDetected) {
        pWaveStreakRef.current = 0;
        if (document.visibilityState !== 'hidden') {
          setSensorTelemetry({
            accel: Number(evalResult.accelDelta.toFixed(1)),
            gyro: Math.round(evalResult.gyroDegPerSec),
            tilt: Number(evalResult.tiltDeltaDeg.toFixed(1)),
          });
        }
        triggerAlarm(
          `${t.earthquake.activeAlarmTitle} (${t.earthquake.accel} ${evalResult.accelDelta.toFixed(1)} m/s², ${t.earthquake.gyro} ${Math.round(evalResult.gyroDegPerSec)}°/s)`,
          `${t.earthquake.liveNotifPrefix} · ${t.earthquake.activeAlarmTitle}`
        );
        return;
      }

      if (evalResult.pWaveDetected) {
        pWaveStreakRef.current += 1;
        if (pWaveStreakRef.current >= 2 && now - lastPWaveAtRef.current > 4000) {
          lastPWaveAtRef.current = now;
          const pMsg = `${t.earthquake.pWaveMsgPrefix} (${evalResult.accelDelta.toFixed(1)} m/s²). ${t.earthquake.dropCoverHold}`;
          setPWaveWarning(pMsg);
          triggerAlarm(pMsg, `${t.earthquake.liveNotifPrefix} · ${t.earthquake.eewHeader}`);
        }
      } else {
        pWaveStreakRef.current = 0;
      }

      if (
        document.visibilityState !== 'hidden' &&
        now - lastTelemetryUiUpdateRef.current >= 750
      ) {
        lastTelemetryUiUpdateRef.current = now;
        const nextAccel = Number(evalResult.accelDelta.toFixed(1));
        const nextGyro = Math.round(evalResult.gyroDegPerSec);
        const nextTilt = Number(evalResult.tiltDeltaDeg.toFixed(1));
        setSensorTelemetry((prev) =>
          prev.accel === nextAccel &&
          prev.gyro === nextGyro &&
          prev.tilt === nextTilt
            ? prev
            : { accel: nextAccel, gyro: nextGyro, tilt: nextTilt }
        );
      }
    };

    window.addEventListener('devicemotion', handleMotion, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, {
      passive: true,
    });
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [sensorActive, sensitivity, powerSaverActive, triggerAlarm, t]);

  const handleToggleSensor = async () => {
    if (sensorActive) {
      setSensorActive(false);
      setSensorMessage(null);
      setPWaveWarning(null);
      return;
    }

    void unlockAudioContext();
    void ensureNotificationPermissionOnArm().then((perm) => {
      onNotificationPermissionChange?.(perm);
    });

    const DeviceMotionWithPerm = window.DeviceMotionEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    const DeviceOrientationWithPerm = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    let motionPermitted = true;
    if (typeof DeviceMotionWithPerm?.requestPermission === 'function') {
      try {
        const perm = await DeviceMotionWithPerm.requestPermission();
        if (perm !== 'granted') motionPermitted = false;
      } catch {
        motionPermitted = false;
      }
    }
    if (typeof DeviceOrientationWithPerm?.requestPermission === 'function') {
      try {
        await DeviceOrientationWithPerm.requestPermission();
      } catch {
        // Optional tilt permission
      }
    }

    if (!('DeviceMotionEvent' in window)) {
      setSensorMessage(t.earthquake.sensorNoHwMsg);
    } else if (!motionPermitted) {
      setSensorMessage(t.earthquake.sensorDeniedMsg);
    } else {
      setSensorMessage(
        `${t.earthquake.sensorArmedMsg} (${getPWaveThreshold(sensitivity)} m/s²)`
      );
    }

    setSensorActive(true);
  };

  const handleTestAlarm = () => {
    void unlockAudioContext();
    triggerAlarm(t.earthquake.testAlarmReason);
  };

  const handleSimulateEarlyWarning = () => {
    void unlockAudioContext();
    void ensureNotificationPermissionOnArm().then((perm) => {
      onNotificationPermissionChange?.(perm);
    });
    const now = Date.now();
    const simulatedQuake: EarthquakeEvent = {
      id: `sim-${now}`,
      magnitude: 5.2,
      depthKm: 10.5,
      place: 'Marmara Denizi · Test Merkez Üssü',
      lat: region.lat - 0.15,
      lon: region.lon - 1.15,
      timeIso: new Date(now - 5000).toISOString(),
      source: 'EMSC',
    };
    activateEarlyWarning(simulatedQuake, true);
  };

  const filteredEvents = events
    .filter((ev) => ev.magnitude >= minMagFilter)
    .slice(0, 6);

  return (
    <section
      id="deprem"
      aria-label={t.earthquake.title}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
    >
      {/* Active S-Wave Early Warning Countdown Banner */}
      {earlyWarning && (
        <div
          role="alert"
          data-testid="early-warning-banner"
          className="px-4 sm:px-5 py-3 bg-amber-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
        >
          <div className="flex items-start sm:items-center gap-3">
            <Timer className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-sm font-bold">
                  {t.earthquake.eewHeader} · M{earlyWarning.event.magnitude.toFixed(1)} ({earlyWarning.distanceKm} km)
                </p>
                {earlyWarning.isSimulation && (
                  <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-white/20">
                    {t.earthquake.simBadge}
                  </span>
                )}
              </div>
              <p className="text-xs text-amber-50 tabular-nums mt-0.5">
                {earlyWarning.remainingSec > 0 ? (
                  <>
                    {t.earthquake.sWavePrefix}{' '}
                    <strong className="font-mono text-sm">
                      {earlyWarning.remainingSec} s
                    </strong>{' '}
                    · {t.earthquake.dropCoverHold}
                  </>
                ) : (
                  t.earthquake.sWaveArrived
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStopAlarm}
            className="px-3 py-1.5 text-xs font-bold text-amber-800 bg-white hover:bg-amber-50 rounded-lg inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-center"
          >
            <BellOff className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.earthquake.silenceAlarm}</span>
          </button>
        </div>
      )}

      {/* Stage 1 P-Wave Precursor Banner */}
      {pWaveWarning && !alarmActive && (
        <div
          role="alert"
          data-testid="pwave-warning-banner"
          className="px-4 sm:px-5 py-2.5 bg-orange-600 text-white flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <p className="text-xs font-semibold">{pWaveWarning}</p>
          </div>
          <button
            type="button"
            onClick={() => setPWaveWarning(null)}
            className="text-xs font-bold underline shrink-0 cursor-pointer"
          >
            {t.toolbar.close}
          </button>
        </div>
      )}

      {/* Active Main Alarm Banner */}
      {alarmActive && (
        <div
          role="alert"
          data-testid="earthquake-alarm-banner"
          className="px-5 py-3.5 bg-red-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <Siren className="w-5 h-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold">
                {t.earthquake.activeAlarmTitle}
              </p>
              <p className="text-xs text-red-100">
                {alarmReason ?? t.earthquake.dropCoverHold}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleStopAlarm}
            className="px-4 py-2 text-xs font-bold text-red-700 bg-white hover:bg-red-50 rounded-lg inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <BellOff className="w-4 h-4" aria-hidden="true" />
            <span>{t.earthquake.stopAlert}</span>
          </button>
        </div>
      )}

      {/* Header & Shake Sensor Controls */}
      <div className="p-3.5 sm:p-5 border-b border-slate-100 dark:border-slate-800 space-y-3 sm:space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.earthquake.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums flex flex-wrap items-center gap-1.5">
              <span>
                {t.earthquake.streamPrefix} <span aria-hidden="true">·</span>{' '}
                {sourceLabel === 'live' ? t.earthquake.live : t.earthquake.cached}{' '}
                <span aria-hidden="true">·</span> {t.earthquake.lastCheck} {updatedAt}
              </span>
              {sensorActive && (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                  <Radio className="w-3 h-3" aria-hidden="true" />
                  {streamStatus === 'connected'
                    ? t.earthquake.streamConnected
                    : streamStatus === 'connecting'
                      ? t.earthquake.streamConnecting
                      : t.earthquake.streamStandby}
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="sensor-toggle-btn"
              aria-pressed={sensorActive}
              onClick={handleToggleSensor}
              className={`h-9 px-3 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                sensorActive
                  ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                  : 'bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 text-white'
              }`}
            >
              <Vibrate className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {sensorActive ? t.earthquake.armedBtn : t.earthquake.armBtn}
              </span>
            </button>

            <button
              type="button"
              data-testid="simulate-early-warning-btn"
              onClick={handleSimulateEarlyWarning}
              className="h-9 px-2.5 sm:px-3 text-xs font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-950 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Timer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.earthquake.eewTestBtn}</span>
            </button>

            <button
              type="button"
              data-testid="test-alarm-btn"
              onClick={handleTestAlarm}
              className="h-9 px-2.5 sm:px-3 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.earthquake.alarmTestBtn}</span>
            </button>

            <button
              type="button"
              onClick={onRefresh}
              aria-label={t.toolbar.refresh}
              className="h-9 w-9 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg inline-flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Sensor Configuration & Live Telemetry Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="shake-sensitivity"
              className="text-slate-600 dark:text-slate-400 font-medium"
            >
              {t.earthquake.sensitivityLabel}
            </label>
            <select
              id="shake-sensitivity"
              value={sensitivity}
              onChange={(e) => setSensitivity(e.target.value as ShakeSensitivity)}
              className="h-9 sm:h-8 px-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
            >
              <option value="high">
                {t.earthquake.sensHigh} ({getShakeThreshold('high')} m/s²)
              </option>
              <option value="medium">
                {t.earthquake.sensMedium} ({getShakeThreshold('medium')} m/s²)
              </option>
              <option value="low">
                {t.earthquake.sensLow} ({getShakeThreshold('low')} m/s²)
              </option>
            </select>

            {sensorActive && (
              <span
                data-testid="sensor-telemetry"
                className="inline-flex flex-wrap items-center gap-1.5 font-mono text-emerald-700 dark:text-emerald-400 tabular-nums"
              >
                <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {t.earthquake.accel}: {sensorTelemetry.accel.toFixed(1)} m/s² ·{' '}
                  {t.earthquake.gyro}: {sensorTelemetry.gyro}°/s · {t.earthquake.tilt}:{' '}
                  {sensorTelemetry.tilt.toFixed(1)}°
                </span>
              </span>
            )}
          </div>

          <div
            role="tablist"
            aria-label={t.settings.defaultMinMagLabel}
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
          >
            {[
              { min: 0, label: t.earthquake.all },
              { min: 3.0, label: '3.0+' },
              { min: 4.0, label: '4.0+' },
            ].map((item) => {
              const active = minMagFilter === item.min;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMinMagFilter(item.min)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer tabular-nums ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {sensorMessage && (
          <p className="text-xs text-slate-600 dark:text-slate-300" role="status">
            {sensorMessage}
          </p>
        )}
      </div>

      {/* Live Earthquake List */}
      {loading && events.length === 0 ? (
        <div className="px-5 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
          {t.earthquake.loadingList}
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="px-5 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
          {t.earthquake.emptyList}
        </div>
      ) : (
        <ul
          data-testid="earthquake-list"
          className="divide-y divide-slate-100 dark:divide-slate-800"
        >
          {filteredEvents.map((ev) => {
            const sev = classifyMagnitude(ev.magnitude);
            const sevLabel = translateMagnitudeSeverity(ev.magnitude, t);
            const distKm = calculateDistanceKm(
              region.lat,
              region.lon,
              ev.lat,
              ev.lon
            );
            const timeFormatted = new Date(ev.timeIso).toLocaleTimeString(
              localeCode,
              { hour: '2-digit', minute: '2-digit' }
            );

            return (
              <li
                key={ev.id}
                data-testid="earthquake-row"
                className="px-3.5 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-3 sm:gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-14 shrink-0">
                    <div
                      className={`font-mono text-base font-bold tabular-nums ${sev.textClass}`}
                    >
                      {ev.magnitude.toFixed(1)}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {sevLabel}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {ev.place}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {t.earthquake.depth} {ev.depthKm} km <span aria-hidden="true">·</span>{' '}
                      {region.district} {t.earthquake.kmAway} {distKm} km{' '}
                      <span aria-hidden="true">·</span> {ev.source}
                    </p>
                  </div>
                </div>

                <div className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums shrink-0">
                  {timeFormatted}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="px-3.5 sm:px-5 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
        {t.earthquake.scienceNote}
      </div>
    </section>
  );
}
