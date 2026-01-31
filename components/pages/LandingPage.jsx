//  "use client";
//  import Header from '@/components/header';
// import { ArrowRight, CheckCircle2, Zap, Shield, Users, Lock, Eye, TrendingUp, Award, ChevronDown } from 'lucide-react';

// export default function StakeHabitLanding() {
//   const [isScrolled, setIsScrolled] = React.useState(false);
//   const [openFaq, setOpenFaq] = React.useState(null);
//   const [statsAnimated, setStatsAnimated] = React.useState(false);
//   const statsRef = React.useRef(null);

//   React.useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const useCounter = (end, duration = 2000) => {
//     const [count, setCount] = React.useState(0);
    
//     React.useEffect(() => {
//       if (!statsAnimated) return;
      
//       let startTime;
//       const step = (timestamp) => {
//         if (!startTime) startTime = timestamp;
//         const progress = timestamp - startTime;
//         const percentage = Math.min(progress / duration, 1);
        
//         setCount(Math.floor(end * percentage));
        
//         if (percentage < 1) {
//           requestAnimationFrame(step);
//         }
//       };
      
//       requestAnimationFrame(step);
//     }, [statsAnimated, end, duration]);
    
//     return count;
//   };

//   const activeMembers = useCounter(3200);
//   const successRate = useCounter(89);
//   const stakesReturned = useCounter(240);

//   React.useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setStatsAnimated(true);
//         }
//       },
//       { threshold: 0.3 }
//     );

//     if (statsRef.current) {
//       observer.observe(statsRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   const faqs = [
//     {
//       question: "How does the staking mechanism work?",
//       answer: "When you join a challenge, you stake tokens (USDC) via a smart contract on Base. The contract locks your funds for the challenge duration. Upon successful completion with peer verification, your stake is automatically returned to your wallet."
//     },
//     {
//       question: "What happens if I miss a day?",
//       answer: "Missing days reduces your completion percentage. Depending on the challenge rules, you may forfeit a portion or all of your stake. Group challenges often have grace periods and community voting for edge cases."
//     },
//     {
//       question: "How is verification handled?",
//       answer: "You submit daily proof (photos, metrics, or check-ins). For group challenges, peers verify your submissions. The blockchain records all verifications immutably, ensuring transparency and preventing fraud."
//     },
//     {
//       question: "Can I create private challenges?",
//       answer: "Yes! You can create solo challenges or invite specific friends to private group challenges. All challenge types use the same blockchain verification system."
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative">
//       {/* Animated Background */}
//       <div className="fixed inset-0 z-0">
//         <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
//         <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
//         <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
//       </div>

//       {/* Content */}
//       <div className="relative z-10">
//         {/* Glassmorphism Header */}
//         <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-xl shadow-lg shadow-cyan-500/5 border-b border-cyan-500/10' : 'bg-transparent'}`}>
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3 group cursor-pointer">
//                 <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:shadow-cyan-500/80 transition-all group-hover:scale-110">
//                   <CheckCircle2 className="w-6 h-6 text-white" />
//                 </div>
//                 <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">StakeHabit</span>
//               </div>
              
//               <nav className="hidden md:flex items-center gap-8">
//                 <a href="#how-it-works" className="text-slate-300 hover:text-cyan-400 transition-colors">How it Works</a>
//                 <a href="#features" className="text-slate-300 hover:text-cyan-400 transition-colors">Features</a>
//                 <a href="#faq" className="text-slate-300 hover:text-cyan-400 transition-colors">FAQ</a>
//                 <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all">
//                   Connect Wallet
//                 </button>
//               </nav>
//             </div>
//           </div>
//         </header>

//         {/* Hero Section */}
//         <section className="pt-32 sm:pt-40 pb-20 px-4 sm:px-6">
//           <div className="max-w-7xl mx-auto text-center">
//             <div className="inline-block mb-8 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium backdrop-blur-sm shadow-lg shadow-cyan-500/20 animate-pulse">
//               <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-ping"></span>
//               🔗 Base & Farcaster Native
//             </div>
            
