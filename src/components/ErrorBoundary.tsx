import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application boundary caught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render() {
    if (this.state.hasError) {
      let friendly = 'Something went wrong while loading this celebration page.';
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed?.error) {
          friendly = `Database access note: ${parsed.error}`;
        }
      } catch {
        if (this.state.errorMessage) {
          friendly = this.state.errorMessage;
        }
      }

      return (
        <div className="min-h-screen bg-[#060911] text-[#F4F1EA] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#0C1324] border border-white/15 rounded-2xl p-8 space-y-5">
            <p className="text-xs font-mono text-[#F5C451]">Recovery Mode</p>
            <h1 className="text-2xl font-display font-semibold tracking-tight text-white">
              We paused to protect your session
            </h1>
            <p className="text-sm text-white/75 leading-relaxed">{friendly}</p>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2 text-sm font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] transition-colors"
            >
              Return to Birthday Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
