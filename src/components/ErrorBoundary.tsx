import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(_error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: 'An unexpected application error interrupted this workspace. Reload the page and try again. If it continues, contact support.',
    };
  }

  componentDidCatch(_error: Error, _info: React.ErrorInfo): void {
    // Avoid logging raw exception text or component state that may contain user data.
    console.error('Application error boundary triggered.');
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-slate-900 dark:bg-[#07090E] dark:text-[#F1F5F9] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-slate-50 dark:bg-[#0F141F] border border-slate-200 dark:border-[#1E293B] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]">
                Application State Interrupted
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
