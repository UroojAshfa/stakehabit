"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, ArrowLeft, ThumbsUp, ThumbsDown, Eye, Calendar, AlertCircle, CheckCircle, XCircle, MessageSquare, Flag } from 'lucide-react';
import Header from '../header';
import { useToast } from '@/components/ui/toast';
import ConfirmationModal from '@/components/ui/confirmationModal'; 
import Loading from '@/components/loading'; 

export default function VerificationPage() {
  const router = useRouter();
  const [selectedSubmission, setSelectedSubmission] = React.useState(null);
  const [verificationNote, setVerificationNote] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('pending');
  const [loading, setLoading] = React.useState(true); 
  const [processing, setProcessing] = React.useState(false); 
  const [showRejectModal, setShowRejectModal] = React.useState(false); 
  const [showApproveModal, setShowApproveModal] = React.useState(false); 
  const [submissionToProcess, setSubmissionToProcess] = React.useState(null); 
  
  const { showToast } = useToast(); 

  
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Mock submissions data
  const submissions = [
    {
      id: 1,
      challengeId: 1,
      challengeTitle: "5K Morning Run",
      challengeEmoji: "🏃",
      user: {
        name: "Sarah K.",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        reputation: 920
      },
      date: "Today at 6:30 AM",
      timestamp: "2 hours ago",
      day: 10,
      totalDays: 21,
      proof: {
        type: "photo",
        url: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=400&fit=crop",
        description: "Completed my 5K run this morning! Feeling great 💪"
      },
      status: "pending",
      verifications: {
        approved: 3,
        rejected: 0,
        required: 5
      }
    },
    {
      id: 2,
      challengeId: 1,
      challengeTitle: "5K Morning Run",
      challengeEmoji: "🏃",
      user: {
        name: "Mike D.",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        reputation: 850
      },
      date: "Today at 7:15 AM",
      timestamp: "1 hour ago",
      day: 10,
      totalDays: 21,
      proof: {
        type: "photo",
        url: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop",
        description: "Morning run done! Beautiful sunrise today 🌅"
      },
      status: "pending",
      verifications: {
        approved: 2,
        rejected: 1,
        required: 5
      }
    },
    {
      id: 3,
      challengeId: 3,
      challengeTitle: "Meditate 10min",
      challengeEmoji: "🧘",
      user: {
        name: "Emma L.",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        reputation: 780
      },
      date: "Yesterday at 8:00 PM",
      timestamp: "16 hours ago",
      day: 5,
      totalDays: 14,
      proof: {
        type: "photo",
        url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
        description: "10 minutes of peaceful meditation ✨"
      },
      status: "approved",
      verifications: {
        approved: 5,
        rejected: 0,
        required: 5
      }
    },
    {
      id: 4,
      challengeId: 1,
      challengeTitle: "5K Morning Run",
      challengeEmoji: "🏃",
      user: {
        name: "Alex P.",
        avatar: "https://randomuser.me/api/portraits/men/22.jpg",
        reputation: 650
      },
      date: "Yesterday at 6:45 AM",
      timestamp: "1 day ago",
      day: 9,
      totalDays: 21,
      proof: {
        type: "photo",
        url: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&h=400&fit=crop",
        description: "Completed today's run!"
      },
      status: "rejected",
      verifications: {
        approved: 1,
        rejected: 4,
        required: 5
      },
      rejectionReason: "Image doesn't show clear evidence of 5K completion"
    }
  ];

  const handleBack = () => {
    router.push('/Dashboard');
  };

  const handleDashboard = () => {
    router.push('/Dashboard');
  };

  const handleBrowse = () => {
    router.push('/Browse');
  };

  const handleProfile = () => {
    router.push('/Profile');
  };

  const handleViewChallenge = (challengeId) => {
    showToast('Loading challenge details...', 'info'); 
    router.push(`/ChallengeDetail/${challengeId}`);
  };

  // approve handler
  const handleApprove = (submission) => {
    setSubmissionToProcess(submission);
    setShowApproveModal(true);
  };

  const confirmApprove = () => {
    if (!submissionToProcess) return;

    setProcessing(true);
    showToast('Submitting approval to blockchain...', 'info');

    // Submit approval to blockchain
    setTimeout(() => {
      console.log(`Approving submission ${submissionToProcess.id}`);
      setProcessing(false);
      setSelectedSubmission(null);
      setSubmissionToProcess(null);
      showToast(`Approved ${submissionToProcess.user.name}'s submission! `, 'success');
      // Refresh submissions
    }, 2000);
  };

  //reject handler
  const handleReject = (submission) => {
    setSubmissionToProcess(submission);
    setShowRejectModal(true);
  };

  const confirmReject = () => {
    if (!submissionToProcess) return;

    if (!verificationNote.trim()) {
      showToast('Please provide a reason for rejection', 'error');
      return;
    }

    setProcessing(true);
    showToast('Submitting rejection to blockchain...', 'info');

    // Submit rejection to blockchain
    setTimeout(() => {
      console.log(`Rejecting submission ${submissionToProcess.id} with note: ${verificationNote}`);
      setProcessing(false);
      setSelectedSubmission(null);
      setSubmissionToProcess(null);
      setVerificationNote('');
      showToast(`Rejected ${submissionToProcess.user.name}'s submission`, 'warning');
      
    }, 2000);
  };

  const handleReport = (submission) => {
    showToast(`Reporting ${submission.user.name}'s submission for review...`, 'warning');
    
    // Submit report
    setTimeout(() => {
      console.log(`Reporting submission ${submission.id}`);
      showToast('Submission reported successfully. Moderators will review it.', 'success');
    }, 1000);
  };

  
  const handleFilterChange = (status) => {
    setFilterStatus(status);
    const statusNames = {
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      all: 'All'
    };
    showToast(`Showing ${statusNames[status]} submissions`, 'info');
  };

  const filteredSubmissions = submissions.filter(sub => {
    if (filterStatus === 'all') return true;
    return sub.status === filterStatus;
  });

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: AlertCircle },
      approved: { color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle },
      rejected: { color: 'bg-red-100 text-red-700 border-red-200', icon: XCircle }
    };
    const badge = badges[status];
    const Icon = badge.icon;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${badge.color} flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  // loading state while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
        <Header currentPage="Verification" showBackButton={true} onBack={handleBack} />
        <Loading text="Loading verification queue..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <Header currentPage="Verification" showBackButton={true} onBack={handleBack} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            Verification Queue
          </h1>
          <p className="text-slate-600 text-lg">Review and verify peer submissions to maintain challenge integrity.</p>
        </div>

        {/* Info Banner */}
        <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-6 mb-8 flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0">
            <Eye className="w-5 h-5 text-cyan-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">Your Verification Matters</h3>
            <p className="text-sm text-slate-600">
              As a group challenge participant, your honest verification helps maintain trust and accountability. 
              Each submission needs {submissions[0]?.verifications.required} verifications to be approved.
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6">
          <div className="border-b border-slate-200">
            <div className="flex gap-8">
              <button
                onClick={() => handleFilterChange('pending')}
                className={`pb-3 px-1 font-semibold transition-colors relative ${
                  filterStatus === 'pending' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Pending
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-yellow-100 text-yellow-700">
                  {submissions.filter(s => s.status === 'pending').length}
                </span>
                {filterStatus === 'pending' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => handleFilterChange('approved')}
                className={`pb-3 px-1 font-semibold transition-colors relative ${
                  filterStatus === 'approved' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Approved
                {filterStatus === 'approved' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => handleFilterChange('rejected')}
                className={`pb-3 px-1 font-semibold transition-colors relative ${
                  filterStatus === 'rejected' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Rejected
                {filterStatus === 'rejected' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
              <button
                onClick={() => handleFilterChange('all')}
                className={`pb-3 px-1 font-semibold transition-colors relative ${
                  filterStatus === 'all' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                All
                {filterStatus === 'all' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Submissions Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredSubmissions.map((submission) => (
            <div
              key={submission.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all"
            >
              {/* Submission Header */}
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src={submission.user.avatar}
                    alt={submission.user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-slate-900">{submission.user.name}</div>
                    <div className="text-xs text-slate-500">
                      Rep: {submission.user.reputation} • {submission.timestamp}
                    </div>
                  </div>
                </div>
                {getStatusBadge(submission.status)}
              </div>

              {/* Challenge Info */}
              <div 
                className="px-4 py-3 bg-slate-50 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => handleViewChallenge(submission.challengeId)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{submission.challengeEmoji}</span>
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{submission.challengeTitle}</div>
                    <div className="text-xs text-slate-600">Day {submission.day}/{submission.totalDays}</div>
                  </div>
                </div>
                <ArrowLeft className="w-4 h-4 text-slate-400 rotate-180" />
              </div>

              {/* Proof Image */}
              <div className="relative">
                <img 
                  src={submission.proof.url}
                  alt="Submission proof"
                  className="w-full h-64 object-cover cursor-pointer"
                  onClick={() => setSelectedSubmission(submission)}
                />
                <button
                  onClick={() => setSelectedSubmission(submission)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors"
                >
                  <Eye className="w-4 h-4 text-slate-700" />
                </button>
              </div>

              {/* Description */}
              <div className="p-4">
                <p className="text-sm text-slate-700 mb-3">{submission.proof.description}</p>
                
                {/* Verification Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-600 font-medium">Verifications</span>
                    <span className="text-slate-900 font-semibold">
                      {submission.verifications.approved + submission.verifications.rejected}/{submission.verifications.required}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${(submission.verifications.approved / submission.verifications.required) * 100}%` }}
                      ></div>
                    </div>
                    {submission.verifications.rejected > 0 && (
                      <div className="flex items-center gap-1 text-xs text-red-600">
                        <ThumbsDown className="w-3 h-3" />
                        {submission.verifications.rejected}
                      </div>
                    )}
                  </div>
                </div>

                {/* Rejection Reason (if rejected) */}
                {submission.status === 'rejected' && submission.rejectionReason && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                    <div className="text-xs font-semibold text-red-900 mb-1">Rejection Reason:</div>
                    <div className="text-xs text-red-700">{submission.rejectionReason}</div>
                  </div>
                )}

                {/* Action Buttons */}
                {submission.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(submission)}
                      className="flex-1 px-4 py-2 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(submission)}
                      className="flex-1 px-4 py-2 bg-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-300 transition-colors flex items-center justify-center gap-2"
                    >
                      <ThumbsDown className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => handleReport(submission)}
                      className="px-4 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-colors"
                    >
                      <Flag className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSubmissions.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No submissions to verify</h3>
            <p className="text-slate-600">All caught up! Check back later for new submissions.</p>
          </div>
        )}
      </main>

      {/* Detailed View Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={selectedSubmission.user.avatar}
                  alt={selectedSubmission.user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-slate-900">{selectedSubmission.user.name}</div>
                  <div className="text-sm text-slate-600">
                    {selectedSubmission.challengeEmoji} {selectedSubmission.challengeTitle} • Day {selectedSubmission.day}
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedSubmission(null);
                  setVerificationNote('');
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <XCircle className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            
            <div className="p-6">
              {/* Large Image */}
              <img 
                src={selectedSubmission.proof.url}
                alt="Submission proof"
                className="w-full rounded-xl mb-4"
              />

              {/* Description */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-2">Description</h4>
                <p className="text-slate-700">{selectedSubmission.proof.description}</p>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="text-xs text-slate-500 mb-1">Submitted</div>
                  <div className="font-semibold text-slate-900">{selectedSubmission.date}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="text-xs text-slate-500 mb-1">Reputation</div>
                  <div className="font-semibold text-slate-900">{selectedSubmission.user.reputation}</div>
                </div>
              </div>

              {/* Reject Section (only if status is pending) */}
              {selectedSubmission.status === 'pending' && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Rejection Reason (required for rejection)
                  </label>
                  <textarea
                    value={verificationNote}
                    onChange={(e) => setVerificationNote(e.target.value)}
                    placeholder="Explain why this submission should be rejected..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
                  />
                </div>
              )}

              {/* Action Buttons */}
              {selectedSubmission.status === 'pending' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(selectedSubmission)}
                    disabled={processing}
                    className="flex-1 px-6 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ThumbsUp className="w-5 h-5" />
                    {processing ? 'Processing...' : 'Approve Submission'}
                  </button>
                  <button
                    onClick={() => handleReject(selectedSubmission)}
                    disabled={processing}
                    className="flex-1 px-6 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ThumbsDown className="w-5 h-5" />
                    {processing ? 'Processing...' : 'Reject Submission'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Approve  */}
      <ConfirmationModal
        isOpen={showApproveModal}
        onClose={() => setShowApproveModal(false)}
        onConfirm={confirmApprove}
        title="Approve Submission?"
        message={submissionToProcess ? `Confirm that ${submissionToProcess.user.name}'s submission meets the challenge requirements.` : ''}
        confirmText="Approve ✓"
        cancelText="Cancel"
        type="success"
      />

      {/* Reject */}
      <ConfirmationModal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={confirmReject}
        title="Reject Submission?"
        message={submissionToProcess ? `Are you sure you want to reject ${submissionToProcess.user.name}'s submission? Make sure you've provided a clear reason.` : ''}
        confirmText="Reject ✗"
        cancelText="Cancel"
        type="danger"
      />

      
      {processing && <Loading text="Processing verification..." fullscreen />}
    </div>
  );
}