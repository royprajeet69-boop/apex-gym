import React, { useState } from 'react';
import { 
  User, 
  TrendingUp, 
  Award, 
  Calendar, 
  ShieldCheck, 
  Sparkles, 
  Flame, 
  Plus, 
  QrCode, 
  Share2, 
  DollarSign, 
  Activity, 
  ChevronRight,
  Trash2
} from 'lucide-react';
import { Member, MembershipPlan, ActiveChallenge, FitnessClass, GymCustomization } from '../types';
import { getThemeClasses } from '../App';

interface MemberPortalProps {
  member: Member;
  plans: MembershipPlan[];
  challenges: ActiveChallenge[];
  classes: FitnessClass[];
  onLogProgress: (weight: number, bodyFat: number, muscleMass: number) => void;
  onCancelBooking: (bookingId: string) => void;
  onLogWorkout: (challengeId: string) => void;
  customization: GymCustomization;
}

export default function MemberPortal({
  member,
  plans,
  challenges,
  classes,
  onLogProgress,
  onCancelBooking,
  onLogWorkout,
  customization
}: MemberPortalProps) {
  const [newWeight, setNewWeight] = useState<string>('');
  const [newBodyFat, setNewBodyFat] = useState<string>('');
  const [newMuscle, setNewMuscle] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const theme = getThemeClasses(customization.primaryColor);

  // Get active membership details
  const activePlan = plans.find(p => p.id === member.planId);

  // Handle new weight log
  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(newWeight);
    const bf = parseFloat(newBodyFat);
    const mm = parseFloat(newMuscle);

    if (isNaN(w) || isNaN(bf) || isNaN(mm)) {
      alert('Please fill out all progressive composition metrics safely.');
      return;
    }

    onLogProgress(w, bf, mm);
    setNewWeight('');
    setNewBodyFat('');
    setNewMuscle('');
    alert('Progress tracking composition saved securely to local storage database!');
  };

  const copyRefLink = () => {
    navigator.clipboard.writeText(`https://apexclub.com/join?ref=MEM-${member.id.substring(0,6)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Simulated static progress metrics
  const lastProgress = member.progress[member.progress.length - 1] || { weight: 100, bodyFat: 10, muscleMass: 50 };
  const firstProgress = member.progress[0] || lastProgress;

  const totalWeightLoss = (firstProgress.weight - lastProgress.weight).toFixed(1);
  const totalBfDecline = (firstProgress.bodyFat - lastProgress.bodyFat).toFixed(1);
  const totalMuscleGain = (lastProgress.muscleMass - firstProgress.muscleMass).toFixed(1);

  return (
    <div className="bg-zinc-950 text-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* PROFILE OVERVIEW HERO BANNER */}
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-850 to-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-800 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className={`w-20 h-20 bg-zinc-950 rounded-2xl border-2 border-[#CCFF00] overflow-hidden flex items-center justify-center p-1.5 shrink-0 shadow-lg`}>
              {/* High profile dummy avatar representation */}
              <div className="w-full h-full bg-zinc-900 rounded-xl flex items-center justify-center text-[#CCFF00] font-extrabold text-2xl">
                HC
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
                  {member.name}
                </h1>
                <span className="bg-[#CCFF00]/10 text-[#CCFF00] text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded border border-[#CCFF00]/20">
                  ★ VIP ATHLETE
                </span>
              </div>
              <p className="text-zinc-400 text-xs sm:text-sm">
                Active Member Email: <strong className="text-zinc-200">{member.email}</strong> • Verified Phone: <strong className="text-zinc-200">{member.phone}</strong>
              </p>
              <p className="text-[11px] text-zinc-500 font-mono">
                MEMBER COMMITTED SINCE: {member.joinDate} • TOTAL LOBBY ENTRY LOGS: {member.attendanceCount} WORKOUTS
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto text-xs font-mono">
            {/* Membership active stats */}
            <div className="bg-zinc-950/80 p-4 rounded-xl border border-zinc-800 text-center sm:text-left w-full sm:w-44">
              <span className="text-zinc-500 text-[10px] uppercase">Plan status</span>
              <div className="text-emerald-400 font-black text-sm mt-0.5 uppercase tracking-wide">
                ● ACTIVE PREMIUM
              </div>
              <div className="text-zinc-300 font-semibold mt-1 text-xs truncate">
                {activePlan?.name || 'All Access'}
              </div>
            </div>

            <div className="bg-zinc-950/80 p-4 rounded-xl border border-zinc-800 text-center sm:text-left w-full sm:w-44">
              <span className="text-zinc-500 text-[10px] uppercase">Billing Cycle</span>
              <div className="text-white font-extrabold text-sm mt-0.5 font-sans">
                ${activePlan?.price || 149} <span className="text-[10px] text-zinc-500 lowercase">/mo</span>
              </div>
              <div className="text-zinc-400 text-[10px] mt-1">
                Auto-charge: Jul 12, 2026
              </div>
            </div>
          </div>
        </div>

        {/* GRID LAYOUT: LEFT SIDE PROGRESS BAR + LOGS. RIGHT BOOKINGS & CONTESTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLUMN 1 (SPAN 7): BODY METRICS DECK */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
                <div className="flex items-center gap-2">
                  <Activity className={`h-5 w-5 ${theme.text}`} />
                  <h2 className="text-lg font-extrabold uppercase text-white">
                    COMPOSITION PROGRESS INDEX
                  </h2>
                </div>
                <span className="text-[10px] bg-zinc-950 text-zinc-500 border border-zinc-850 px-2 py-0.5 rounded font-mono">
                  UPDATED REAL-TIME
                </span>
              </div>

              {/* Physical Changes Highlight Card Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 text-center">
                  <span className="text-zinc-500 text-[9px] uppercase font-mono tracking-widest block">FAT REMOVED</span>
                  <span className="text-2xl font-black text-rose-500 font-sans block mt-1">{totalWeightLoss} kg</span>
                  <span className="text-[10px] text-zinc-400 mt-0.5">Since enrolling</span>
                </div>

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 text-center">
                  <span className="text-zinc-500 text-[9px] uppercase font-mono tracking-widest block">BODYFAT REDUCTION</span>
                  <span className="text-2xl font-black text-indigo-400 font-sans block mt-1">-{totalBfDecline}%</span>
                  <span className="text-[10px] text-zinc-400 mt-0.5">Visceral shred</span>
                </div>

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 text-center">
                  <span className="text-zinc-500 text-[9px] uppercase font-mono tracking-widest block">MUSCLE GAINED</span>
                  <span className="text-2xl font-black text-emerald-400 font-sans block mt-1">+{totalMuscleGain} kg</span>
                  <span className="text-[10px] text-zinc-400 mt-0.5">Dry lean tissue</span>
                </div>
              </div>

              {/* Meticulous Visual weight progression bars (Custom chart-like rendering using simple css grids) */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-widest font-mono">// Historical Weight Tracking</h3>
                
                <div className="space-y-2">
                  {member.progress.map((prog, idx) => {
                    // Normalize bar widths (assuming max weight ~110kg and min ~50)
                    const normalizedWidth = Math.min(100, Math.max(20, ((prog.weight - 50) / 60) * 100));

                    return (
                      <div key={prog.id} className="flex items-center gap-4 text-xs">
                        <span className="w-20 font-mono text-zinc-500">{prog.date}</span>
                        
                        <div className="flex-1 bg-zinc-950 h-6.5 rounded overflow-hidden border border-zinc-850 flex items-center relative">
                          <div 
                            className="bg-[#CCFF00] h-full rounded transition-all duration-300"
                            style={{ width: `${normalizedWidth}%` }}
                          />
                          <span className="absolute left-3 text-zinc-350 font-black text-[10px]">
                            {prog.weight} kg <span className="font-normal text-zinc-500">({prog.bodyFat}% bf • {prog.muscleMass}% muscle)</span>
                          </span>
                        </div>

                        {idx === member.progress.length - 1 && (
                          <span className="text-[10px] text-emerald-400 font-mono font-bold shrink-0">LATEST</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Composition Entry Form */}
              <form onSubmit={handleLogSubmit} className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-4">
                <h3 className="text-xs font-black uppercase text-white flex items-center gap-1">
                  <Plus className="h-3.5 w-3.5 text-[#CCFF00]" />
                  LOG DAILY SCALE COMPOSITION
                </h3>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-zinc-500 mb-1 font-mono">Weight (kg)</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={newWeight}
                      onChange={(e) => setNewWeight(e.target.value)}
                      placeholder="e.g. 101.5"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1 text-xs text-white uppercase focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-zinc-500 mb-1 font-mono">Body Fat %</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={newBodyFat}
                      onChange={(e) => setNewBodyFat(e.target.value)}
                      placeholder="e.g. 7.9"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1 text-xs text-white uppercase focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-zinc-500 mb-1 font-mono">Muscle mass %</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={newMuscle}
                      onChange={(e) => setNewMuscle(e.target.value)}
                      placeholder="e.g. 53.0"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1 text-xs text-white uppercase focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className={`${theme.bg} ${theme.bgHover || 'hover:opacity-95'} text-zinc-950 font-black text-[11px] py-1.5 uppercase rounded font-mono tracking-wider transition cursor-pointer`}
                >
                  Publish Composition Reading
                </button>
              </form>

            </div>

            {/* UPCOMING RESERVATION TIMETABLE LIST */}
            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
                <div className="flex items-center gap-2">
                  <Calendar className={`h-5 w-5 ${theme.text}`} />
                  <h2 className="text-lg font-extrabold uppercase text-white">
                    YOUR UPCOMING CLASS BOOKINGS
                  </h2>
                </div>
                <span className="bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/25 px-2 py-0.5 rounded text-[10px] font-mono uppercase">
                  CONFIRMED SEATS
                </span>
              </div>

              {classes.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center py-6 font-mono">
                  You have no pending class reservations slots booked. Jump to the Public Website to enroll!
                </p>
              ) : (
                <div className="divide-y divide-zinc-850">
                  {/* Since member is generic, simulate displaying classes with book slots */}
                  {classes.map((cl) => {
                    // random check if enrolled just to make it highly graphical!
                    const isEnrolled = ['class-m1', 'class-t2'].includes(cl.id);
                    
                    if (!isEnrolled) return null;

                    return (
                      <div key={cl.id} className="py-3 flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            {cl.name}
                            <span className="text-[9px] bg-zinc-950 text-zinc-400 px-1.5 py-0.2 ml-1 rounded font-mono border border-zinc-800">
                              {cl.day}
                            </span>
                          </div>
                          <div className="font-mono text-zinc-400 text-xs flex items-center gap-4">
                            <span>🕒 {cl.time} ({cl.duration})</span>
                            <span>🚪 Room: {cl.room}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => onCancelBooking(cl.id)}
                          className="text-red-400 hover:text-red-300 bg-zinc-950 hover:bg-zinc-900 p-2 rounded-lg border border-red-950/20 transition flex items-center gap-1 font-mono text-[10px] uppercase font-bold cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          De-enroll
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* PAYMENT HISTORY & RECEIPTS DATABASE */}
            <div className="bg-zinc-900 rounded-2xl border border-zinc-805 p-6">
              <h2 className="text-sm font-black uppercase text-zinc-400 tracking-wider mb-4 font-mono">
                // System Payment & Receipt History
              </h2>

              <div className="space-y-2 font-mono text-xs text-zinc-400">
                {member.paymentHistory.map((rec) => (
                  <div key={rec.id} className="flex justify-between items-center bg-zinc-950 p-2.5 rounded border border-zinc-900">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-emerald-500" />
                      <div>
                        <div className="text-zinc-200 font-bold">{rec.description}</div>
                        <div className="text-[10px] text-zinc-500">Date: {rec.date} • Reference ID: {rec.id}</div>
                      </div>
                    </div>
                    <div>
                      <span className="text-white font-extrabold mr-3">${rec.amount}</span>
                      <span className="text-[9px] uppercase font-black px-2 py-0.5 rounded bg-emerald-950/30 text-emerald-400 border border-emerald-900/30">
                        {rec.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* COLUMN 2 (SPAN 5): CHALLLENGES & DIGITAL REFERRAL QR CODE CARD */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* GAMIFIED CONTETS & CHALLENGES PANEL */}
            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
                <div className="flex items-center gap-2">
                  <Flame className={`h-5 w-5 ${theme.text}`} />
                  <h2 className="text-lg font-extrabold uppercase text-white">
                    COMMUNITY CHALLENGES
                  </h2>
                </div>
                <span className="bg-indigo-950 text-indigo-400 text-[10px] font-mono px-2 py-0.5 rounded border border-indigo-900/30 font-bold">
                  GAMIFIED FP
                </span>
              </div>

              <p className="text-zinc-400 text-xs">
                Log completed work sets below to acquire **Fitness Points (FP)**. Points unlock elite Apex hoodies, recovery sauna pass extension tokens, and shaker bottles.
              </p>

              <div className="space-y-4">
                {challenges.map((chal) => {
                  // Simulate progress calculations
                  const currentProg = chal.id === 'chal-1' ? 9 : chal.id === 'chal-3' ? 2 : 0;
                  const ratio = Math.min(100, (currentProg / chal.targetValue) * 100);

                  return (
                    <div key={chal.id} className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <h4 className="text-white font-bold text-sm uppercase">
                            {chal.name}
                          </h4>
                          <p className="text-[11px] text-zinc-400 leading-normal max-h-12 overflow-hidden">
                            {chal.description}
                          </p>
                        </div>
                        <span className="text-[#CCFF00] font-mono text-xs font-black shrink-0">
                          +{chal.pointsReward} FP
                        </span>
                      </div>

                      {/* Progress bar ratio */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-zinc-500">Progress metrics: {chal.targetMetric}</span>
                          <span className="text-zinc-300 font-bold">{currentProg} / {chal.targetValue}</span>
                        </div>
                        
                        <div className="bg-zinc-900 h-2 w-full rounded-full border border-zinc-800 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-[#CCFF00] to-yellow-500 h-full rounded-full transition-all duration-300"
                            style={{ width: `${ratio}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2 text-[10px] font-mono">
                        <span className="text-zinc-500">Ends: {chal.endDate}</span>
                        <button
                          onClick={() => onLogWorkout(chal.id)}
                          className="bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-800 hover:border-zinc-700 px-3 py-1 rounded font-bold uppercase transition flex items-center gap-1 cursor-pointer"
                        >
                          Log Work Session
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SMARTPHONE MEMBER QR REFERRAL CARD */}
            <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-2xl border border-[#CCFF00]/20 p-6 space-y-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#CCFF00]" />
              
              <div className="space-y-2">
                <span className="bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/25 px-3 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest font-black inline-block">
                  REFERRAL QR SCHEME
                </span>
                <h3 className="text-lg font-black uppercase text-white">REFER A TEAM MATE</h3>
                <p className="text-zinc-400 text-xs">
                  Your companions receive their immediate free pass, and once they activate any contract, BOTH of you enjoy credit discounts off your respective billings!
                </p>
              </div>

              {/* Custom Simulated Smartphone QR Code element */}
              <div className="w-36 h-36 bg-white rounded-2xl mx-auto p-3 flex flex-col justify-between items-center shadow-2xl relative group">
                <div className="absolute inset-0 bg-[#CCFF00]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none" />
                <QrCode className="w-full h-full text-zinc-900" />
              </div>

              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-tight">
                MEMBER IDENTIFICATION SHARED KEY: APEX-REF-{member.id.substring(0, 8)}
              </p>

              <div className="space-y-2">
                <button
                  onClick={copyRefLink}
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs py-2 rounded-lg border border-zinc-800 hover:border-zinc-700 font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 className={`h-4 w-4 ${theme.text}`} />
                  {copied ? 'COPIED LINK!' : 'COPY UNIQUE DISPATCH LINK'}
                </button>
                <span className="block text-[9px] text-zinc-600 font-mono">
                  * Limitless referrals program allowed • Terms apply.
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
