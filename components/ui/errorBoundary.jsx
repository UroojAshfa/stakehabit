"use client";

import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

// Error Boundary Class Component (required for error catching)
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
    
    // You can also log the error to an error reporting service here
    // logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback 
          error={this.state.error}
          resetError={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}

// Error Fallback UI
function ErrorFallback({ error, resetError }) {
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
          {/* Error Icon */}
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>

          {/* Error Message */}
          <h1 className="text-2xl font-bold text-slate-900 text-center mb-2">
            Oops! Something went wrong
          </h1>
          <p className="text-slate-600 text-center mb-8">
            We encountered an unexpected error. Don't worry, your data is safe.
          </p>

          {/* Error Details (Development only) */}
          {isDevelopment && error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <h3 className="text-sm font-semibold text-red-900 mb-2">Error Details (Dev Mode):</h3>
              <pre className="text-xs text-red-800 overflow-auto max-h-40">
                {error.toString()}
              </pre>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={resetError}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Try Again
            </button>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Go to Dashboard
            </button>
          </div>

          {/* Help Text */}
          <p className="text-sm text-slate-500 text-center mt-6">
            If this problem persists, please contact support or try refreshing the page.
          </p>
        </div>
      </div>
    </div>
  );
}

// Inline Error Message (for smaller errors)
export function InlineError({ message, onRetry }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
      <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-3" />
      <h3 className="font-semibold text-red-900 mb-2">Error</h3>
      <p className="text-sm text-red-700 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors inline-flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      )}
    </div>
  );
}

// Example usage
export default function ErrorBoundaryDemo() {
  const [shouldError, setShouldError] = React.useState(false);
  const [showInlineError, setShowInlineError] = React.useState(false);

  if (shouldError) {
    throw new Error('This is a test error to demonstrate the error boundary!');
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-900 mb-8">Error Boundary Demo</h1>

          {/* Demo Controls */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Test Error Handling</h2>
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={() => setShouldError(true)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
              >
                Trigger Error Boundary
              </button>
              <button
                onClick={() => setShowInlineError(!showInlineError)}
                className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Toggle Inline Error
              </button>
            </div>

            {showInlineError && (
              <InlineError 
                message="Failed to load challenges. Please check your connection and try again."
                onRetry={() => {
                  console.log('Retrying...');
                  setShowInlineError(false);
                }}
              />
            )}
          </div>

          {/* How to Use */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-4">How to Use</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">1. Wrap your app with ErrorBoundary:</h3>
                <code className="block bg-slate-50 p-4 rounded text-xs overflow-auto">
{`// app/layout.js
import ErrorBoundary from '@/components/ErrorBoundary';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}`}
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">2. Use inline errors for specific sections:</h3>
                <code className="block bg-slate-50 p-4 rounded text-xs overflow-auto">
{`import { InlineError } from '@/components/ErrorBoundary';

{error && (
  <InlineError 
    message="Failed to load data"
    onRetry={() => refetch()}
  />
)}`}
                </code>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">3. Try-catch in async functions:</h3>
                <code className="block bg-slate-50 p-4 rounded text-xs overflow-auto">
{`try {
  await createChallenge(data);
  showToast('Success!', 'success');
} catch (error) {
  console.error(error);
  showToast('Failed to create challenge', 'error');
}`}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export { ErrorBoundary };