import { useEffect, useState } from 'react';
import { Flashlight, PhoneCall, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { startWhistleTone, stopWhistleTone } from '../utils/alarmAudio';

export function EmergencyToolsBar() {
  const { t } = useLanguage();
  const [whistleActive, setWhistleActive] = useState(false);
  const [torchOpen, setTorchOpen] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [sosLit, setSosLit] = useState(true);

  const emergencyHotlines = [
    { code: '112', label: t.emergency.h112, href: 'tel:112' },
    { code: '186', label: t.emergency.h186, href: 'tel:186' },
    { code: '187', label: t.emergency.h187, href: 'tel:187' },
    { code: '185', label: t.emergency.h185, href: 'tel:185' },
  ] as const;

  useEffect(() => {
    return () => {
      stopWhistleTone();
    };
  }, []);

  useEffect(() => {
    if (!torchOpen || !sosActive) {
      setSosLit(true);
      return;
    }

    const timer = window.setInterval(() => {
      setSosLit((prev) => !prev);
    }, 280);

    return () => window.clearInterval(timer);
  }, [torchOpen, sosActive]);

  useEffect(() => {
    if (!torchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTorchOpen(false);
        setSosActive(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [torchOpen]);

  const handleToggleWhistle = () => {
    if (whistleActive) {
      stopWhistleTone();
      setWhistleActive(false);
    } else {
      startWhistleTone();
      setWhistleActive(true);
    }
  };

  const handleCloseTorch = () => {
    setTorchOpen(false);
    setSosActive(false);
  };

  return (
    <>
      <section
        id="acil-araclar"
        aria-label={t.emergency.title}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-5 flex flex-col gap-2.5 sm:gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.emergency.title}
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.emergency.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="whistle-toggle-btn"
              aria-pressed={whistleActive}
              onClick={handleToggleWhistle}
              className={`h-10 sm:h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                whistleActive
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {whistleActive ? (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{whistleActive ? t.emergency.whistleStop : t.emergency.whistleStart}</span>
            </button>

            <button
              type="button"
              data-testid="torch-open-btn"
              onClick={() => setTorchOpen(true)}
              className="h-10 sm:h-9 px-3 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Flashlight className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.emergency.torchOpen}</span>
            </button>
          </div>
        </div>

        {/* Hairline-divided 4-column hotline links */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-0 sm:divide-x sm:divide-slate-100 sm:dark:divide-slate-800">
          {emergencyHotlines.map((item, index) => (
            <a
              key={item.code}
              href={item.href}
              data-testid={`hotline-${item.code}`}
              className={`group flex items-center justify-between gap-2 py-2.5 sm:py-1.5 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors ${
                index === 0 ? 'sm:pr-4' : 'sm:px-4'
              } px-2.5`}
            >
              <div>
                <div className="font-mono text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums leading-tight">
                  {item.code}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.label}
                </div>
              </div>
              <PhoneCall
                className="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      {torchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.emergency.torchOpen}
          data-testid="torch-overlay"
          className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-6 transition-colors duration-75 ${
            sosActive && !sosLit ? 'bg-black text-white' : 'bg-white text-slate-900'
          }`}
        >
          <div className="text-center mt-4">
            <p className="font-display text-sm font-semibold tracking-tight">
              {sosActive ? t.emergency.sosTitle : t.emergency.torchTitle}
            </p>
            <p className="text-xs opacity-70 mt-1">
              {t.emergency.torchDesc}
            </p>
          </div>

          <div className="bg-slate-900 text-white border border-slate-700 rounded-xl p-2 flex flex-wrap items-center justify-center gap-2 shadow-lg mb-4">
            <button
              type="button"
              data-testid="torch-sos-btn"
              aria-pressed={sosActive}
              onClick={() => setSosActive((prev) => !prev)}
              className={`h-10 px-4 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                sosActive
                  ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                  : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
              }`}
            >
              <Zap className="w-4 h-4" aria-hidden="true" />
              <span>{sosActive ? t.emergency.sosStop : t.emergency.sosStart}</span>
            </button>

            <button
              type="button"
              data-testid="torch-close-btn"
              onClick={handleCloseTorch}
              className="h-10 px-4 rounded-lg text-xs font-semibold bg-white text-slate-900 hover:bg-slate-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{t.emergency.torchClose}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
