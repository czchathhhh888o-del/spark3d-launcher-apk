import React from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function formatReadableError(raw: string): string {
  if (!raw) return 'Something went wrong.';
  try {
    const parsed = JSON.parse(raw) as { error?: string; operationType?: string; path?: string };
    if (parsed?.error) {
      return `${parsed.error}${parsed.path ? ` (${parsed.operationType || 'op'} at ${parsed.path})` : ''}`;
    }
  } catch {
    // Plain error string
  }
  return raw;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: formatReadableError(error?.message || 'Something went wrong.'),
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[#F8FAFC] dark:bg-[#0B1120] text-center">
          <div className="max-w-md space-y-4 bg-white dark:bg-[#111827] p-6 rounded-xl border border-slate-200 dark:border-slate-800">
            <h1 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Unable to load KaamTool
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 break-words leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[42px] px-5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
