import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { LocalNotifications } from '@capacitor/local-notifications';

const EARLY_WARNING_CHANNEL_ID = 'kentpanel_early_warning';
const DAILY_SUMMARY_CHANNEL_ID = 'kentpanel_daily_summary';
let channelsInitialized = false;

export function isNativeCapacitor(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function ensureNativeNotificationChannels(): Promise<void> {
  if (!isNativeCapacitor() || channelsInitialized) return;
  try {
    await LocalNotifications.createChannel({
      id: EARLY_WARNING_CHANNEL_ID,
      name: 'Deprem Erken Uyarı ve Sallantı',
      description: 'P/S dalgası erken uyarı ve acil sallantı bildirimleri',
      importance: 5,
      visibility: 1,
      vibration: true,
    });
    await LocalNotifications.createChannel({
      id: DAILY_SUMMARY_CHANNEL_ID,
      name: 'Günlük Hava ve Kesinti Özeti',
      description: 'Planlı saatlik hava durumu, AQI ve kesinti özeti',
      importance: 3,
      visibility: 1,
      vibration: false,
    });
    channelsInitialized = true;
  } catch {
    // Ignore channel errors on unsupported platforms
  }
}

export async function triggerNativeVibration(durationMs = 600): Promise<boolean> {
  if (isNativeCapacitor()) {
    try {
      await Haptics.impact({ style: ImpactStyle.Heavy });
      await Haptics.vibrate({ duration: durationMs });
      return true;
    } catch {
      // Fall back to navigator.vibrate below
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate([600, 200, 600, 200, 900, 250]);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export async function getUnifiedNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  if (isNativeCapacitor()) {
    try {
      const res = await LocalNotifications.checkPermissions();
      if (res.display === 'granted') return 'granted';
      if (res.display === 'denied') return 'denied';
      return 'default';
    } catch {
      return 'default';
    }
  }

  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestUnifiedNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  if (isNativeCapacitor()) {
    try {
      await ensureNativeNotificationChannels();
      const res = await LocalNotifications.requestPermissions();
      return res.display === 'granted' ? 'granted' : 'denied';
    } catch {
      return 'denied';
    }
  }

  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.requestPermission();
}

export async function ensureNotificationPermissionOnArm(): Promise<
  NotificationPermission | 'unsupported'
> {
  const current = await getUnifiedNotificationPermission();
  if (current === 'default') {
    return requestUnifiedNotificationPermission();
  }
  return current;
}

export async function sendUrgentOrSummaryNotification(options: {
  title: string;
  body: string;
  urgent?: boolean;
}): Promise<boolean> {
  if (isNativeCapacitor()) {
    try {
      await ensureNativeNotificationChannels();
      let perm = await LocalNotifications.checkPermissions();
      if (perm.display !== 'granted') {
        perm = await LocalNotifications.requestPermissions();
      }
      if (perm.display !== 'granted') return false;
      const id = Math.floor(Date.now() % 2_000_000_000);
      await LocalNotifications.schedule({
        notifications: [
          {
            id,
            title: options.title,
            body: options.body,
            channelId: options.urgent
              ? EARLY_WARNING_CHANNEL_ID
              : DAILY_SUMMARY_CHANNEL_ID,
            schedule: { at: new Date(Date.now() + 100), allowWhileIdle: true },
          },
        ],
      });
      return true;
    } catch {
      return false;
    }
  }

  if (typeof window !== 'undefined' && 'Notification' in window) {
    try {
      if (Notification.permission === 'granted') {
        new Notification(options.title, {
          body: options.body,
          tag: options.urgent ? 'kentpanel-deprem-uyari' : 'kentpanel-ozet',
          requireInteraction: Boolean(options.urgent),
        });
        return true;
      }
    } catch {
      return false;
    }
  }

  return false;
}

export async function syncNativeDailyNotificationSchedule(options: {
  enabled: boolean;
  timeHHMM: string;
  title: string;
  body: string;
}): Promise<void> {
  if (!isNativeCapacitor()) return;
  const DAILY_ID = 1001;
  try {
    await LocalNotifications.cancel({ notifications: [{ id: DAILY_ID }] });
    if (!options.enabled) return;

    const perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') return;

    await ensureNativeNotificationChannels();
    const [hourStr, minuteStr] = options.timeHHMM.split(':');
    const hour = Number(hourStr);
    const minute = Number(minuteStr);
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) return;

    await LocalNotifications.schedule({
      notifications: [
        {
          id: DAILY_ID,
          title: options.title,
          body: options.body,
          channelId: DAILY_SUMMARY_CHANNEL_ID,
          schedule: {
            on: { hour, minute },
            repeats: true,
            allowWhileIdle: true,
          },
        },
      ],
    });
  } catch {
    // Ignore scheduling failure on non-native / restricted devices
  }
}

export async function getUnifiedCurrentPosition(): Promise<{
  lat: number;
  lon: number;
}> {
  if (isNativeCapacitor()) {
    await Geolocation.requestPermissions();
    const pos = await Geolocation.getCurrentPosition({
      enableHighAccuracy: false,
      timeout: 8000,
    });
    return {
      lat: pos.coords.latitude,
      lon: pos.coords.longitude,
    };
  }

  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation unsupported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        }),
      (err) => reject(err),
      { timeout: 8000, maximumAge: 60_000 }
    );
  });
}
