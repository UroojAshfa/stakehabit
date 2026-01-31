"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Search, Filter, Users, Calendar, TrendingUp, Flame, Trophy, Clock, Plus, ArrowRight } from 'lucide-react';
import Header from '../header';
import { useToast } from '@/components/ui/toast'; 
import ConfirmationModal from '@/components/ui/confirmationModal'; 
import Loading from '@/components/loading'; 

export default function BrowseChallenges() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [selectedDuration, setSelectedDuration] = React.useState('all');
  const [sortBy, setSortBy] = React.useState('popular');
  const [loading, setLoading] = React.useState(true); 
  const [joiningChallenge, setJoiningChallenge] = React.useState(false);
  const [showJoinModal, setShowJoinModal] = React.useState(false); 
  const [selectedChallengeToJoin, setSelectedChallengeToJoin] = React.useState(null); 
  
  const { showToast } = useToast(); 

  //loading challenges data
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: 'all', name: 'All Categories', icon: '🌟' },
    { id: 'fitness', name: 'Fitness', icon: '💪' },
    { id: 'learning', name: 'Learning', icon: '📚' },
    { id: 'wellness', name: 'Wellness', icon: '🧘' },
    { id: 'productivity', name: 'Productivity', icon: '⚡' },
    { id: 'creativity', name: 'Creativity', icon: '🎨' },
  ];

  const publicChallenges = [
    {
      id: 1,
      title: "30-Day Morning Workout",
      emoji: "🏋️",
      category: "fitness",
      duration: 30,
      participants: 145,
      stakeAmount: 50,
      description: "Join us for daily morning workouts! Build strength and discipline together.",
      trending: true,
      startDate: "Jan 10, 2025",
      difficulty: "Intermediate"
    },
    {
      id: 2,
      title: "Read 1 Book Per Week",
      emoji: "📖",
      category: "learning",
      duration: 21,
      participants: 89,
      stakeAmount: 30,
      description: "Expand your mind by reading consistently. Share insights with the community.",
      trending: true,
      startDate: "Jan 8, 2025",
      difficulty: "Beginner"
    },
    {
      id: 3,
      title: "Daily Meditation Practice",
      emoji: "🧘",
      category: "wellness",
      duration: 14,
      participants: 234,
      stakeAmount: 20,
      description: "10 minutes of daily meditation to reduce stress and improve focus.",
      trending: false,
      startDate: "Jan 12, 2025",
      difficulty: "Beginner"
    },
    {
      id: 4,
      title: "100 Days of Code",
      emoji: "💻",
      category: "productivity",
      duration: 100,
      participants: 67,
      stakeAmount: 100,
      description: "Code for at least 1 hour every day. Perfect for aspiring developers.",
      trending: true,
      startDate: "Jan 15, 2025",
      difficulty: "Advanced"
    },
    {
      id: 5,
      title: "Daily Drawing Challenge",
      emoji: "🎨",
      category: "creativity",
      duration: 30,
      participants: 52,
      stakeAmount: 25,
      description: "Create one drawing every day. Improve your art skills progressively.",
      trending: false,
      startDate: "Jan 5, 2025",
      difficulty: "Beginner"
    },
    {
      id: 6,
      title: "5K Run Every Morning",
      emoji: "🏃",
      category: "fitness",
      duration: 21,
      participants: 178,
      stakeAmount: 40,
      description: "Wake up and run 5K before 8 AM. Build your endurance and morning routine.",
      trending: true,
      startDate: "Jan 7, 2025",
      difficulty: "Intermediate"
    },
  ];

  const handleDashboard = () => {
    router.push('/Dashboard');
  };

  const handleBack = () => {
    router.push('/Dashboard');
  };

  const handleProfile = () => {
    router.push('/Profile');
  };

  const handleCreateChallenge = () => {
    showToast('Opening challenge creator...', 'info'); 
    router.push('/CreateChallenge');
  };

  const handleJoinChallenge = (challenge) => {
    //confirmation modal before joining
    setSelectedChallengeToJoin(challenge);
    setShowJoinModal(true);
  };

  const confirmJoin = () => {
    if (!selectedChallengeToJoin) return;

    setJoiningChallenge(true);
    showToast('Preparing to join challenge...', 'info');

    setTimeout(() => {
      setJoiningChallenge(false);
      showToast(`Successfully joined "${selectedChallengeToJoin.title}"! 🎉`, 'success');
      
      // Navigate to challenge detail
      setTimeout(() => {
        router.push(`/ChallengeDetail/${selectedChallengeToJoin.id}`);
      }, 1000);
    }, 2000);
  };

  const handleChallengeClick = (challengeId) => {
    showToast('Loading challenge details...', 'info'); 
    router.push(`/ChallengeDetail/${challengeId}`);
  };

  // filter change handlers with toast
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    const category = categories.find(c => c.id === categoryId);
    if (categoryId !== 'all') {
      showToast(`Filtering by ${category.name}`, 'info');
    }
  };

  const handleDurationChange = (duration) => {
    setSelectedDuration(duration);
    if (duration !== 'all') {
      const durationNames = {
        short: 'Short (≤14 days)',
        medium: 'Medium (15-30 days)',
        long: 'Long (30+ days)'
      };
      showToast(`Filtering by ${durationNames[duration]}`, 'info');
    }
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    const sortNames = {
      popular: 'Most Popular',
      recent: 'Recently Added',
      participants: 'Most Participants',
      stake: 'Highest Stake'
    };
    showToast(`Sorted by ${sortNames[sort]}`, 'info');
  };

  const filteredChallenges = publicChallenges.filter(challenge => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || challenge.category === selectedCategory;
    const matchesDuration = selectedDuration === 'all' ||
                           (selectedDuration === 'short' && challenge.duration <= 14) ||
                           (selectedDuration === 'medium' && challenge.duration > 14 && challenge.duration <= 30) ||
                           (selectedDuration === 'long' && challenge.duration > 30);
    return matchesSearch && matchesCategory && matchesDuration;
  });

  const getDifficultyColor = (difficulty) => {
    const colors = {
      Beginner: 'bg-green-100 text-green-700 border-green-200',
      Intermediate: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      Advanced: 'bg-red-100 text-red-700 border-red-200'
    };
    return colors[difficulty] || colors.Beginner;
  };

  // loading state while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
        <Header currentPage="Browse" showBackButton={true} onBack={handleBack} />
        <Loading text="Loading challenges..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <Header currentPage="Browse" showBackButton={true} onBack={handleBack} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            Discover Challenges
          </h1>
          <p className="text-slate-600 text-lg">Join public challenges and build habits with a supportive community.</p>
        </div>

        {/* Search and Create CTA */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search challenges..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
            />
          </div>
          <button
            onClick={handleCreateChallenge}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Create Your Own
          </button>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
                    selectedCategory === category.id
                      ? 'bg-cyan-500 text-white shadow-md'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-cyan-500'
                  }`}
                >
                  <span>{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Duration & Sort */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-semibold text-slate-700 mb-2 block">Duration</label>
              <select
                value={selectedDuration}
                onChange={(e) => handleDurationChange(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              >
                <option value="all">All Durations</option>
                <option value="short">Short (≤14 days)</option>
                <option value="medium">Medium (15-30 days)</option>
                <option value="long">Long (30+ days)</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-semibold text-slate-700 mb-2 block">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              >
                <option value="popular">Most Popular</option>
                <option value="recent">Recently Added</option>
                <option value="participants">Most Participants</option>
                <option value="stake">Highest Stake</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-slate-600">
          Showing <span className="font-semibold text-slate-900">{filteredChallenges.length}</span> challenges
        </div>

        {/* Challenge Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredChallenges.map((challenge) => (
            <div
              key={challenge.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-cyan-500 transition-all group cursor-pointer"
              onClick={() => handleChallengeClick(challenge.id)}
            >
              {/* Challenge Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center text-3xl">
                    {challenge.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-cyan-600 transition-colors">
                      {challenge.title}
                    </h3>
                    {challenge.trending && (
                      <div className="flex items-center gap-1 text-xs text-orange-600 font-semibold mt-1">
                        <Flame className="w-3 h-3" />
                        Trending
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                {challenge.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Users className="w-4 h-4 text-cyan-500" />
                  <span className="font-medium">{challenge.participants} joined</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="w-4 h-4 text-cyan-500" />
                  <span className="font-medium">{challenge.duration} days</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getDifficultyColor(challenge.difficulty)}`}>
                  {challenge.difficulty}
                </span>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-700">
                  Starts {challenge.startDate}
                </span>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div>
                  <div className="text-xs text-slate-500">Stake Required</div>
                  <div className="text-lg font-bold text-cyan-600">{challenge.stakeAmount} USDC</div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleJoinChallenge(challenge);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-md transition-all flex items-center gap-1 text-sm"
                >
                  Join Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredChallenges.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No challenges found</h3>
            <p className="text-slate-600 mb-6">Try adjusting your filters or search query.</p>
            <button
              onClick={handleCreateChallenge}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Your Own Challenge
            </button>
          </div>
        )}

        {/* Popular Categories Banner */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-8 text-white mb-8">
          <h3 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h3>
          <p className="text-cyan-50 mb-6">Create your own challenge and invite others to join you on your journey!</p>
          <button
            onClick={handleCreateChallenge}
            className="px-6 py-3 bg-white text-cyan-600 rounded-xl font-semibold hover:bg-cyan-50 transition-all inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Challenge
          </button>
        </div>
      </main>

      {/* Join Challenge */}
      <ConfirmationModal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        onConfirm={confirmJoin}
        title="Join Challenge?"
        message={selectedChallengeToJoin ? `You're about to join "${selectedChallengeToJoin.title}" and stake ${selectedChallengeToJoin.stakeAmount} USDC for ${selectedChallengeToJoin.duration} days. Ready to commit?` : ''}
        confirmText={`Stake ${selectedChallengeToJoin?.stakeAmount} USDC & Join`}
        cancelText="Not Yet"
        type="info"
      />

    
      {joiningChallenge && <Loading text="Joining challenge..." fullscreen />}
    </div>
  );
}