//             <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 px-4">
//               <span className="text-white">Commit With</span>
//               <br />
//               <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
//                 Real Stakes
//               </span>
//             </h1>
            
//             <p className="text-lg sm:text-xl text-slate-400 mb-4 max-w-2xl mx-auto px-4">
//               Put your money where your habits are.
//             </p>
//             <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto px-4">
//               Stake tokens. Build consistency. Get rewarded.
//             </p>
            
//             <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
//               <button className="group px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all flex items-center gap-2">
//                 Get Started
//                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//               </button>
//               <button className="px-8 py-4 rounded-xl border-2 border-slate-700 text-white font-semibold hover:border-cyan-500 hover:bg-cyan-500/10 transition-all backdrop-blur-sm">
//                 Watch Demo
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* App Preview */}
//         <section className="px-4 sm:px-6 pb-20">
//           <div className="max-w-6xl mx-auto">
//             <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/30 transition-all duration-500">
//               <div className="bg-slate-800/50 backdrop-blur-sm px-4 sm:px-8 py-4 sm:py-6 border-b border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
//                 <h2 className="text-xl sm:text-2xl font-bold text-white">My Challenges</h2>
//                 <button className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition-all w-full sm:w-auto">
//                   + New Challenge
//                 </button>
//               </div>
              
//               <div className="p-4 sm:p-8 space-y-4">
//                 <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border-2 border-yellow-500/30 rounded-2xl p-4 sm:p-6 hover:shadow-lg hover:shadow-yellow-500/20 hover:scale-[1.02] transition-all duration-300 group">
//                   <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
//                     <div className="flex items-start gap-3 sm:gap-4 w-full sm:w-auto">
//                       <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-yellow-500/20 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
//                         🏃
//                       </div>
//                       <div className="flex-1">
//                         <h3 className="text-lg sm:text-xl font-bold text-white mb-1">5K Morning Run</h3>
//                         <p className="text-sm sm:text-base text-slate-400">21 days • Group Challenge</p>
//                         <div className="mt-3 w-full bg-slate-800 rounded-full h-2 overflow-hidden">
//                           <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-full rounded-full transition-all duration-1000" style={{ width: '45%' }}></div>
//                         </div>
//                         <p className="text-xs text-slate-400 mt-1">9/21 days completed</p>
//                       </div>
//                     </div>
//                     <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center w-full sm:w-auto sm:min-w-[140px] border border-yellow-500/20">
//                       <div className="text-xl sm:text-2xl font-bold text-cyan-400">50 USDC</div>
//                       <div className="text-xs text-slate-400 mt-1">Staked Amount</div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm border-2 border-green-500/30 rounded-2xl p-4 sm:p-6 hover:shadow-lg hover:shadow-green-500/20 hover:scale-[1.02] transition-all duration-300 group">
//                   <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
//                     <div className="flex items-start gap-3 sm:gap-4 w-full sm:w-auto">
//                       <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-green-500/20 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
//                         📖
//                       </div>
//                       <div className="flex-1">
//                         <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Read Daily</h3>
//                         <p className="text-sm sm:text-base text-slate-400">30 days • Solo Challenge</p>
//                         <div className="mt-3 w-full bg-slate-800 rounded-full h-2 overflow-hidden">
//                           <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: '73%' }}></div>
//                         </div>
//                         <p className="text-xs text-slate-400 mt-1">22/30 days completed</p>
//                       </div>
//                     </div>
//                     <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center w-full sm:w-auto sm:min-w-[140px] border border-green-500/20">
//                       <div className="text-xl sm:text-2xl font-bold text-cyan-400">25 USDC</div>
//                       <div className="text-xs text-slate-400 mt-1">Staked Amount</div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-purple-500/30 rounded-2xl p-4 sm:p-6 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-[1.02] transition-all duration-300 group">
//                   <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
//                     <div className="flex items-start gap-3 sm:gap-4 w-full sm:w-auto">
//                       <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
//                         🧘
//                       </div>
//                       <div className="flex-1">
//                         <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Meditate 10min</h3>
//                         <p className="text-sm sm:text-base text-slate-400">14 days • Group Challenge</p>
//                         <div className="mt-3 w-full bg-slate-800 rounded-full h-2 overflow-hidden">
//                           <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-1000" style={{ width: '28%' }}></div>
//                         </div>
//                         <p className="text-xs text-slate-400 mt-1">4/14 days completed</p>
//                       </div>
//                     </div>
//                     <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center w-full sm:w-auto sm:min-w-[140px] border border-purple-500/20">
//                       <div className="text-xl sm:text-2xl font-bold text-cyan-400">15 USDC</div>
//                       <div className="text-xs text-slate-400 mt-1">Staked Amount</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Blockchain Verification */}
//         <section className="py-20 px-4 sm:px-6">
//           <div className="max-w-7xl mx-auto">
//             <div className="text-center mb-16">
//               <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
//                 Powered by <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Blockchain</span>
//               </h2>
//               <p className="text-slate-400 text-lg">Transparent, immutable, and trustless verification</p>
//             </div>

