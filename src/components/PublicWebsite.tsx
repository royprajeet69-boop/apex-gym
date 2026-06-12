import React, { useState } from 'react';
import { 
  Shield, 
  MapPin, 
  Sparkles, 
  User, 
  Award, 
  ChevronDown, 
  Flame, 
  Layers, 
  Compass, 
  TrendingUp, 
  HeartHandshake, 
  Phone, 
  Mail, 
  Clock, 
  CalendarDays,
  Play,
  Check,
  Plus,
  Instagram
} from 'lucide-react';
import { 
  MembershipPlan, 
  Trainer, 
  FitnessClass, 
  GymCustomization, 
  BlogArticle
} from '../types';

interface PublicProps {
  customization: GymCustomization;
  plans: MembershipPlan[];
  trainers: Trainer[];
  classes: FitnessClass[];
  blogs: BlogArticle[];
  themeColorClasses: any;
  onBookTrial: () => void;
  onSelectPlan: (planId: string) => void;
  onBookClassClick: (cl: FitnessClass) => void;
  faqList: { q: string; a: string; category: string }[];
}

export default function PublicWebsite({
  customization,
  plans,
  trainers,
  classes,
  blogs,
  themeColorClasses,
  onBookTrial,
  onSelectPlan,
  onBookClassClick,
  faqList
}: PublicProps) {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [selectedDay, setSelectedDay] = useState<'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'>('Monday');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeClassCategory, setActiveClassCategory] = useState<string>('All');

  // Filter plans based on period toggle
  const filteredPlans = plans.filter(p => {
    if (billingPeriod === 'annual') {
      return p.period === 'annual' || p.id === 'plan-recovery'; // VIP serves both
    } else {
      return p.period === 'monthly';
    }
  });

  const daysOfWeek: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[] = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];

  // Map trainers for easy lookup
  const getTrainerName = (id: string) => {
    return trainers.find(t => t.id === id)?.name || 'Head Instructor';
  };

  // Facilities elements
  const zones = [
    { name: 'Elite Barbell Deck', desc: '14 high-grade lifting platforms loaded with competition calibrated plates.', icon: Award },
    { name: 'Metabolic Cardio Grid', desc: 'Assault airbikes, water rowers, and advanced curved wood curved treadmills.', icon: Flame },
    { name: 'Vigor Training Arena', desc: 'Turf runs, sled tracks, climbing rigs, and heavy kettlebell stacks.', icon: Layers },
    { name: 'Apex Cryo-Recovery Zone', desc: '4°C pristine cold plunge bath basins paired with 85°C dry Finnish saunas.', icon: Sparkles }
  ];

  return (
    <div className={`bg-zinc-950 text-zinc-100 font-sans selection:${themeColorClasses.bg} selection:text-black`}>
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 md:px-8 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.78), rgba(9,9,11,0.98)), url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1500')" }}>
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none" />
        
        {/* Colorful dynamic ambient light glow */}
        <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-15 blur-[120px] pointer-events-none ${themeColorClasses.bg}`} />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black border border-white/10 rounded-full shadow-2xl backdrop-blur-sm animate-fade-in">
            <span className={`flex h-2 w-2 rounded-full ${themeColorClasses.bg} animate-pulse`} />
            <span className={`text-[9px] tracking-[0.25em] font-extrabold uppercase ${themeColorClasses.text} font-mono`}>
              ★ NO-LIMIT PHYSICAL OVERLOAD
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-black tracking-tighter text-white uppercase text-center leading-[0.85] italic">
            {customization.heroHeadline}
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed font-sans">
            {customization.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
            <a
              href="#memberships"
              className={`w-full sm:w-auto skew-btn ${themeColorClasses.bg} ${themeColorClasses.bgHover || 'hover:opacity-95'} text-zinc-950 font-black tracking-widest text-xs px-8 py-4 rounded transition duration-200 shadow-xl shadow-[#CCFF00]/10 text-center uppercase italic cursor-pointer`}
            >
              <span className="skew-btn-content">Join APEX Now</span>
            </a>
            <button
              onClick={onBookTrial}
              className="w-full sm:w-auto skew-btn bg-zinc-950 hover:bg-zinc-900 active:bg-zinc-900 px-8 py-4 rounded border border-white/20 font-black tracking-widest text-xs text-white transition text-center uppercase cursor-pointer italic"
            >
              <span className="skew-btn-content">Book Free Trial</span>
            </button>
            <a
              href="#trainers"
              className={`w-full sm:w-auto ${themeColorClasses.text} hover:text-white font-black tracking-widest uppercase text-[10px] py-2 transition text-center italic mt-2 sm:mt-0 ml-0 sm:ml-2`}
            >
              Meet Private Coaches →
            </a>
          </div>

          {/* Quick numbers tracker bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-12 border-t border-white/10 text-center">
            <div className="p-3">
              <div className="text-3xl font-display font-black text-white italic tracking-tight">4,800+ SQF</div>
              <div className="text-[9px] text-zinc-500 uppercase font-mono tracking-widest mt-1">High-Spec Facility</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-display font-black text-[#CCFF00] italic tracking-tight">100% EXCEL</div>
              <div className="text-[9px] text-zinc-500 uppercase font-mono tracking-widest mt-1">Certified Coaches</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-display font-black text-white italic tracking-tight">20+ SESSIONS</div>
              <div className="text-[9px] text-zinc-500 uppercase font-mono tracking-widest mt-1">Weekly classes</div>
            </div>
            <div className="p-3">
              <div className="text-3xl font-display font-black text-[#CCFF00] italic tracking-tight">1,500+ BUILT</div>
              <div className="text-[9px] text-zinc-500 uppercase font-mono tracking-widest mt-1">Transformations</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section id="about" className="py-24 border-t border-zinc-900 bg-zinc-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual Grid Column */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400" 
                  alt="Lifting heavy weights" 
                  className="rounded-2xl object-cover h-64 w-full grayscale contrast-125 border border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
                  <h4 className={`${themeColorClasses.text} font-bold text-lg font-mono`}>OUR MISSION</h4>
                  <p className="text-zinc-400 text-xs mt-2 leading-relaxed">
                    To construct an unshakeable athletic standard. We dismiss fitness shortcuts, providing highly meticulous, sports science coaching inside a community-driven climate.
                  </p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
                  <h3 className="text-white font-extrabold text-2xl font-mono">100% PASSION</h3>
                  <p className="text-zinc-500 text-xs mt-1">
                    No judgments, no egos. We sweat side-by-side. Beginners push weight records alongside powerlifters.
                  </p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400" 
                  alt="Dumbbells rack" 
                  className="rounded-2xl object-cover h-64 w-full grayscale border border-zinc-800"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Narrative Column */}
            <div className="space-y-6 lg:pl-6">
              <span className={`text-xs font-bold uppercase tracking-widest ${themeColorClasses.text}`}>
                // CRUCIAL BRAND IDENTIFICATION
              </span>
              <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white uppercase italic">
                WHERE ELITE INTENSITY ENCOUNTERS RECOVERY COMFORTS
              </h2>
              <div className={`h-1 w-16 ${themeColorClasses.bg} rounded`} />
              
              <p className="text-zinc-300 text-base leading-relaxed">
                Founded in 2020 by competitive weightlifters and certified physical wellness specialists, we recognized a major failure in local gyms. They either provided standard equipment with lifeless environments, or specialized coaching spaces lacking visual hygiene, changing areas, and professional recovery services.
              </p>
              <p className="text-zinc-400 text-sm leading-relaxed">
                APEX bridges that exact gap. On one side, we host massive, competition-standard Olympic platforms, rugged steel power racks, and dynamic heavy dumbells. On the other side, we feature immaculate, custom-curated recovery lounges featuring ice plunge pools and infrared saunas to repair damaged tissue quickly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-900 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="text-zinc-300 font-medium">Competition Standard Equipment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="text-zinc-300 font-medium">Ice Baths & Infrared Saunas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="text-zinc-300 font-medium">Science-Backed Performance Plans</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="text-zinc-300 font-medium font-bold">100% Secure Member Portal Included</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WORKOUT CLASSES & GROUP SESSIONS */}
      <section id="classes" className="py-24 bg-zinc-900/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`text-xs font-bold uppercase tracking-widest ${themeColorClasses.text}`}>
              PROGRAM OVERVIEW
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
              COACH-LED ATHLETIC TRAINING
            </h2>
            <p className="mt-4 text-zinc-400 text-sm sm:text-base">
              Explore our structured training categories. Led by certified industry specialists who customize modifications for your current skill or loading tier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-950 rounded-2xl border border-zinc-800 p-6 space-y-4 hover:border-zinc-700 transition">
              <div className={`w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center ${themeColorClasses.text}`}>
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white">CrossFit & MetCon</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Our core workouts of the day (WOD). Combines gymnastics control, cardiovascular intervals, and barbell clean-and-jerks to construct an indestructible engine.
              </p>
              <div className="text-[11px] font-mono text-zinc-600 bg-zinc-900 p-2 rounded flex justify-between uppercase">
                <span>INTENSITY: HIGH</span>
                <span>🔥 650 kcal/hr</span>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-2xl border border-zinc-805 p-6 space-y-4 hover:border-zinc-700 transition">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                <Flame className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white">Powerlifting Club</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Focus on mechanical calibration of Squats, Bench Press, and Deadlifts. Develop maximum central nervous system power and skeletal bone density.
              </p>
              <div className="text-[11px] font-mono text-zinc-600 bg-zinc-900 p-2 rounded flex justify-between uppercase">
                <span>INTENSITY: MEDIUM</span>
                <span>⚡ STRENGTH BULK</span>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-2xl border border-zinc-808 p-6 space-y-4 hover:border-zinc-700 transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white">Yoga & Joint Mobility</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Active myofascial release, static positions, and spinal hip adjustments. Perfect for lifters to increase range of motion, prevent tears, and alleviate standard lower back tension.
              </p>
              <div className="text-[11px] font-mono text-zinc-600 bg-zinc-900 p-2 rounded flex justify-between uppercase">
                <span>INTENSITY: LOW</span>
                <span>🧘 FLEXIBILITY & REPAIR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLASS SCHEDULE TIMETABLE SECTION */}
      <section id="schedule" className="py-24 bg-zinc-950 border-t border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div>
              <span className={`text-xs font-bold uppercase tracking-widest ${themeColorClasses.text} font-mono`}>
                // Weekly Timetable
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2">
                INTERACTIVE SESSION BOOKING
              </h2>
            </div>

            {/* Quick explanation tag */}
            <p className="text-zinc-400 text-xs sm:text-sm max-w-md mt-4 md:mt-0 font-light leading-relaxed">
              Click any scheduled block below to enroll. Simulated reservation passes will automatically draft confirmation alerts right onto your active alerts terminal!
            </p>
          </div>

          {/* Interactive Day selector blocks */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900/60 rounded-xl border border-zinc-850 mb-8 max-w-4xl">
            {daysOfWeek.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition duration-150 cursor-pointer ${
                  selectedDay === day
                    ? `${themeColorClasses.bg} text-zinc-950 font-black`
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {day.substring(0, 3)}
              </button>
            ))}
          </div>

          {/* Schedule timetable list for active Day */}
          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl">
            <div className="bg-zinc-950/80 p-4 border-b border-zinc-800 grid grid-cols-12 text-xs font-bold font-mono tracking-wider text-zinc-500 uppercase">
              <div className="col-span-3 sm:col-span-2">Start Time</div>
              <div className="col-span-5 sm:col-span-4">Session & Discipline</div>
              <div className="col-span-4 sm:col-span-2">Private Coach</div>
              <div className="col-span-2 hidden sm:block">Room Area</div>
              <div className="col-span-2 hidden sm:col-span-1 block">Level</div>
              <div className="col-span-4 sm:col-span-1 text-right">Join Action</div>
            </div>

            <div className="divide-y divide-zinc-800">
              {classes.filter(c => c.day === selectedDay).length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-xs font-mono">
                  No group workouts configured for {selectedDay}. Change Customization or add mock sessions in the Admin panel!
                </div>
              ) : (
                classes.filter(c => c.day === selectedDay).map((cl) => {
                  const trainer = trainers.find(t => t.id === cl.trainerId);
                  const isFull = cl.bookedCount >= cl.capacity;

                  return (
                    <div 
                      key={cl.id} 
                      className="p-4 grid grid-cols-12 items-center text-sm hover:bg-zinc-850/60 transition"
                    >
                      {/* 1. Time */}
                      <div className="col-span-3 sm:col-span-2 font-mono text-zinc-100 font-extrabold flex items-center gap-1">
                        <Clock className={`h-3 w-3 ${themeColorClasses.text} shrink-0`} />
                        {cl.time}
                      </div>

                      {/* 2. Class details */}
                      <div className="col-span-5 sm:col-span-4 space-y-1">
                        <div className="font-extrabold text-white text-sm uppercase flex items-center gap-2">
                          {cl.name}
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono uppercase font-bold tracking-tight ${
                            cl.category === 'CrossFit' ? 'bg-orange-950 text-orange-400 border border-orange-900/30' :
                            cl.category === 'Strength' ? 'bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/20' :
                            cl.category === 'Yoga' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/30' :
                            cl.category === 'HIIT' ? 'bg-rose-950 text-rose-400 border border-rose-900/30' :
                            'bg-zinc-800 text-zinc-300'
                          }`}>
                            {cl.category}
                          </span>
                        </div>
                        <p className="text-zinc-400 text-xs truncate max-w-xs md:max-w-md hidden sm:block">
                          {cl.description}
                        </p>
                      </div>

                      {/* 3. Trainer */}
                      <div className="col-span-4 sm:col-span-2 text-xs flex items-center gap-1.5 text-zinc-300">
                        {trainer ? (
                          <>
                            <img 
                              src={trainer.image} 
                              alt={trainer.name} 
                              className="w-5 h-5 rounded-full object-cover border border-zinc-700 shrink-0" 
                              referrerPolicy="no-referrer"
                            />
                            <span className="font-medium truncate">{trainer.name.replace('Coach ', '')}</span>
                          </>
                        ) : (
                          <span className="text-zinc-500">Unassigned Staff</span>
                        )}
                      </div>

                      {/* 4. Room */}
                      <div className="col-span-2 hidden sm:block text-xs font-mono text-zinc-400">
                        {cl.room}
                      </div>

                      {/* 5. Intensity Level */}
                      <div className="col-span-2 hidden sm:col-span-1 block text-xs">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold font-mono tracking-tight ${
                          cl.intensity === 'High' || cl.intensity === 'Elite'
                            ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                            : cl.intensity === 'Low'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/20'
                        }`}>
                          {cl.intensity}
                        </span>
                      </div>

                      {/* 6. Enlist Button */}
                      <div className="col-span-4 sm:col-span-1 text-right">
                        {isFull ? (
                          <span className="text-[10px] uppercase font-mono text-red-500 bg-red-950/25 px-2 py-1 rounded font-bold">
                            FULL
                          </span>
                        ) : (
                          <button
                            onClick={() => onBookClassClick(cl)}
                            className={`${themeColorClasses.bg} ${themeColorClasses.bgHover || 'hover:opacity-90'} text-zinc-950 rounded px-3 py-1 text-xs font-black uppercase tracking-wider transition cursor-pointer italic`}
                          >
                            Book
                          </button>
                        )}
                        <span className="block text-[9px] text-zinc-500 mt-1 font-mono">
                          {cl.bookedCount}/{cl.capacity} slots
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEMBERSHIP PRICING COMPARISON TABLE */}
      <section id="memberships" className="py-24 bg-zinc-900/60 relative">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`text-xs font-bold uppercase tracking-widest ${themeColorClasses.text}`}>
              MEMBERSHIP TIERS
            </span>
            <h2 className="mt-2 text-4xl sm:text-5xl font-black text-white uppercase">
              TRANSPARENT VALUE COMMITTED
            </h2>
            <div className={`h-1 w-20 ${themeColorClasses.bg} mx-auto mt-4 rounded-full`} />
            
            {/* Billing toggler */}
            <div className="mt-8 inline-flex items-center p-1 bg-zinc-950 rounded-lg border border-zinc-800">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition ${
                  billingPeriod === 'monthly'
                    ? `${themeColorClasses.bg} text-zinc-950`
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Monthly Plans
              </button>
              <button
                onClick={() => setBillingPeriod('annual')}
                className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition ${
                  billingPeriod === 'annual'
                    ? `${themeColorClasses.bg} text-zinc-950`
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Annual Save Rates
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredPlans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-zinc-950 rounded-2xl border flex flex-col justify-between overflow-hidden transition relative ${
                  plan.isPopular 
                    ? `border-[#CCFF00] scale-[1.03] shadow-lg shadow-[#CCFF00]/5` 
                    : 'border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {plan.isPopular && (
                  <div className={`absolute top-0 right-0 ${themeColorClasses.bg} text-zinc-950 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-bl-lg font-mono`}>
                    Gym Favorite
                  </div>
                )}

                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                      {plan.category} Plan
                    </span>
                    <h3 className="text-xl font-extrabold uppercase text-white mt-1">
                      {plan.name}
                    </h3>
                    <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed h-10">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1 pt-2 border-t border-zinc-900">
                    <span className="text-4xl sm:text-5xl font-black text-white">$</span>
                    <span className="text-4xl sm:text-5xl font-black text-white">{plan.price}</span>
                    <span className="text-zinc-500 text-xs font-mono lowercase">
                      /{plan.period === 'annual' ? 'yr' : 'mo'}
                    </span>
                  </div>

                  {/* Benefit bullet lists */}
                  <ul className="space-y-3.5 pt-4 text-xs">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-zinc-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 bg-zinc-900/60 border-t border-zinc-900">
                  <button
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${
                      plan.isPopular
                        ? `${themeColorClasses.bg} text-zinc-950 font-black italic`
                        : 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
                    }`}
                  >
                    Enroll tier pass
                  </button>
                  <p className="text-center text-[9px] text-zinc-500 mt-2 font-mono">
                    No sign-up fee • Cancel seamlessly anytime
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* Core Referral bonus reminder if customization enabled */}
          {customization.enableReferralBonus && (
            <div className="mt-16 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 rounded-2xl p-6 sm:p-8 border border-zinc-850 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl text-center md:text-left">
                <span className={`text-xs bg-[#CCFF00]/10 ${themeColorClasses.text} border border-[#CCFF00]/20 px-2.5 py-1 rounded font-mono font-bold tracking-widest uppercase`}>
                  ACTIVE REFERRAL SCHEME
                </span>
                <p className="text-zinc-300 text-sm leading-relaxed pt-1.5">
                  {customization.referralBonusText}
                </p>
              </div>
              <button
                onClick={onBookTrial}
                className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs px-5 py-3 rounded-xl border border-zinc-750 transition tracking-wider uppercase shrink-0"
              >
                Initiate Referral Code
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. TRAINER PROFILES */}
      <section id="trainers" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
                SCIENTIFIC RECRUITMENT TIER
              </span>
              <h2 className="mt-2 text-4xl sm:text-5xl font-black text-white uppercase">
                COACHING LEADERS OF APEX
              </h2>
            </div>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-md mt-4 md:mt-0 font-light">
              We employ exclusively accredited coaches with physical therapy, exercise physiology, or Olympic lifting credentials. No commercial gimmick marketers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((coach) => (
              <div 
                key={coach.id} 
                className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden hover:border-zinc-700 transition flex flex-col justify-between"
              >
                <div className="relative h-72 w-full bg-zinc-950 overflow-hidden">
                  <img 
                    src={coach.image} 
                    alt={coach.name} 
                    className="w-full h-full object-cover grayscale brightness-90 hover:scale-[1.04] hover:grayscale-0 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 text-amber-500 font-mono text-[9px] px-2 py-0.5 rounded uppercase tracking-wider font-extrabold flex items-center gap-1">
                    <span>★ RATING: {coach.rating}</span>
                  </div>
                </div>

                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-extrabold text-zinc-100">{coach.name}</h3>
                    
                    {/* Specialties */}
                    <div className="flex flex-wrap gap-1">
                      {coach.specialties.map((spec, i) => (
                        <span key={i} className="text-[10px] bg-zinc-950 text-zinc-300 px-2 py-0.5 rounded border border-zinc-800">
                          {spec}
                        </span>
                      ))}
                    </div>

                    <p className="text-zinc-400 text-xs leading-relaxed pt-1 font-light">
                      {coach.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-850 space-y-2">
                    <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                      Certificates & Credentials
                    </span>
                    <div className="space-y-1.5 text-[10px] text-zinc-300 font-mono bg-zinc-950 p-2.5 rounded border border-zinc-900">
                      {coach.certifications.map((cert, idx) => (
                        <div key={idx} className="flex items-center gap-1">
                          <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                          <span className="truncate">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FACILITIES SHOWCASE */}
      <section id="facilities" className="py-24 bg-zinc-900/30 border-t border-b border-zinc-900/60 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
              Visual Tour
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black text-white uppercase">
              THE APEX PERFORMANCE ENVIRONMENT
            </h2>
            <p className="mt-4 text-zinc-400 text-sm">
              Our floor space is categorized into specialized zones to optimize mental motivation and allow safe, clean, distraction-free barbell movements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {zones.map((zone, i) => {
              const ZoneIcon = zone.icon;
              return (
                <div 
                  key={i} 
                  className="bg-zinc-950 border border-zinc-850 rounded-xl p-5 hover:scale-[1.01] transition duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500 shrink-0">
                      <ZoneIcon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-white uppercase tracking-wider">{zone.name}</h3>
                    <p className="text-zinc-400 text-xs leading-relaxed font-light">
                      {zone.desc}
                    </p>
                  </div>
                  <span className="block text-[10px] font-mono text-zinc-700 mt-4 uppercase">
                    // ZONE CODE: 00{i+1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. LATEST FITNESS ARTICLES & CMS BLOGS */}
      <section id="blog" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
                SCIENTIFIC INTEL
              </span>
              <h2 className="mt-2 text-4xl sm:text-5xl font-black text-white uppercase">
                COACH-PUBLISHED PUBLICATIONS
              </h2>
            </div>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-sm mt-4 md:mt-0 font-light">
              Get genuine athletic nutritional science, sleep protocols, and conditioning logs. Updated directly by our certified floor coaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((art) => (
              <article 
                key={art.id} 
                className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden hover:border-zinc-700 transition flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 w-full bg-zinc-950">
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200" 
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/90 border border-zinc-700 text-zinc-200 text-[9px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                      {art.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                      <span>By {art.author}</span>
                      <span>•</span>
                      <span>{art.date}</span>
                    </div>

                    <h3 className="text-base font-extrabold text-white leading-snug group-hover:text-amber-500 transition-colors">
                      {art.title}
                    </h3>

                    <p className="text-zinc-400 text-xs leading-relaxed max-h-16 overflow-hidden">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-zinc-900/60 bg-zinc-900/10 hover:bg-zinc-900/25 transition">
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                    {/* Read timing */}
                    <span>{art.readTime}</span>
                    {/* Simulated modal expansion since it is preloaded */}
                    <button 
                      onClick={() => alert(`Expansion details for article: ${art.title}\n\n${art.content}`)}
                      className="text-amber-500 hover:underline cursor-pointer"
                    >
                      READ LITE FULL ARTICLE →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION SECTION */}
      <section className="py-24 bg-zinc-900/50 border-t border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500 font-mono">
              RESOLVING DOUBLE THOUGHTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase mt-1">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-4">
            {faqList.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden transition"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full text-left p-5 flex items-center justify-between focus:outline-none"
                  >
                    <span className="text-zinc-100 font-bold text-sm sm:text-base uppercase flex items-center gap-2">
                      <span className="text-xs font-mono text-zinc-650">0{index + 1}.</span>
                      {item.q}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-zinc-500 transition-transform ${isOpen ? 'rotate-180 text-amber-500' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="p-5 pt-0 text-zinc-400 text-xs sm:text-sm border-t border-zinc-900 leading-relaxed font-light">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CONTACT, EMAIL / SMS AUTOMATION LOGS & SIMULATED GOOGLE MAPS */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Hour details & Operations column */}
            <div className="lg:col-span-4 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
                OFFICE DESK
              </span>
              <h2 className="text-3xl font-black text-white uppercase">
                CONTACT APEX EXECUTIVE TEAM
              </h2>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Have bulk company corporate membership, joint trial bookings, or specific personal trainer requirements? Reach out directly via our secure phone, email or physical dispatch office code below.
              </p>

              <div className="space-y-4 text-xs font-mono text-zinc-300">
                <div className="flex items-center gap-3 bg-zinc-900/60 p-3 rounded-lg border border-zinc-800">
                  <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase">Telephone Desk</div>
                    <div className="text-white font-bold">{customization.contactPhone}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-zinc-900/60 p-3 rounded-lg border border-zinc-800">
                  <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase">Email support</div>
                    <div className="text-white font-bold">{customization.contactEmail}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-zinc-900/60 p-3 rounded-lg border border-zinc-800">
                  <MapPin className="h-4 w-4 text-amber-500 shrink-0" />
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase">Location Arena physical address</div>
                    <div className="text-white font-bold">{customization.locationAddress}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timetable / Working Hours */}
            <div className="lg:col-span-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 relative">
              <span className="text-xs font-bold font-mono text-zinc-500 uppercase tracking-widest block mb-4">
                // Operational Facility Hours
              </span>
              
              <div className="divide-y divide-zinc-800 space-y-3 font-mono text-xs text-zinc-300">
                <div className="flex justify-between py-2">
                  <span className="text-zinc-400 font-bold uppercase">Monday - Friday</span>
                  <span className="text-white font-semibold">{customization.hoursWeekdays}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-zinc-400 font-bold uppercase">Saturday</span>
                  <span className="text-white font-semibold">{customization.hoursSaturday}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-zinc-400 font-bold uppercase">Sunday</span>
                  <span className="text-white font-semibold">{customization.hoursSunday}</span>
                </div>

                <p className="text-[10px] text-zinc-500 pt-4 leading-relaxed font-light text-center">
                  * All major fitness floor areas close strictly 15 minutes prior to the facility lockout code.
                </p>
              </div>
            </div>

            {/* Stylish Interactive Vector Location Sandbox Map! */}
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500 font-mono block">
                LOCAL MAP LOCATION DIRECTORY
              </span>

              {/* Styled mock map layout */}
              <div className="h-60 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden relative shadow-2xl flex flex-col justify-between p-4">
                <div className="absolute inset-0 bg-radial-gradient from-zinc-850 to-zinc-950 opacity-40 select-none flex items-center justify-center p-4">
                  {/* Grid layout pretending to be map blocks */}
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none opacity-20">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div key={i} className="border border-zinc-700" />
                    ))}
                  </div>

                  {/* Simulated subway line and river roads! */}
                  <div className="absolute top-1/3 left-0 right-0 h-1 bg-zinc-600/40 rotate-12" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-1.5 bg-sky-950" />
                </div>

                {/* Simulated Marker Bubble */}
                <div className="relative z-10 mx-auto mt-6 bg-zinc-950 border border-zinc-750 p-2.5 rounded-lg max-w-xs flex gap-2.5 items-center shadow-2xl">
                  <div className="w-6.5 h-6.5 bg-amber-500 rounded-full flex items-center justify-center text-zinc-950 font-bold animate-bounce text-[10px]">
                    📍
                  </div>
                  <div>
                    <h4 className="text-white font-extrabold text-[11px] uppercase">APEX HQ GYM</h4>
                    <p className="text-[9px] text-zinc-400 font-mono leading-tight">{customization.locationAddress}</p>
                  </div>
                </div>

                <div className="relative z-10 bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 p-2.5 rounded-lg flex items-center justify-between text-[11px]">
                  <span className="text-zinc-300 font-mono">Simulated Local Geo-Tracking</span>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-amber-500 font-extrabold uppercase tracking-wider text-[10px] hover:underline"
                  >
                    LAUNCH GPS MAP NAVIGATION →
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 11. SOCIAL INSTAGRAM CAROUSEL & FOLLOW CTA */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900 border-b relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(204,255,0,0.06),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="flex flex-col items-center justify-center gap-2">
            <span className={`text-[10px] font-mono font-black uppercase tracking-widest ${themeColorClasses.text} bg-zinc-900/80 px-3.5 py-1 rounded-full border border-zinc-800`}>
              @APEXATHLETICCLUB
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase italic tracking-tight">
              JOIN THE SOCIAL DIVISION
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
              Unlock daily biomechanical secrets, high-resolution training schedules, and active multi-athlete progress reels directly on your dynamic feed.
            </p>
          </div>

          {/* Grid representation of gorgeous athletic feed posts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto pt-6">
            <div className="group relative aspect-square bg-zinc-900 rounded-xl overflow-hidden border border-zinc-850">
              <img 
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400" 
                alt="Athletic training" 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="h-6 w-6 text-[#CCFF00]" />
              </div>
            </div>
            <div className="group relative aspect-square bg-zinc-900 rounded-xl overflow-hidden border border-zinc-850">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400" 
                alt="Active sprint conditioning" 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="h-6 w-6 text-[#CCFF00]" />
              </div>
            </div>
            <div className="group relative aspect-square bg-zinc-900 rounded-xl overflow-hidden border border-zinc-850">
              <img 
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400" 
                alt="Meal prep structure" 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="h-6 w-6 text-[#CCFF00]" />
              </div>
            </div>
            <div className="group relative aspect-square bg-zinc-900 rounded-xl overflow-hidden border border-zinc-850">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400" 
                alt="Cold plunge recovery loop" 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="h-6 w-6 text-[#CCFF00]" />
              </div>
            </div>
          </div>

          <div className="pt-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 ${themeColorClasses.bg} text-black font-black text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl hover:opacity-95 transition-all italic shadow-2xl hover:scale-[1.01] active:scale-[0.99] cursor-pointer`}
            >
              <Instagram className="h-4.5 w-4.5" />
              Follow Our Official Instagram Division
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
