import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type {
  OutageReportInput,
  RegionOption,
  UtilityType,
} from '../types/environment';
import { validateOutageReport } from '../utils/outages';

interface ReportOutageModalProps {
  open: boolean;
  region: RegionOption;
  onClose: () => void;
  onSubmitReport: (input: OutageReportInput) => void;
}

export function ReportOutageModal({
  open,
  region,
  onClose,
  onSubmitReport,
}: ReportOutageModalProps) {
  const { t } = useLanguage();
  const [utility, setUtility] = useState<UtilityType>('electricity');
  const [neighborhood, setNeighborhood] = useState('');
  const [reason, setReason] = useState('');
  const [estimatedEnd, setEstimatedEnd] = useState('');
  const [errors, setErrors] = useState<{ neighborhood?: string; reason?: string }>({});

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateOutageReport({
      utility,
      neighborhood,
      reason,
      estimatedEnd,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    onSubmitReport({
      utility,
      neighborhood: neighborhood.trim(),
      reason: reason.trim(),
      estimatedEnd: estimatedEnd.trim() || '--:--',
    });

    setNeighborhood('');
    setReason('');
    setEstimatedEnd('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-xl shadow-lg">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2
              id="report-modal-title"
              className="font-display text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              {t.modals.reportTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {region.city} · {region.district}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.toolbar.close}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4" noValidate>
          <div>
            <label
              htmlFor="report-utility"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {t.modals.utilityType}
            </label>
            <select
              id="report-utility"
              value={utility}
              onChange={(e) => setUtility(e.target.value as UtilityType)}
              className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
            >
              <option value="electricity">{t.outages.electricity}</option>
              <option value="gas">{t.outages.gas}</option>
              <option value="water">{t.outages.water}</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="report-neighborhood"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {t.modals.neighborhoodLabel}
            </label>
            <input
              id="report-neighborhood"
              type="text"
              value={neighborhood}
              onChange={(e) => {
                setNeighborhood(e.target.value);
                if (errors.neighborhood) setErrors((prev) => ({ ...prev, neighborhood: undefined }));
              }}
              placeholder={t.modals.neighborhoodPlaceholder}
              className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
            />
            {errors.neighborhood && (
              <p className="text-xs text-red-600 dark:text-red-400 mt-1" role="alert">
                {errors.neighborhood}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="report-reason"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {t.modals.reasonLabel}
            </label>
            <textarea
              id="report-reason"
              rows={2}
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (errors.reason) setErrors((prev) => ({ ...prev, reason: undefined }));
              }}
              placeholder={t.modals.reasonPlaceholder}
              className="w-full p-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 resize-none"
            />
            {errors.reason && (
              <p className="text-xs text-red-600 dark:text-red-400 mt-1" role="alert">
                {errors.reason}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="report-end"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              {t.modals.estEndLabel}
            </label>
            <input
              id="report-end"
              type="text"
              value={estimatedEnd}
              onChange={(e) => setEstimatedEnd(e.target.value)}
              placeholder={t.modals.estEndPlaceholder}
              className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              {t.settings.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg cursor-pointer"
            >
              {t.modals.saveReport}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
