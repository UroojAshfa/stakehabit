"use client";

import React from 'react';
import { Loader2 } from 'lucide-react';

// Full Page Loader
export function FullPageLoader({ message = "Loading..." }) {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mx-auto mb-4" />
        <p className="text-slate-600 font-medium">{message}</p>
      </div>
    </div>
  );
}

// Inline Loader
export function InlineLoader({ message = "Loading..." }) {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <Loader2 className="w-8 h-8 text-cyan-500 animate-spin mx-auto mb-2" />
        <p className="text-sm text-slate-600">{message}</p>
      </div>
    </div>
  );
}

// Button Loader
export function ButtonLoader() {
  return (
    <Loader2 className="w-5 h-5 animate-spin" />
  );
}

// Card Skeleton Loader
export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 animate-pulse">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 bg-slate-200 rounded-2xl"></div>
        <div className="flex-1">
          <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-slate-200 rounded w-1/2"></div>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-4 bg-slate-200 rounded w-full"></div>
        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
      </div>
      <div className="flex gap-4">
        <div className="h-10 bg-slate-200 rounded flex-1"></div>
        <div className="h-10 bg-slate-200 rounded flex-1"></div>
      </div>
    </div>
  );
}

// List Skeleton Loader
export function ListSkeleton({ count = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

// Stats Card Skeleton
export function StatsCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-slate-200 rounded-xl"></div>
        <div className="w-16 h-6 bg-slate-200 rounded-full"></div>
      </div>
      <div className="h-8 bg-slate-200 rounded w-24 mb-2"></div>
      <div className="h-4 bg-slate-200 rounded w-32"></div>
    </div>
  );
}

// Example usage
export default function LoadingStatesDemo() {
  const [showFullPage, setShowFullPage] = React.useState(false);
  const [showInline, setShowInline] = React.useState(false);
  const [showSkeletons, setShowSkeletons] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Loading States Demo</h1>

        {/* Controls */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Test Loading States</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                setShowFullPage(true);
                setTimeout(() => setShowFullPage(false), 2000);
              }}
              className="px-4 py-2 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
            >
              Show Full Page Loader
            </button>
            <button
              onClick={() => setShowInline(!showInline)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
              Toggle Inline Loader
            </button>
            <button
              onClick={() => setShowSkeletons(!showSkeletons)}
              className="px-4 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-colors"
            >
              Toggle Skeletons
            </button>
          </div>
        </div>

        {/* Inline Loader */}
        {showInline && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
            <InlineLoader message="Fetching challenges..." />
          </div>
        )}

        {/* Skeleton Loaders */}
        {showSkeletons ? (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Loading Challenges...</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatsCardSkeleton />
              <StatsCardSkeleton />
              <StatsCardSkeleton />
              <StatsCardSkeleton />
            </div>
            <ListSkeleton count={3} />
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Stats Cards</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <span className="text-xs font-medium text-cyan-600 bg-cyan-50 px-2 py-1 rounded-full">Active</span>
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">12</div>
                <div className="text-sm text-slate-500">Total Challenges</div>
              </div>
            </div>

            <h2 className="text-xl font-bold text-slate-900 mb-4">Challenge Cards</h2>
            <div className="space-y-4">
              <div className="bg-green-50 border-2 border-green-500 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-green-400/20 flex items-center justify-center text-3xl">
                    🏃
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">5K Morning Run</h3>
                    <p className="text-sm text-slate-600">Complete your daily 5K run before 8 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* How to Use */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">How to Use</h2>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Full Page Loader:</h3>
              <code className="block bg-slate-50 p-3 rounded text-xs">
                {`import { FullPageLoader } from '@/components/LoadingStates';
                
{isLoading && <FullPageLoader message="Loading challenges..." />}`}
              </code>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Inline Loader:</h3>
              <code className="block bg-slate-50 p-3 rounded text-xs">
                {`import { InlineLoader } from '@/components/LoadingStates';
                
{isLoading ? <InlineLoader /> : <YourContent />}`}
              </code>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Skeleton Loaders:</h3>
              <code className="block bg-slate-50 p-3 rounded text-xs">
                {`import { ListSkeleton, StatsCardSkeleton } from '@/components/LoadingStates';
                
{isLoading ? <ListSkeleton count={3} /> : <YourList />}`}
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* Full Page Loader */}
      {showFullPage && <FullPageLoader message="Processing your request..." />}
    </div>
  );
}