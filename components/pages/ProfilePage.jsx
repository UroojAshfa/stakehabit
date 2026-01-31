"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Trophy, Award, TrendingUp, Calendar, Flame, Target, Users, DollarSign, Settings, Edit, Copy, ExternalLink, LogOut } from 'lucide-react';
import Header from '@/components/header';
import { useToast } from '@/components/ui/toast'; 
import ConfirmationModal from '@/components/ui/confirmationModal'; 
import Loading from '@/components/loading'; 

export default function ProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState('overview');
  const [isEditing, setIsEditing] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [showLogoutModal, setShowLogoutModal] = React.useState(false); 
  const [editedName, setEditedName] = React.useState(''); 
  const [editedBio, setEditedBio] = React.useState(''); 
  
  const { showToast } = useToast(); 

  // Mock user data
  const userData = {
    name: "Alex Johnson",
    walletAddress: "0x1234...5678",
    fullWalletAddress: "0x1234567890abcdef1234567890abcdef12345678",
    joinedDate: "Nov 2024",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    bio: "Fitness enthusiast and productivity nerd. Building better habits one day at a time! 💪",
    stats: {
      totalChallenges: 15,
      completed: 12,
      active: 3,
      totalStaked: 450,
      totalEarned: 380,
      currentStreak: 9,
      longestStreak: 28,
      reputation: 850,
      successRate: 80
    }
  };

  // ✨ Initialize edit fields
  React.useEffect(() => {
    setEditedName(userData.name);
    setEditedBio(userData.bio);
  }, []);

  const achievements = [
    { id: 1, title: "First Challenge", icon: "🎯", description: "Completed your first challenge", earned: true },
    { id: 2, title: "Streak Master", icon: "🔥", description: "Maintained a 7-day streak", earned: true },
    { id: 3, title: "Team Player", icon: "👥", description: "Joined 5 group challenges", earned: true },
    { id: 4, title: "Consistent", icon: "📈", description: "Complete 10 challenges", earned: true },
    { id: 5, title: "High Roller", icon: "💎", description: "Stake 500+ USDC total", earned: false },
    { id: 6, title: "Marathon", icon: "🏃", description: "Complete a 90-day challenge", earned: false },
  ];

  const recentActivity = [
    { id: 1, type: "completed", title: "30 Day Yoga", date: "2 days ago", reward: 45 },
    { id: 2, type: "joined", title: "5K Morning Run", date: "1 week ago", stake: 50 },
    { id: 3, type: "completed", title: "No Sugar Challenge", date: "2 weeks ago", reward: 35 },
    { id: 4, type: "joined", title: "Read Daily", date: "3 weeks ago", stake: 25 },
  ];

  const handleDashboard = () => {
    router.push('/Dashboard');
  };

  const handleBrowse = () => {
    router.push('/Browse');
  };

  const handleLogout = () => {
    setShowLogoutModal(true); 
  };

  const confirmLogout = () => {
    setLoading(true);
    showToast('Disconnecting wallet...', 'info'); 
    
    setTimeout(() => {
      showToast('Wallet disconnected successfully', 'success'); 
      setTimeout(() => {
        router.push('/');
      }, 1000);
    }, 1500);
  };

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(userData.fullWalletAddress);
    showToast('Wallet address copied to clipboard!', 'success');
  };

  const handleViewOnExplorer = () => {
    showToast('Opening block explorer...', 'info'); // ✨ Added
    window.open(`https://basescan.org/address/${userData.fullWalletAddress}`, '_blank');
  };

  const handleBack = () => {
    router.push('/Dashboard');
  };

  // ✨ Added save changes handler
  const handleSaveChanges = () => {
    if (!editedName.trim()) {
      showToast('Please enter a display name', 'error');
      return;
    }

    setLoading(true);
    showToast('Saving changes...', 'info');

    setTimeout(() => {
      
      setLoading(false);
      showToast('Profile updated successfully!', 'success');
    }, 1500);
  };

  //  notification toggle handler
  const handleToggleNotification = (type) => {
    showToast(`${type} notifications ${Math.random() > 0.5 ? 'enabled' : 'disabled'}`, 'success');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <Header currentPage="ProfilePage" showBackButton={true} onBack={handleBack} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar & Basic Info */}
            <div className="flex items-center gap-6">
              <div className="relative">
                <img 
                  src={userData.avatar}
                  alt={userData.name}
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-slate-100"
                />
                <button 
                  onClick={() => showToast('Avatar upload coming soon!', 'info')} 
                  className="absolute -bottom-2 -right-2 w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center hover:bg-cyan-600 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{userData.name}</h1>
                  <button
                    onClick={() => {
                      setIsEditing(!isEditing);
                      showToast(isEditing ? 'Edit mode disabled' : 'Edit mode enabled', 'info'); // ✨ Added
                    }}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {userData.joinedDate}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded">
                      {userData.walletAddress}
                    </span>
                    <button 
                      onClick={handleCopyWallet}
                      className="p-1 hover:bg-slate-100 rounded transition-colors"
                      title="Copy wallet address"
                    >
                      <Copy className="w-4 h-4 text-slate-500" />
                    </button>
                    <button 
                      onClick={handleViewOnExplorer}
                      className="p-1 hover:bg-slate-100 rounded transition-colors"
                      title="View on explorer"
                    >
                      <ExternalLink className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>
                <p className="text-slate-600 max-w-lg">{userData.bio}</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-4 ml-auto">
              <div className="text-center px-4 py-3 bg-slate-50 rounded-xl">
                <div className="text-2xl font-bold text-cyan-600">{userData.stats.reputation}</div>
                <div className="text-xs text-slate-600">Reputation</div>
              </div>
              <div className="text-center px-4 py-3 bg-slate-50 rounded-xl">
                <div className="text-2xl font-bold text-green-600">{userData.stats.successRate}%</div>
                <div className="text-xs text-slate-600">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{userData.stats.completed}</div>
            <div className="text-sm text-slate-600">Completed</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8 text-cyan-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{userData.stats.active}</div>
            <div className="text-sm text-slate-600">Active</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <Flame className="w-8 h-8 text-orange-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{userData.stats.currentStreak}</div>
            <div className="text-sm text-slate-600">Day Streak</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{userData.stats.totalEarned}</div>
            <div className="text-sm text-slate-600">Total Earned</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-slate-200">
            <div className="flex gap-8 overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-3 px-1 font-semibold transition-colors relative whitespace-nowrap ${
                  activeTab === 'overview' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Overview
                {activeTab === 'overview' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('achievements')}
                className={`pb-3 px-1 font-semibold transition-colors relative whitespace-nowrap ${
                  activeTab === 'achievements' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Achievements
                {activeTab === 'achievements' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('activity')}
                className={`pb-3 px-1 font-semibold transition-colors relative whitespace-nowrap ${
                  activeTab === 'activity' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Activity
                {activeTab === 'activity' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`pb-3 px-1 font-semibold transition-colors relative whitespace-nowrap ${
                  activeTab === 'settings' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Settings
                {activeTab === 'settings' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Performance Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Performance Overview</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Completion Rate</span>
                    <span className="text-sm font-bold text-green-600">{userData.stats.successRate}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${userData.stats.successRate}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Total Challenges</span>
                    <span className="text-sm font-bold text-cyan-600">{userData.stats.totalChallenges}</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-green-100 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-green-700">{userData.stats.completed}</div>
                      <div className="text-xs text-green-600">Completed</div>
                    </div>
                    <div className="flex-1 bg-cyan-100 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-cyan-700">{userData.stats.active}</div>
                      <div className="text-xs text-cyan-600">Active</div>
                    </div>
                    <div className="flex-1 bg-red-100 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-red-700">{userData.stats.totalChallenges - userData.stats.completed - userData.stats.active}</div>
                      <div className="text-xs text-red-600">Failed</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Longest Streak</div>
                      <div className="text-xl font-bold text-orange-600 flex items-center gap-1">
                        <Flame className="w-5 h-5" />
                        {userData.stats.longestStreak} days
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Total Staked</div>
                      <div className="text-xl font-bold text-cyan-600">
                        ${userData.stats.totalStaked}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Financial Summary</h3>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl p-6 text-white">
                  <div className="text-sm text-cyan-100 mb-2">Total Earned</div>
                  <div className="text-4xl font-bold mb-1">${userData.stats.totalEarned}</div>
                  <div className="text-xs text-cyan-100">From {userData.stats.completed} completed challenges</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="text-xs text-slate-500 mb-1">Currently Staked</div>
                    <div className="text-2xl font-bold text-slate-900">$90</div>
                    <div className="text-xs text-slate-600 mt-1">{userData.stats.active} active</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="text-xs text-slate-500 mb-1">Avg Stake</div>
                    <div className="text-2xl font-bold text-slate-900">${Math.round(userData.stats.totalStaked / userData.stats.totalChallenges)}</div>
                    <div className="text-xs text-slate-600 mt-1">per challenge</div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-green-900">Net Profit</span>
                    <span className="text-2xl font-bold text-green-600">
                      +${userData.stats.totalEarned - userData.stats.totalStaked + (userData.stats.totalChallenges - userData.stats.completed - userData.stats.active) * 30}
                    </span>
                  </div>
                  <p className="text-xs text-green-700 mt-2">
                    You've earned more than you've staked! 🎉
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Achievements</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    achievement.earned
                      ? 'bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-300'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="text-4xl mb-3">{achievement.icon}</div>
                  <h4 className="font-bold text-slate-900 mb-1">{achievement.title}</h4>
                  <p className="text-sm text-slate-600">{achievement.description}</p>
                  {achievement.earned && (
                    <div className="mt-3 flex items-center gap-1 text-xs text-cyan-600 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Unlocked
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'completed' ? 'bg-green-100' : 'bg-cyan-100'
                    }`}>
                      {activity.type === 'completed' ? (
                        <Trophy className="w-5 h-5 text-green-600" />
                      ) : (
                        <Target className="w-5 h-5 text-cyan-600" />
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{activity.title}</div>
                      <div className="text-sm text-slate-600">{activity.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    {activity.type === 'completed' ? (
                      <div className="text-lg font-bold text-green-600">+${activity.reward}</div>
                    ) : (
                      <div className="text-lg font-bold text-cyan-600">${activity.stake}</div>
                    )}
                    <div className="text-xs text-slate-500">
                      {activity.type === 'completed' ? 'Earned' : 'Staked'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* Account Settings */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Account Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Display Name</label>
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Bio</label>
                  <textarea
                    value={editedBio}
                    onChange={(e) => setEditedBio(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
                  />
                </div>
                <button 
                  onClick={handleSaveChanges}
                  disabled={loading}
                  className="px-6 py-2 bg-cyan-500 text-white rounded-xl font-semibold hover:bg-cyan-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Notifications</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">Daily Reminders</div>
                    <div className="text-sm text-slate-600">Get reminded to check in daily</div>
                  </div>
                  <button 
                    onClick={() => handleToggleNotification('Daily reminder')}
                    className="relative w-14 h-8 rounded-full bg-cyan-500"
                  >
                    <div className="absolute top-1 right-1 w-6 h-6 bg-white rounded-full"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">Challenge Updates</div>
                    <div className="text-sm text-slate-600">Get notified about challenge activity</div>
                  </div>
                  <button 
                    onClick={() => handleToggleNotification('Challenge update')}
                    className="relative w-14 h-8 rounded-full bg-cyan-500"
                  >
                    <div className="absolute top-1 right-1 w-6 h-6 bg-white rounded-full"></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-200">
              <h3 className="text-lg font-bold text-red-600 mb-4">Danger Zone</h3>
              <div className="space-y-3">
                <button
                  onClick={handleLogout}
                  className="w-full px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <LogOut className="w-5 h-5" />
                  Disconnect Wallet
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Logout Confirmation Modal */}
      <ConfirmationModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
        title="Disconnect Wallet?"
        message="Are you sure you want to disconnect your wallet? You'll need to reconnect to access your challenges."
        confirmText="Disconnect"
        cancelText="Stay Connected"
        type="warning"
      />

      {/* Loading Overlay */}
      {loading && <Loading text="Please wait..." fullscreen />}
    </div>
  );
}