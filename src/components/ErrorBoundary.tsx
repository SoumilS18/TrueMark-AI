import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends (Component as any) {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#050505]">
          <div className="glass-card max-w-md w-full text-center border border-red-500/30">
            <h2 className="text-2xl font-bold text-red-400 mb-4">System Anomaly Detected</h2>
            <p className="text-white/50 mb-6 font-mono text-sm">
              {this.state.error?.message || 'An unexpected error occurred in the forensic engine.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 glass rounded-xl hover:bg-white/10 transition-colors"
            >
              Restart Session
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
