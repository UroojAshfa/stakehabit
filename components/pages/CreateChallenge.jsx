"use client";

import React from 'react';
import { ArrowLeft, CheckCircle2, Calendar, Users, Lock, Camera, Upload, Info, Plus, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Header from '../header';
import { useToast } from '@/components/ui/toast'; 
import ConfirmationModal from '@/components/ui/confirmationModal'; 
import Loading from '@/components/loading';

export default function CreateChallenge() {
  const [challengeType, setChallengeType] = React.useState('solo');
  const [verificationMethod, setVerificationMethod] = React.useState('photo');
  const [duration, setDuration] = React.useState(21);
  const [stakeAmount, setStakeAmount] = React.useState(25);
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [selectedEmoji, setSelectedEmoji] = React.useState('🎯');
  const [invitedUsers, setInvitedUsers] = React.useState([]);
  const [inviteEmail, setInviteEmail] = React.useState('');
  const [isPublic, setIsPublic] = React.useState(true);
  const [loading, setLoading] = React.useState(false); // ✨ Added
  const [showCancelModal, setShowCancelModal] = React.useState(false); // ✨ Added
  
  const router = useRouter();
  const { showToast } = useToast(); // ✨ Added

  const emojis = ['🎯', '🏃', '📖', '🧘', '💪', '🏋️', '🎨', '💻', '🎵', '🍎', '💧', '😴', '🧠', '✍️', '🚴'];
  
  const durationOptions = [7, 14, 21, 30, 60, 90];

  const handleBack = () => {
    router.push('/Dashboard');
  };

  const handleCancel = () => {
    // ✨ Check if form has data before showing confirmation
    if (title || description || stakeAmount !== 25 || duration !== 21) {
      setShowCancelModal(true);
    } else {
      router.push('/Dashboard');
    }
  };

  const handleSubmit = () => {
    // ✨ Validate form
    if (!title.trim()) {
      showToast('Please enter a challenge title', 'error');
      return;
    }

    if (stakeAmount < 1) {
      showToast('Stake amount must be at least 1 USDC', 'error');
      return;
    }

    if (challengeType === 'group' && !isPublic && invitedUsers.length === 0) {
      showToast('Please invite at least one member for private group challenges', 'warning');
      return;
    }

    // ✨ Show loading and simulate wallet staking
    setLoading(true);
    showToast('Preparing smart contract...', 'info');

    setTimeout(() => {
      // TODO: Add actual wallet staking logic here
      console.log('Creating challenge...');
      
      showToast('Challenge created successfully! 🎉', 'success');
      
      // Navigate to dashboard after short delay
      setTimeout(() => {
        router.push('/Dashboard');
      }, 1000);
    }, 2000);
  };

  const handleAddInvite = () => {
    if (!inviteEmail.trim()) {
      showToast('Please enter an email or wallet address', 'error'); // ✨ Added
      return;
    }

    if (invitedUsers.includes(inviteEmail)) {
      showToast('This user is already invited', 'warning'); // ✨ Added
      return;
    }

    // ✨ Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValidEmail = emailRegex.test(inviteEmail);
    const isValidWallet = inviteEmail.startsWith('0x') && inviteEmail.length === 42;

    if (!isValidEmail && !isValidWallet) {
      showToast('Please enter a valid email or wallet address', 'error');
      return;
    }

    setInvitedUsers([...invitedUsers, inviteEmail]);
    setInviteEmail('');
    showToast('Member invited!', 'success'); // ✨ Added
  };

  const handleRemoveInvite = (email) => {
    setInvitedUsers(invitedUsers.filter(u => u !== email));
    showToast('Invitation removed', 'info'); // ✨ Added
  };

  const estimatedReward = stakeAmount * 1.1; // 10% bonus for completion

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <Header currentPage="CreateChallenge" showBackButton={true} onBack={handleBack} />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            Create New Challenge
          </h1>
          <p className="text-slate-600 text-lg">Set your goal, stake your commitment, and start building better habits.</p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Challenge Type */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <label className="block text-lg font-semibold text-slate-900 mb-4">
              Challenge Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setChallengeType('solo')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  challengeType === 'solo'
                    ? 'border-cyan-500 bg-cyan-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-4xl mb-3">🎯</div>
                <div className="font-semibold text-slate-900 mb-1">Solo Challenge</div>
                <div className="text-sm text-slate-600">Take on this challenge by yourself</div>
              </button>

              <button
                onClick={() => setChallengeType('group')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  challengeType === 'group'
                    ? 'border-cyan-500 bg-cyan-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-4xl mb-3">👥</div>
                <div className="font-semibold text-slate-900 mb-1">Group Challenge</div>
                <div className="text-sm text-slate-600">Invite others to join you</div>
              </button>
            </div>
          </div>

          {/* Basic Details */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <label className="block text-lg font-semibold text-slate-900 mb-4">
              Challenge Details
            </label>
            
            {/* Emoji Selector */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Choose an emoji
              </label>
              <div className="flex flex-wrap gap-2">
                {emojis.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setSelectedEmoji(emoji)}
                    className={`w-12 h-12 text-2xl rounded-lg border-2 transition-all hover:scale-110 ${
                      selectedEmoji === emoji
                        ? 'border-cyan-500 bg-cyan-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Challenge Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Morning 5K Run, Read 30 Minutes Daily"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add details about your challenge..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
              />
            </div>
          </div>

          {/* Duration */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <label className="block text-lg font-semibold text-slate-900 mb-4">
              Challenge Duration
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {durationOptions.map((days) => (
                <button
                  key={days}
                  onClick={() => setDuration(days)}
                  className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                    duration === days
                      ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {days} days
                </button>
              ))}
            </div>
            <div className="mt-4 p-4 bg-slate-50 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600">
                Longer challenges have higher success rates. We recommend starting with 21 or 30 days.
              </p>
            </div>
          </div>

          {/* Stake Amount */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <label className="block text-lg font-semibold text-slate-900 mb-4">
              Stake Amount
            </label>
            <div className="mb-4">
              <div className="relative">
                <input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(Number(e.target.value))}
                  min="1"
                  className="w-full px-4 py-4 pr-20 text-2xl font-bold rounded-xl border-2 border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xl font-semibold text-slate-500">
                  USDC
                </div>
              </div>
            </div>

            {/* Quick amounts */}
            <div className="flex flex-wrap gap-2 mb-4">
              {[10, 25, 50, 100].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setStakeAmount(amount)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors"
                >
                  {amount} USDC
                </button>
              ))}
            </div>

            {/* Reward Estimate */}
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Potential Return:</span>
                <span className="text-2xl font-bold text-green-600">{estimatedReward.toFixed(1)} USDC</span>
              </div>
              <p className="text-xs text-slate-600">
                Complete the challenge to get your stake back plus a 10% bonus!
              </p>
            </div>
          </div>

          {/* Verification Method */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <label className="block text-lg font-semibold text-slate-900 mb-4">
              Verification Method
            </label>
            <div className="space-y-3">
              <button
                onClick={() => setVerificationMethod('photo')}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${
                  verificationMethod === 'photo'
                    ? 'border-cyan-500 bg-cyan-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Camera className="w-6 h-6 text-cyan-600 flex-shrink-0" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900 mb-1">Photo Proof</div>
                  <div className="text-sm text-slate-600">Upload a photo each day as evidence</div>
                </div>
              </button>

              <button
                onClick={() => setVerificationMethod('checkin')}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${
                  verificationMethod === 'checkin'
                    ? 'border-cyan-500 bg-cyan-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <CheckCircle2 className="w-6 h-6 text-cyan-600 flex-shrink-0" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900 mb-1">Simple Check-in</div>
                  <div className="text-sm text-slate-600">Mark completion with a daily check-in</div>
                </div>
              </button>

              <button
                onClick={() => setVerificationMethod('metrics')}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${
                  verificationMethod === 'metrics'
                    ? 'border-cyan-500 bg-cyan-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Upload className="w-6 h-6 text-cyan-600 flex-shrink-0" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900 mb-1">Metrics & Data</div>
                  <div className="text-sm text-slate-600">Submit measurable data (e.g., steps, weight)</div>
                </div>
              </button>
            </div>
          </div>

          {/* Group Settings (only if group challenge) */}
          {challengeType === 'group' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Group Settings
              </label>
              
              {/* Public/Private Toggle */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-700">Challenge Visibility</span>
                  <button
                    onClick={() => setIsPublic(!isPublic)}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      isPublic ? 'bg-cyan-500' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      isPublic ? 'translate-x-6' : 'translate-x-0'
                    }`}></div>
                  </button>
                </div>
                <p className="text-sm text-slate-600">
                  {isPublic ? 'Public: Anyone can join this challenge' : 'Private: Only invited members can join'}
                </p>
              </div>

              {/* Invite Users */}
              {!isPublic && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Invite Members
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="Enter email or wallet address"
                      className="flex-1 px-4 py-2 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddInvite()}
                    />
                    <button
                      onClick={handleAddInvite}
                      className="px-4 py-2 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                  </div>

                  {invitedUsers.length > 0 && (
                    <div className="space-y-2">
                      {invitedUsers.map((user, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <span className="text-sm text-slate-700">{user}</span>
                          <button
                            onClick={() => handleRemoveInvite(user)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Summary Card */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-4">Challenge Summary</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-cyan-100">Type:</span>
                <span className="font-semibold">{challengeType === 'solo' ? 'Solo Challenge' : 'Group Challenge'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-cyan-100">Duration:</span>
                <span className="font-semibold">{duration} days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-cyan-100">Stake Amount:</span>
                <span className="font-semibold">{stakeAmount} USDC</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-cyan-100">Potential Return:</span>
                <span className="font-semibold text-yellow-300">{estimatedReward.toFixed(1)} USDC</span>
              </div>
              {challengeType === 'group' && (
                <div className="flex items-center justify-between">
                  <span className="text-cyan-100">Visibility:</span>
                  <span className="font-semibold">{isPublic ? 'Public' : 'Private'}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleCancel}
              disabled={loading}
              className="flex-1 px-6 py-4 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button 
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Lock className="w-5 h-5" />
              {loading ? 'Creating...' : `Create & Stake ${stakeAmount} USDC`}
            </button>
          </div>

          {/* Terms */}
          <p className="text-sm text-slate-500 text-center">
            By creating this challenge, you agree to lock {stakeAmount} USDC in a smart contract. 
            Funds will be returned upon successful completion.
          </p>
        </div>
      </main>

      {/* ✨ Confirmation Modal 
      <ConfirmationModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={() => router.push('/Dashboard')}
        title="Discard Changes?"
        message="You have unsaved changes. Are you sure you want to leave?"
        confirmText="Discard"
        cancelText="Keep Editing"
        type="warning"
      />
*/}
      {/* ✨ Loading Overlay */}
      {loading && <Loading text="Creating your challenge..." fullscreen />}
    </div>
  );
}