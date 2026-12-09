import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';

export interface ToastItem {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
}

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2 no-print"
    >
      {toasts.map((toast) => {
        const iconMap = {
          success: <CheckCircle2 className="h-4 w-4 text-[#258B70] shrink-0" />,
          warning: <AlertTriangle className="h-4 w-4 text-[#E8A23A] shrink-0" />,
          error: <XCircle className="h-4 w-4 text-[#D9534F] shrink-0" />,
          info: <Info className="h-4 w-4 text-[#2878B5] shrink-0" />,
        };
        return (
          <div
            key={toast.id}
            role="status"
            className="flex items-start gap-3 rounded-lg border border-[#E4EAF1] bg-white px-4 py-3 text-sm text-[#243447] shadow-md"
          >
            <div className="mt-0.5">{iconMap[toast.type]}</div>
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Tutup notifikasi"
              className="rounded p-1 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#243447] focus-visible:outline-2 focus-visible:outline-[#2878B5]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  destructive = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#163A5F]/40 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-md rounded-xl border border-[#E4EAF1] bg-white p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 rounded-lg p-2 ${
              destructive ? 'bg-[#D9534F]/10 text-[#D9534F]' : 'bg-[#2878B5]/10 text-[#2878B5]'
            }`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 id="confirm-dialog-title" className="text-base font-semibold text-[#163A5F]">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#718096]">{description}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-10 rounded-lg border border-[#E4EAF1] bg-white px-4 py-2 text-sm font-medium text-[#243447] transition-colors hover:bg-[#F5F8FC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2878B5]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2878B5] ${
              destructive
                ? 'bg-[#D9534F] hover:bg-[#c54642]'
                : 'bg-[#163A5F] hover:bg-[#1e4b7a]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function FieldLabel({
  htmlFor,
  label,
  hint,
  required,
}: {
  htmlFor?: string;
  label: string;
  hint?: string;
  required?: boolean;
}) {
  return (
    <div className="mb-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-[#243447]">
        {label}
        {required && <span className="ml-1 text-[#D9534F]">*</span>}
      </label>
      {hint && <p className="mt-0.5 text-xs leading-relaxed text-[#4A5E73]">{hint}</p>}
    </div>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full min-h-10 rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3.5 py-2 text-sm text-[#163A5F] placeholder:text-[#4B5F74] transition-colors focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none focus:ring-2 focus:ring-[#163A5F]/15 ${
        props.className || ''
      }`}
    />
  );
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3.5 py-2.5 text-sm leading-relaxed text-[#163A5F] placeholder:text-[#4B5F74] transition-colors focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none focus:ring-2 focus:ring-[#163A5F]/15 ${
        props.className || ''
      }`}
    />
  );
}

export function ProgressBar({
  value,
  tone = 'blue',
  showLabel = false,
}: {
  value: number;
  tone?: 'navy' | 'blue' | 'teal' | 'maroon' | 'forest';
  showLabel?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const color =
    tone === 'teal'
      ? 'bg-[#258B70]'
      : tone === 'navy'
      ? 'bg-[#163A5F]'
      : tone === 'maroon'
      ? 'bg-[#5B1722]'
      : tone === 'forest'
      ? 'bg-[#14422D]'
      : 'bg-[#2878B5]';

  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E4EAF1]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-10 text-right font-mono text-xs font-medium text-[#243447] tabular-nums">
          {clamped}%
        </span>
      )}
    </div>
  );
}

export function EmptyStateCard({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E4EAF1] bg-white px-6 py-12 text-center">
      <div className="mb-3 rounded-xl bg-[#F5F8FC] p-3 text-[#2878B5]">{icon}</div>
      <h3 className="text-base font-semibold text-[#163A5F]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#718096]">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 min-h-10 rounded-lg bg-[#163A5F] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1f4f7f] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2878B5]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#76ABAE] p-6">
          <div className="max-w-md rounded-xl border border-[#E4EAF1] bg-white p-6 text-center shadow-sm space-y-3">
            <h1 className="font-display text-lg font-bold text-[#163A5F]">
              Terjadi Kendala Tampilan
            </h1>
            <p className="text-sm leading-relaxed text-[#718096]">
              Ruang kerja mengalami gangguan sementara. Data lokal Anda tetap aman di peramban
              perangkat ini.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-10 rounded-lg bg-[#163A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#1e4d7d]"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