//             <div className="grid md:grid-cols-3 gap-8">
//               <div className="relative group">
//                 <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
//                 <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all">
//                   <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/50">
//                     <Lock className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-bold text-white mb-3">Smart Contract Lock</h3>
//                   <p className="text-slate-400">Your stake is locked in an immutable smart contract on Base. No one can access it except through verified completion.</p>
//                 </div>
//               </div>

//               <div className="relative group">
//                 <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
//                 <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all">
//                   <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-lg shadow-purple-500/50">
//                     <Eye className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-bold text-white mb-3">Peer Verification</h3>
//                   <p className="text-slate-400">Community members verify your proof submissions. All verifications are recorded on-chain for full transparency.</p>
//                 </div>
//               </div>

//               <div className="relative group">
//                 <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
//                 <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 hover:border-green-500/50 transition-all">
//                   <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-6 shadow-lg shadow-green-500/50">
//                     <Award className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-bold text-white mb-3">Automatic Release</h3>
//                   <p className="text-slate-400">Upon successful completion, the smart contract automatically releases your stake back to your wallet. No intermediaries.</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* How It Works */}
//         <section id="how-it-works" className="py-12 sm:py-20 px-4 sm:px-6">
//           <div className="max-w-7xl mx-auto">
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-12 sm:mb-16 px-4">
//               Simple. <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Transparent.</span> Effective.
//             </h2>
            
//             <div className="grid md:grid-cols-3 gap-8">
//               <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all group">
//                 <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-6 mx-auto border border-cyan-500/30 group-hover:scale-110 transition-transform">
//                   <span className="text-sm font-bold text-cyan-400">STEP 1</span>
//                 </div>
//                 <div className="text-5xl text-center mb-6">💎</div>
//                 <h3 className="text-2xl font-bold text-white mb-3 text-center">Stake Tokens</h3>
//                 <p className="text-slate-400 text-center">
//                   Choose a habit and lock your commitment on-chain
//                 </p>
//               </div>

//               <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10 transition-all group">
//                 <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-6 mx-auto border border-purple-500/30 group-hover:scale-110 transition-transform">
//                   <span className="text-sm font-bold text-purple-400">STEP 2</span>
//                 </div>
//                 <div className="text-5xl text-center mb-6">📸</div>
//                 <h3 className="text-2xl font-bold text-white mb-3 text-center">Submit Proof</h3>
//                 <p className="text-slate-400 text-center">
//                   Track progress daily with photos & peer verification
//                 </p>
//               </div>

