"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Calendar, Users, Clock, Camera, Upload, CheckCircle, XCircle, Trophy, Flame, TrendingUp, MessageSquare, Share2 } from 'lucide-react';
import Header from '../header';
import { useToast } from '@/components/ui/toast'; 
import ConfirmationModal from '@/components/ui/confirmationModal'; 
import EnhancedImageUpload from '@/components/ui/enhancedImage';
import Loading from '@/components/loading';

export default function ChallengeDetail() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = React.useState('overview');
  const [showCheckInModal, setShowCheckInModal] = React.useState(false);
  const [uploadedImage, setUploadedImage] = React.useState(null);
  const [checkInNote, setCheckInNote] = React.useState('');
  const [loading, setLoading] = React.useState(true); 
  const [submitting, setSubmitting] = React.useState(false);
  const [showLeaveModal, setShowLeaveModal] = React.useState(false); 
  
  const { showToast } = useToast(); 

  // ✨ Simulate loading challenge data
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Mock challenge data - in production, this would come from route params/API
  const challenge = {
    id: 1,
    title: "5K Morning Run",
    emoji: "🏃",
    type: "Group Challenge",
    duration: 21,
    completed: 9,
    stakeAmount: 50,
    participants: 24,
    isPublic: true,
    description: "Run 5 kilometers every morning before 8 AM. Upload a screenshot of your running app as proof.",
    verificationMethod: "photo",
    startDate: "Dec 1, 2024",
    endDate: "Dec 21, 2024",
    nextCheckIn: "Today at 6:00 AM",
    currentStreak: 5
  };

  const progress = (challenge.completed / challenge.duration) * 100;

  // Mock check-in history
  const checkInHistory = Array.from({ length: challenge.duration }, (_, i) => {
    const dayNum = i + 1;
    if (dayNum <= challenge.completed) {
      return { day: dayNum, status: 'completed', date: `Dec ${dayNum}`, verified: true };
    }
    return { day: dayNum, status: 'pending', date: `Dec ${dayNum}`, verified: false };
  });

  // Mock participants
  const participants = [
    { id: 1, name: "Sarah K.", avatar: "https://randomuser.me/api/portraits/women/44.jpg", streak: 9, completed: 9 },
    { id: 2, name: "Mike D.", avatar: "https://randomuser.me/api/portraits/men/32.jpg", streak: 8, completed: 8 },
    { id: 3, name: "Alex P.", avatar: "https://randomuser.me/api/portraits/men/22.jpg", streak: 9, completed: 9 },
    { id: 4, name: "Emma L.", avatar: "https://randomuser.me/api/portraits/women/68.jpg", streak: 7, completed: 7 },
  ];

  const handleBack = () => {
    router.push('/Dashboard');
  };

  // use EnhancedImageUpload
  const handleImageSelect = (file, preview) => {
    setUploadedImage(preview);
  };

  const handleCheckIn = () => {
    //  Validate image upload
    if (!uploadedImage) {
      showToast('Please upload a proof image', 'error');
      return;
    }

    setSubmitting(true);
    showToast('Submitting check-in to blockchain...', 'info');

    // TODO: Submit check-in to blockchain
    setTimeout(() => {
      console.log('Submitting check-in...');
      setSubmitting(false);
      setShowCheckInModal(false);
      setUploadedImage(null);
      setCheckInNote('');
      
      showToast('Check-in submitted successfully! 🎉', 'success');
      // Refresh challenge data
    }, 2000);
  };

  // share f
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: challenge.title,
        text: `Join me in the "${challenge.title}" challenge on StakeHabit!`,
        url: window.location.href,
      }).then(() => {
        showToast('Challenge shared successfully!', 'success');
      }).catch(() => {
        handleCopyLink();
      });
    } else {
      handleCopyLink();
    }
  };

  //  copy link 
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Challenge link copied to clipboard!', 'success');
  };

  // leave challenge 
  const handleLeaveChallenge = () => {
    setShowLeaveModal(true);
  };

  const confirmLeave = () => {
    setLoading(true);
    showToast('Leaving challenge...', 'info');

    setTimeout(() => {
      showToast('You have left the challenge. Your stake has been forfeited.', 'warning');
      setTimeout(() => {
        router.push('/Dashboard');
      }, 1500);
    }, 1500);
  };

  // ✨ Show loading state while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
        <Header currentPage="ChallengeDetail" showBackButton={true} onBack={handleBack} />
        <Loading text="Loading challenge details..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <Header currentPage="ChallengeDetail" showBackButton={true} onBack={handleBack} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Challenge Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-6">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 mb-6">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-16 h-16 rounded-2xl bg-yellow-400/20 flex items-center justify-center text-4xl flex-shrink-0">
                {challenge.emoji}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{challenge.title}</h1>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">
                    Active
                  </span>
                  {/* ✨ Added share button */}
                  <button
                    onClick={handleShare}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Share challenge"
                  >
                    <Share2 className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
                <p className="text-slate-600 mb-4">{challenge.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{challenge.startDate} - {challenge.endDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{challenge.participants} participants</span>
                  </div>
                  <span className="px-2 py-1 bg-slate-100 rounded-full text-xs font-medium">
                    {challenge.type}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl p-6 text-white min-w-[200px]">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold mb-1">{challenge.stakeAmount} USDC</div>
                <div className="text-cyan-100 text-sm">Staked Amount</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-cyan-100">Progress:</span>
                  <span className="font-semibold">{Math.round(progress)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-100">Current Streak:</span>
                  <span className="font-semibold flex items-center gap-1">
                    <Flame className="w-4 h-4 text-orange-300" />
                    {challenge.currentStreak} days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-slate-600 font-medium">
                {challenge.completed}/{challenge.duration} days completed
              </span>
              <span className="font-bold text-cyan-600">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Next Check-in Alert */}
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-4">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <Clock className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Next check-in required</div>
                  <div className="text-sm text-slate-600">Complete your daily check-in before {challenge.nextCheckIn}</div>
                </div>
              </div>
              <button
                onClick={() => setShowCheckInModal(true)}
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all whitespace-nowrap w-full sm:w-auto"
              >
                Check In Now
              </button>
            </div>
          </div>

          {/* ✨ Added Leave Challenge Button */}
          <div className="flex justify-end">
            <button
              onClick={handleLeaveChallenge}
              className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors text-sm"
            >
              Leave Challenge
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-slate-200">
            <div className="flex gap-6 overflow-x-auto">
              <button
                onClick={() => setSelectedTab('overview')}
                className={`pb-3 px-1 font-semibold transition-colors relative whitespace-nowrap ${
                  selectedTab === 'overview' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Overview
                {selectedTab === 'overview' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => setSelectedTab('history')}
                className={`pb-3 px-1 font-semibold transition-colors relative whitespace-nowrap ${
                  selectedTab === 'history' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                History
                {selectedTab === 'history' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => setSelectedTab('participants')}
                className={`pb-3 px-1 font-semibold transition-colors relative whitespace-nowrap ${
                  selectedTab === 'participants' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Participants ({challenge.participants})
                {selectedTab === 'participants' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        {selectedTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Challenge Stats */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Your Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Completed Days</div>
                      <div className="text-sm text-slate-600">Days you've checked in</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-green-600">{challenge.completed}</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                      <Flame className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Current Streak</div>
                      <div className="text-sm text-slate-600">Consecutive days</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">{challenge.currentStreak}</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">Completion Rate</div>
                      <div className="text-sm text-slate-600">Overall performance</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-cyan-600">{Math.round(progress)}%</div>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Leaderboard</h3>
              <div className="space-y-3">
                {participants.map((participant, index) => (
                  <div key={participant.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="text-lg font-bold text-slate-400 w-6">#{index + 1}</div>
                      <img 
                        src={participant.avatar} 
                        alt={participant.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold text-slate-900">{participant.name}</div>
                        <div className="text-xs text-slate-600">{participant.completed} days completed</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span className="font-bold text-slate-900">{participant.streak}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'history' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Check-in History</h3>
            <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-14 lg:grid-cols-21 gap-2">
              {checkInHistory.map((day) => (
                <div
                  key={day.day}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-semibold transition-all hover:scale-110 cursor-pointer ${
                    day.status === 'completed'
                      ? 'bg-green-100 text-green-700 border-2 border-green-400'
                      : 'bg-slate-100 text-slate-400 border-2 border-slate-200'
                  }`}
                  title={`Day ${day.day} - ${day.date} - ${day.status}`}
                  onClick={() => {
                    if (day.status === 'completed') {
                      showToast(`Day ${day.day} completed on ${day.date}`, 'success');
                    }
                  }}
                >
                  {day.status === 'completed' ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <span>{day.day}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 mt-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-green-100 border-2 border-green-400"></div>
                <span className="text-slate-600">Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-slate-100 border-2 border-slate-200"></div>
                <span className="text-slate-600">Pending</span>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'participants' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">All Participants</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {participants.map((participant) => (
                <div key={participant.id} className="p-4 border border-slate-200 rounded-xl hover:border-cyan-500 hover:shadow-md transition-all">
                  <div className="flex items-start gap-3 mb-3">
                    <img 
                      src={participant.avatar} 
                      alt={participant.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-slate-900">{participant.name}</div>
                      <div className="text-sm text-slate-600">
                        {participant.completed}/{challenge.duration} days
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-slate-600">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span>{participant.streak} day streak</span>
                    </div>
                    <div className="font-bold text-cyan-600">
                      {Math.round((participant.completed / challenge.duration) * 100)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Check-in Modal */}
      {showCheckInModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-900">Daily Check-in</h3>
              <button
                onClick={() => {
                  setShowCheckInModal(false);
                  setUploadedImage(null);
                  setCheckInNote('');
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <XCircle className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            <p className="text-slate-600 mb-6">Upload proof of your completed activity to mark today as complete.</p>

            {/* ✨ Enhanced Image Upload */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Upload Photo Evidence *
              </label>
              <EnhancedImageUpload
                onImageSelect={handleImageSelect}
                currentImage={uploadedImage}
                maxSizeMB={5}
              />
            </div>

            {/* Note */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Add a note (optional)
              </label>
              <textarea
                value={checkInNote}
                onChange={(e) => setCheckInNote(e.target.value)}
                placeholder="How did it go today?"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowCheckInModal(false);
                  setUploadedImage(null);
                  setCheckInNote('');
                }}
                disabled={submitting}
                className="flex-1 px-6 py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckIn}
                disabled={!uploadedImage || submitting}
                className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {submitting ? 'Submitting...' : 'Submit Check-in'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/*Leave Challenge  */}
      <ConfirmationModal
        isOpen={showLeaveModal}
        onClose={() => setShowLeaveModal(false)}
        onConfirm={confirmLeave}
        title="Leave Challenge?"
        message="Leaving this challenge will forfeit your stake of ${challenge.stakeAmount} USDC. This action cannot be undone."
        confirmText="Leave & Forfeit"
        cancelText="Stay in Challenge"
        type="danger"
      />

    
      {submitting && <Loading text="Submitting to blockchain..." fullscreen />}
    </div>
  );
}