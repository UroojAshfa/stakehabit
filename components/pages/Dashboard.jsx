"use client";

import React from 'react';
import { Plus, TrendingUp, Award, Calendar, Users, ChevronRight, CheckCircle2, Clock, Flame, Target } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header';
import { useToast } from '@/components/ui/toast';
import Loading from '@/components/loading'; 

export default function StakeHabitDashboard() {
  const [activeTab, setActiveTab] = React.useState('active');
  const [loading, setLoading] = React.useState(true); 
  const router = useRouter();
  const { showToast } = useToast(); 

  //  Simulate data loading on mount
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleCreateChallenge = () => {
    showToast('Opening challenge creator...', 'info'); 
    router.push('/CreateChallenge');
  };

  const handleChallengeClick = (challengeId) => {
    showToast('Loading challenge details...', 'info'); 
    router.push(`/ChallengeDetail/${challengeId}`);
  };

  const handleVerification = () => {
    showToast('Opening verification page...', 'info'); 
    router.push('/Verification');
  };

  const handleBack = () => {
    router.push('/Dashboard');
  };

  // Mock pending verifications count
  const pendingVerifications = 3;

  const activeChallenges = [
    {
      id: 1,
      title: "5K Morning Run",
      emoji: "🏃",
      type: "Group Challenge",
      duration: 21,
      completed: 9,
      stakeAmount: 50,
      participants: 24,
      color: "yellow"
    },
    {
      id: 2,
      title: "Read Daily",
      emoji: "📖",
      type: "Solo Challenge",
      duration: 30,
      completed: 22,
      stakeAmount: 25,
      participants: 1,
      color: "green"
    },
    {
      id: 3,
      title: "Meditate 10min",
      emoji: "🧘",
      type: "Group Challenge",
      duration: 14,
      completed: 4,
      stakeAmount: 15,
      participants: 48,
      color: "purple"
    }
  ];

  const completedChallenges = [
    {
      id: 4,
      title: "30 Day Yoga",
      emoji: "🧘‍♀️",
      type: "Solo Challenge",
      duration: 30,
      completed: 30,
      stakeAmount: 40,
      earnedAmount: 45,
      completedDate: "Nov 28, 2024",
      color: "blue"
    },
    {
      id: 5,
      title: "No Sugar Challenge",
      emoji: "🍎",
      type: "Group Challenge",
      duration: 21,
      completed: 21,
      stakeAmount: 30,
      earnedAmount: 35,
      completedDate: "Nov 15, 2024",
      color: "red"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      yellow: {
        bg: "bg-yellow-50",
        border: "border-yellow-400",
        text: "text-yellow-600",
        ring: "bg-yellow-400/20"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-500",
        text: "text-green-600",
        ring: "bg-green-500/20"
      },
      purple: {
        bg: "bg-purple-50",
        border: "border-purple-500",
        text: "text-purple-600",
        ring: "bg-purple-500/20"
      },
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-500",
        text: "text-blue-600",
        ring: "bg-blue-500/20"
      },
      red: {
        bg: "bg-red-50",
        border: "border-red-500",
        text: "text-red-600",
        ring: "bg-red-500/20"
      }
    };
    return colors[color] || colors.green;
  };

  // ✨ Show loading state while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
        <Header currentPage="Dashboard" showBackButton={true} onBack={handleBack} />
        <Loading text="Loading your challenges..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <Header currentPage="Dashboard" showBackButton={true} onBack={handleBack} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-slate-600 text-lg">Track your progress and stay committed to your goals.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {/* Total Staked */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center">
                <Target className="w-6 h-6 text-cyan-600" />
              </div>
              <span className="text-xs font-medium text-cyan-600 bg-cyan-50 px-2 py-1 rounded-full">Active</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">90 USDC</div>
            <div className="text-sm text-slate-500">Total Staked</div>
          </div>

          {/* Completion Rate */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">68%</div>
            <div className="text-sm text-slate-500">Completion Rate</div>
          </div>

          {/* Current Streak */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">🔥 Hot</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">9 days</div>
            <div className="text-sm text-slate-500">Current Streak</div>
          </div>

          {/* Reputation */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">Top 10%</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">850</div>
            <div className="text-sm text-slate-500">Reputation Score</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">Ready for a new challenge?</h3>
                <p className="text-cyan-50">Start building better habits with real stakes today.</p>
              </div>
              <button 
                onClick={handleCreateChallenge}
                className="px-6 py-3 bg-white text-cyan-600 rounded-xl font-semibold hover:bg-cyan-50 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-5 h-5" />
                Create Challenge
              </button>
            </div>
          </div>
        </div>

        {/* Verification Alert */}
        {pendingVerifications > 0 && (
          <div className="mb-8">
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Peer Verifications Needed</h3>
                  <p className="text-sm text-slate-600">
                    You have {pendingVerifications} submission{pendingVerifications !== 1 ? 's' : ''} waiting for your verification
                  </p>
                </div>
              </div>
              <button
                onClick={handleVerification}
                className="px-6 py-3 bg-yellow-500 text-white rounded-xl font-semibold hover:bg-yellow-600 transition-all whitespace-nowrap"
              >
                Review Now
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-slate-200">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('active')}
                className={`pb-3 px-1 font-semibold transition-colors relative ${
                  activeTab === 'active'
                    ? 'text-cyan-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Active Challenges
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-cyan-100 text-cyan-700">
                  {activeChallenges.length}
                </span>
                {activeTab === 'active' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('completed')}
                className={`pb-3 px-1 font-semibold transition-colors relative ${
                  activeTab === 'completed'
                    ? 'text-cyan-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Completed
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-slate-100 text-slate-700">
                  {completedChallenges.length}
                </span>
                {activeTab === 'completed' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Active Challenges */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            {activeChallenges.map((challenge) => {
              const colors = getColorClasses(challenge.color);
              const progress = (challenge.completed / challenge.duration) * 100;
              
              return (
                <div
                  key={challenge.id}
                  onClick={() => handleChallengeClick(challenge.id)}
                  className={`${colors.bg} border-2 ${colors.border} rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer group`}
                >
                  <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
                    {/* Challenge Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-14 h-14 rounded-2xl ${colors.ring} flex items-center justify-center text-3xl flex-shrink-0`}>
                        {challenge.emoji}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-bold text-slate-900">{challenge.title}</h3>
                          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-slate-600">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{challenge.duration} days</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{challenge.participants} {challenge.participants === 1 ? 'participant' : 'participants'}</span>
                          </div>
                          <span className="px-2 py-1 bg-white rounded-full text-xs font-medium">
                            {challenge.type}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-2">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-slate-600 font-medium">
                              {challenge.completed}/{challenge.duration} days completed
                            </span>
                            <span className={`font-bold ${colors.text}`}>
                              {Math.round(progress)}%
                            </span>
                          </div>
                          <div className="w-full bg-white rounded-full h-3 overflow-hidden shadow-inner">
                            <div
                              className={`h-full ${colors.border.replace('border-', 'bg-')} rounded-full transition-all duration-500`}
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Next Check-in */}
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Clock className="w-4 h-4" />
                          <span>Next check-in: Today at 6:00 AM</span>
                        </div>
                      </div>
                    </div>

                    {/* Stake Amount */}
                    <div className="bg-white rounded-xl px-6 py-4 text-center min-w-[140px] shadow-sm">
                      <div className="text-2xl font-bold text-cyan-500 mb-1">
                        {challenge.stakeAmount} USDC
                      </div>
                      <div className="text-xs text-slate-500">Staked Amount</div>
                    </div>
                  </div>
                </div>
              );
            })}

            {activeChallenges.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No active challenges</h3>
                <p className="text-slate-600 mb-6">Start your first challenge and commit to building better habits.</p>
                <button
                  onClick={handleCreateChallenge}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Create Challenge
                </button>
              </div>
            )}
          </div>
        )}

        {/* Completed Challenges */}
        {activeTab === 'completed' && (
          <div className="space-y-4">
            {completedChallenges.map((challenge) => {
              const colors = getColorClasses(challenge.color);
              
              return (
                <div
                  key={challenge.id}
                  onClick={() => handleChallengeClick(challenge.id)}
                  className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer group"
                >
                  <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
                    {/* Challenge Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center text-3xl flex-shrink-0">
                        {challenge.emoji}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-slate-900">{challenge.title}</h3>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            Completed
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-3 mb-3 text-sm text-slate-600">
                          <span>Completed on {challenge.completedDate}</span>
                          <span>•</span>
                          <span>{challenge.duration} days</span>
                          <span>•</span>
                          <span>{challenge.type}</span>
                        </div>

                        <div className="text-sm text-slate-600">
                          Completion: <span className="font-semibold text-green-600">100%</span> ({challenge.completed}/{challenge.duration} days)
                        </div>
                      </div>
                    </div>

                    {/* Earnings */}
                    <div className="bg-green-50 border border-green-200 rounded-xl px-6 py-4 text-center min-w-[140px]">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        +{challenge.earnedAmount} USDC
                      </div>
                      <div className="text-xs text-slate-600">Stake Returned</div>
                      <div className="text-xs text-green-600 mt-1">
                        +{challenge.earnedAmount - challenge.stakeAmount} bonus
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {completedChallenges.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No completed challenges yet</h3>
                <p className="text-slate-600">Complete your first challenge to see your achievements here.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}