//               <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 hover:border-green-500/30 hover:shadow-2xl hover:shadow-green-500/10 transition-all group">
//                 <div className="w-20 h-20 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 mx-auto border border-green-500/30 group-hover:scale-110 transition-transform">
//                   <span className="text-sm font-bold text-green-400">STEP 3</span>
//                 </div>
//                 <div className="text-5xl text-center mb-6">🎉</div>
//                 <h3 className="text-2xl font-bold text-white mb-3 text-center">Get Rewarded</h3>
//                 <p className="text-slate-400 text-center">
//                   Complete your challenge and recover your stake
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Features Grid */}
//         <section id="features" className="py-20 px-4 sm:px-6">
//           <div className="max-w-7xl mx-auto">
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-16">
//               Why <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">StakeHabit</span>?
//             </h2>

//             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//               <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 transition-all group">
//                 <Shield className="w-10 h-10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
//                 <h3 className="text-lg font-bold text-white mb-2">Blockchain Verified</h3>
//                 <p className="text-slate-400 text-sm">Immutable proof of your progress on-chain</p>
//               </div>

//               <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10 transition-all group">
//                 <Users className="w-10 h-10 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
//                 <h3 className="text-lg font-bold text-white mb-2">Social Accountability</h3>
//                 <p className="text-slate-400 text-sm">Join group challenges with friends</p>
//               </div>

//               <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10 transition-all group">
//                 <TrendingUp className="w-10 h-10 text-green-400 mb-4 group-hover:scale-110 transition-transform" />
//                 <h3 className="text-lg font-bold text-white mb-2">Proven Success</h3>
//                 <p className="text-slate-400 text-sm">89% completion rate with staking</p>
//               </div>

//               <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/10 transition-all group">
//                 <Zap className="w-10 h-10 text-yellow-400 mb-4 group-hover:scale-110 transition-transform" />
//                 <h3 className="text-lg font-bold text-white mb-2">Instant Rewards</h3>
//                 <p className="text-slate-400 text-sm">Automatic stake release on completion</p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Animated Stats */}
//         <section ref={statsRef} className="py-12 sm:py-16 px-4 sm:px-6">
//           <div className="max-w-5xl mx-auto">
//             <div className="relative group">
//               <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
//               <div className="relative bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl">
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-white">
//                   <div>
//                     <div className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                       {statsAnimated ? activeMembers.toLocaleString() : '0'}
//                     </div>
//                     <div className="text-slate-400 text-sm sm:text-base">Active Members</div>
//                   </div>
//                   <div>
//                     <div className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                       {statsAnimated ? successRate : '0'}%
//                     </div>
//                     <div className="text-slate-400 text-sm sm:text-base">Success Rate</div>
//                   </div>
//                   <div>
//                     <div className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                       ${statsAnimated ? stakesReturned.toLocaleString() : '0'}K
//                     </div>
//                     <div className="text-slate-400 text-sm sm:text-base">Stakes Returned</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//       {/* Testimonials */}
//       {/* Testimonials */}
// <section className="py-20 px-6">
//   <div className="max-w-7xl mx-auto">
//     <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-16">
//       Loved by <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Habit Builders</span>
//     </h2>

//     <div className="grid md:grid-cols-3 gap-6">
//       {[
//         {
//           quote: "Finally a habit tracker that actually works! The stake keeps me accountable.",
//           name: "Sarah K.",
//           role: "Fitness Enthusiast",
//           img: "https://randomuser.me/api/portraits/women/64.jpg"
//         },
//         {
//           quote: "The blockchain verification removes all doubt. Love the transparency!",
//           name: "Mike D.",
//           role: "Developer",
//           img: "https://randomuser.me/api/portraits/men/60.jpg"
//         },
//         {
//           quote: "Group challenges are amazing. We keep each other motivated daily!",
//           name: "Alex P.",
//           role: "Entrepreneur",
//           img: "https://randomuser.me/api/portraits/men/63.jpg"
//         }
//       ].map((t, i) => (
//         <div
//           key={i}
//           className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
//         >
//           <p className="text-slate-300 mb-6">“{t.quote}”</p>
//           <div className="flex items-center gap-3">
//             <img
//               src={t.img}
//               alt={t.name}
//               className="w-10 h-10 rounded-full object-cover"
//             />
//             <div>
//               <div className="font-semibold text-white">{t.name}</div>
//               <div className="text-sm text-slate-400">{t.role}</div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// </section>

//       {/* Final CTA */}
// <section className="py-24 px-6">
//   <div className="max-w-4xl mx-auto text-center relative">
//     <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl rounded-full"></div>

//     <h2 className="relative text-4xl sm:text-5xl font-bold text-white mb-6">
//       Start Your <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Journey Today</span>
//     </h2>

//     <p className="relative text-slate-400 mb-10 text-lg">
//       Lock in your habits. Let accountability do the rest.
//     </p>

//     <button className="relative px-10 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all flex items-center gap-2 mx-auto">
//       Connect Wallet
//       <ArrowRight className="w-5 h-5" />
//     </button>
//   </div>
// </section>

//       {/* Footer */}
//       <footer className="py-10 px-6 border-t border-slate-800">
//   <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm">
//     Built on <span className="text-cyan-400">Base</span> • Powered by <span className="text-purple-400">Farcaster</span>
//   </div>
// </footer>
//       </div>   {/* closes .relative.z-10 */}
//   </div>    
// );
// }

"use client";

import React from 'react';
import { ArrowRight, CheckCircle2, Zap, TrendingUp, Users, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header';
import { useToast } from '@/components/ui/toast'; 

export default function StakeHabitLanding() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const router = useRouter();
  const { showToast } = useToast(); 

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConnectWallet = () => {
   
    showToast('Connecting wallet...', 'info');
    
    // wallet connection logic here
    // Simulate wallet connection
    setTimeout(() => {
      showToast('Wallet connected successfully! ', 'success');
      // After successful connection, navigate to dashboard
      setTimeout(() => {
        router.push('/Dashboard');
      }, 1000);
    }, 1500);
  };

  const CreateChallenges = () => {
    //navigation toast
    showToast('Opening challenge creator...', 'info');
    router.push('/CreateChallenge');
  };

  const handleLearnMore = () => {
    //How It Works section
    const section = document.getElementById('how-it-works');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      showToast('Learn how StakeHabit works below 👇', 'info');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <Header currentPage="LandingPage" />

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-xs sm:text-sm font-medium">
            🔗 Base & Farcaster Native
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 px-4">
            <span className="text-slate-900">Commit With</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Real Stakes</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-600 mb-4 max-w-2xl mx-auto px-4">
            Put your money where your habits are.
          </p>
          <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto px-4">
            Stake tokens. Build consistency. Get rewarded.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button onClick={handleConnectWallet}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={handleLearnMore} 
              className="px-8 py-4 rounded-full border-2 border-slate-200 text-slate-900 font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* App Preview */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
            {/* App Header */}
            <div className="bg-slate-50 px-4 sm:px-8 py-4 sm:py-6 border-b border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">My Challenges</h2>
              <button onClick={CreateChallenges}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm hover:shadow-lg transition-all w-full sm:w-auto">
                + New
              </button>
            </div>
            
            {/* Challenge Cards */}
            <div className="p-4 sm:p-8 space-y-4">
              {/* Challenge 1 */}
              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-all">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-yellow-400/20 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                      🏃
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">5K Morning Run</h3>
                      <p className="text-sm sm:text-base text-slate-600">21 days • Group Challenge</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center w-full sm:w-auto sm:min-w-[140px]">
                    <div className="text-xl sm:text-2xl font-bold text-cyan-500">50 USDC</div>
                    <div className="text-xs text-slate-500 mt-1">Staked Amount</div>
                  </div>
                </div>
              </div>

              {/* Challenge 2 */}
              <div className="bg-green-50 border-2 border-green-500 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-all">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-green-500/20 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                      📖
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">Read Daily</h3>
                      <p className="text-sm sm:text-base text-slate-600">30 days • Solo Challenge</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center w-full sm:w-auto sm:min-w-[140px]">
                    <div className="text-xl sm:text-2xl font-bold text-green-500">25 USDC</div>
                    <div className="text-xs text-slate-500 mt-1">Staked Amount</div>
                  </div>
                </div>
              </div>

              {/* Challenge 3 */}
              <div className="bg-red-50 border-2 border-red-400 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-all">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-400/20 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                      🧘
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">Meditate 10min</h3>
                      <p className="text-sm sm:text-base text-slate-600">14 days • Group Challenge</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center w-full sm:w-auto sm:min-w-[140px]">
                    <div className="text-xl sm:text-2xl font-bold text-red-400">15 USDC</div>
                    <div className="text-xs text-slate-500 mt-1">Staked Amount</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-slate-900 mb-12 sm:mb-16 px-4">
            Simple. Transparent. Effective.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 bg-opacity-10 flex items-center justify-center mb-6 mx-auto">
                <span className="text-sm font-bold text-cyan-600">STEP 1</span>
              </div>
              <div className="text-5xl text-center mb-6">💎</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">Stake Tokens</h3>
              <p className="text-slate-600 text-center">
                Choose a habit and lock your commitment on-chain
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 bg-opacity-10 flex items-center justify-center mb-6 mx-auto">
                <span className="text-sm font-bold text-purple-600">STEP 2</span>
              </div>
              <div className="text-5xl text-center mb-6">📸</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">Submit Proof</h3>
              <p className="text-slate-600 text-center">
                Track progress daily with photos & peer verification
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="w-20 h-20 rounded-full bg-green-500 bg-opacity-10 flex items-center justify-center mb-6 mx-auto">
                <span className="text-sm font-bold text-green-600">STEP 3</span>
              </div>
              <div className="text-5xl text-center mb-6">🎉</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">Get Rewarded</h3>
              <p className="text-slate-600 text-center">
                Complete your challenge and recover your stake
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl sm:rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center text-white">
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">3.2K</div>
                <div className="text-cyan-100 text-sm sm:text-base">Active Members</div>
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">89%</div>
                <div className="text-cyan-100 text-sm sm:text-base">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">$240K</div>
                <div className="text-cyan-100 text-sm sm:text-base">Stakes Returned</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-slate-900 mb-12 sm:mb-16 px-4">
            Loved by Habit Builders
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <p className="text-slate-600 mb-6 text-sm sm:text-base">
                "Finally a habit tracker that actually works! The stake keeps me accountable."
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src="https://randomuser.me/api/portraits/women/65.jpg" 
                  alt="Profile picture"
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <div className="font-bold text-slate-900 text-sm sm:text-base">Sarah K.</div>
                  <div className="text-xs sm:text-sm text-slate-500">Fitness Enthusiast</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <p className="text-slate-600 mb-6 text-sm sm:text-base">
                "The blockchain verification removes all doubt. Love the transparency!"
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src="https://randomuser.me/api/portraits/men/65.jpg" 
                  alt="Profile picture"
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <div className="font-bold text-slate-900 text-sm sm:text-base">Mike D.</div>
                  <div className="text-xs sm:text-sm text-slate-500">Developer</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <p className="text-slate-600 mb-6 text-sm sm:text-base">
                "Group challenges are amazing. We keep each other motivated daily!"
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src="https://randomuser.me/api/portraits/men/67.jpg" 
                  alt="Profile picture"
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <div className="font-bold text-slate-900 text-sm sm:text-base">Alex P.</div>
                  <div className="text-xs sm:text-sm text-slate-500">Entrepreneur</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-6 px-4">
            Start Your Journey Today
          </h2>
          <button onClick={handleConnectWallet}
          className="px-8 sm:px-10 py-3 sm:py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-base sm:text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 mx-auto">
            Connect Wallet
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 sm:py-8 px-4 sm:px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-xs sm:text-sm">
          Built on Base • Powered by Farcaster
        </div>
      </footer>
    </div>
  );
}