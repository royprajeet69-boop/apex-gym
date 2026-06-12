import React, { useState, useEffect } from 'react';
import { 
  BellRing, 
  MessageSquare, 
  Mail, 
  CheckCircle, 
  X, 
  Dumbbell, 
  CalendarDays,
  Sparkles,
  Award,
  Instagram
} from 'lucide-react';

import { 
  MembershipPlan, 
  Lead, 
  FitnessClass, 
  Trainer, 
  Member, 
  BlogArticle, 
  GymCustomization, 
  SeoSettings,
  LeadType,
  LeadStatus,
  Testimonial,
  Transformation,
  NotificationLog
} from './types';

import {
  DEFAULT_PLANS,
  DEFAULT_TRAINERS,
  DEFAULT_CLASSES,
  DEFAULT_LEADS,
  DEFAULT_MEMBERS,
  DEFAULT_BLOGS,
  DEFAULT_CUSTOMIZATION,
  DEFAULT_SEO,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TRANSFORMATIONS,
  DEFAULT_CHALLENGES
} from './mockData';

import Header from './components/Header';
import PublicWebsite from './components/PublicWebsite';
import MemberPortal from './components/MemberPortal';
import AdminDashboard from './components/AdminDashboard';
import LeadCapture from './components/LeadCapture';
import Transformations from './components/Transformations';
import WorkoutChatbot from './components/WorkoutChatbot';

// Map customization theme values to styling configurations
export function getThemeClasses(color: string) {
  switch (color) {
    case 'lime':
      return {
        text: 'text-[#CCFF00]',
        textMuted: 'text-[#CCFF00]/80',
        bg: 'bg-[#CCFF00]',
        bgHover: 'hover:bg-[#b5e000]',
        border: 'border-[#CCFF00]/30',
        borderFocus: 'focus:border-[#CCFF00]',
        badge: 'bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/25'
      };
    case 'emerald':
      return {
        text: 'text-emerald-400',
        textMuted: 'text-emerald-300',
        bg: 'bg-emerald-500',
        bgHover: 'hover:bg-emerald-600',
        border: 'border-emerald-500/40',
        borderFocus: 'focus:border-emerald-500',
        badge: 'bg-emerald-950 text-emerald-400 border border-emerald-900/30'
      };
    case 'rose':
      return {
        text: 'text-rose-400',
        textMuted: 'text-rose-350',
        bg: 'bg-rose-500',
        bgHover: 'hover:bg-rose-600',
        border: 'border-rose-500/40',
        borderFocus: 'focus:border-rose-550',
        badge: 'bg-rose-950 text-rose-400 border border-rose-900/30'
      };
    case 'cyan':
      return {
        text: 'text-cyan-400',
        textMuted: 'text-cyan-300',
        bg: 'bg-cyan-500',
        bgHover: 'hover:bg-cyan-600',
        border: 'border-cyan-400/40',
        borderFocus: 'focus:border-cyan-400',
        badge: 'bg-cyan-950 text-cyan-400 border border-cyan-900/30'
      };
    case 'blue':
      return {
        text: 'text-blue-500',
        textMuted: 'text-blue-450',
        bg: 'bg-blue-600',
        bgHover: 'hover:bg-blue-700',
        border: 'border-blue-500/40',
        borderFocus: 'focus:border-blue-550',
        badge: 'bg-blue-950 text-blue-400 border border-blue-900/30'
      };
    case 'amber':
    default:
      return {
        text: 'text-amber-500',
        textMuted: 'text-amber-400',
        bg: 'bg-amber-500',
        bgHover: 'hover:bg-amber-600',
        border: 'border-amber-500/30',
        borderFocus: 'focus:border-amber-500',
        badge: 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
      };
  }
}

export default function App() {
  // --- STATE PERSISTENCE IN LOCAL STORAGE OR MOCKS ---
  const [plans, setPlans] = useState<MembershipPlan[]>(() => {
    const saved = localStorage.getItem('apex_plans');
    return saved ? JSON.parse(saved) : DEFAULT_PLANS;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('apex_leads');
    return saved ? JSON.parse(saved) : DEFAULT_LEADS;
  });

  const [classes, setClasses] = useState<FitnessClass[]>(() => {
    const saved = localStorage.getItem('apex_classes');
    return saved ? JSON.parse(saved) : DEFAULT_CLASSES;
  });

  const [trainers, setTrainers] = useState<Trainer[]>(() => {
    const saved = localStorage.getItem('apex_trainers');
    return saved ? JSON.parse(saved) : DEFAULT_TRAINERS;
  });

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('apex_members');
    return saved ? JSON.parse(saved) : DEFAULT_MEMBERS;
  });

  const [blogs, setBlogs] = useState<BlogArticle[]>(() => {
    const saved = localStorage.getItem('apex_blogs');
    return saved ? JSON.parse(saved) : DEFAULT_BLOGS;
  });

  const [customization, setCustomization] = useState<GymCustomization>(() => {
    const saved = localStorage.getItem('apex_customization');
    return saved ? JSON.parse(saved) : DEFAULT_CUSTOMIZATION;
  });

  const [seo, setSeo] = useState<SeoSettings>(() => {
    const saved = localStorage.getItem('apex_seo');
    return saved ? JSON.parse(saved) : DEFAULT_SEO;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [transformations, setTransformations] = useState<Transformation[]>(DEFAULT_TRANSFORMATIONS);

  // --- INTERACTIVE NAVIGATION & ACTIVE DISPLAY ROLES ---
  const [activeView, setActiveView] = useState<'public' | 'member' | 'admin'>('public');
  
  // --- REAL-TIME COMMUNICATOR AND TOAST ALERTS QUEUE ---
  const [lastNotification, setLastNotification] = useState<{
    id: string;
    type: 'sms' | 'whatsapp' | 'email';
    recipient: string;
    message: string;
    timestamp: string;
  } | null>(null);

  const [showToast, setShowToast] = useState(false);

  // Sync to database
  useEffect(() => {
    localStorage.setItem('apex_plans', JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem('apex_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('apex_classes', JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem('apex_trainers', JSON.stringify(trainers));
  }, [trainers]);

  useEffect(() => {
    localStorage.setItem('apex_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('apex_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('apex_customization', JSON.stringify(customization));
  }, [customization]);

  useEffect(() => {
    localStorage.setItem('apex_seo', JSON.stringify(seo));
  }, [seo]);

  // Toast auto-clear
  useEffect(() => {
    if (lastNotification) {
      setShowToast(true);
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [lastNotification]);

  // --- ACTIONS HANDLERS ---
  
  // 1. Submit lead captured
  const handleAddLead = (leadData: {
    name: string;
    email: string;
    phone: string;
    type: LeadType;
    planId?: string;
    className?: string;
    date: string;
    timeSlot: string;
    notes: string;
  }) => {
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: leadData.name,
      email: leadData.email,
      phone: leadData.phone,
      type: leadData.type,
      status: 'New',
      notes: leadData.notes,
      planId: leadData.planId,
      className: leadData.className,
      date: leadData.date,
      timeSlot: leadData.timeSlot,
      updatedAt: new Date().toISOString()
    };

    setLeads([newLead, ...leads]);

    // Fire simulated automation notification logs triggers!
    let notifyMessage = '';
    let notificationType: 'sms' | 'whatsapp' | 'email' = 'sms';

    if (leadData.type === 'trial') {
      notificationType = 'whatsapp';
      notifyMessage = `🎟️ APEX ATHLETIC PASS: Hello ${leadData.name}, your complimentary pass is confirmed for classes on ${leadData.date} at ${leadData.timeSlot}. Present this message at the lockdesk to claim your shaker bottle! Code: APP-${Math.floor(1000 + Math.random() * 9000)}`;
    } else if (leadData.type === 'consultation') {
      notificationType = 'sms';
      notifyMessage = `⏱️ APEX COACHING SQUAD: Hi ${leadData.name}, Coach Jenkins has scheduled your private body composition assessment diagnostic on ${leadData.date} at ${leadData.timeSlot}. Bring clean gym shoes!`;
    } else {
      notificationType = 'email';
      notifyMessage = `✉️ APEX STRENGTH CENTER: Welcome ${leadData.name}. We received your membership inquiries regarding tier price rates. A dedicated host will call you within 15 minutes. Reference ticket: #${Date.now().toString().substring(10)}`;
    }

    setLastNotification({
      id: `notif-${Date.now()}`,
      type: notificationType,
      recipient: leadData.type === 'membership_inquiry' ? leadData.email : leadData.phone,
      message: notifyMessage,
      timestamp: new Date().toLocaleTimeString()
    });
  };

  // 2. Member logs composition progress
  const handleMemberLogProgress = (weight: number, bodyFat: number, muscleMass: number) => {
    const updatedMembers = members.map(m => {
      if (m.id === 'member-3') { // Superman Cavill ID
        const newRecord = {
          id: `prog-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          weight,
          bodyFat,
          muscleMass
        };
        return {
          ...m,
          progress: [...m.progress, newRecord]
        };
      }
      return m;
    });

    setMembers(updatedMembers);

    setLastNotification({
      id: `notif-${Date.now()}`,
      type: 'email',
      recipient: 'superman@dc.com',
      message: `📈 FITNESS LOG CONFIRMED: Hello Henry Cavill, your daily physical metrics have been synced: Weight: ${weight}kg • Body Fat: ${bodyFat}% • Muscle Mass: ${muscleMass}%. Keep up the intense progressive overload!`,
      timestamp: new Date().toLocaleTimeString()
    });
  };

  // 3. Member cancels class booking
  const handleMemberCancelBooking = (classId: string) => {
    // reduce booked slots in classes base
    const updatedClasses = classes.map(c => {
      if (c.id === classId) {
        return { ...c, bookedCount: Math.max(0, c.bookedCount - 1) };
      }
      return c;
    });
    setClasses(updatedClasses);

    alert('Your class registration seat reservation has been canceled. Slot released to waitlist.');
  };

  // 4. Guest registers workout enrollment from timetable
  const handleBookClassFromTimetable = (cl: FitnessClass) => {
    // Increment count
    const updatedClasses = classes.map(c => {
      if (c.id === cl.id) {
        return { ...c, bookedCount: c.bookedCount + 1 };
      }
      return c;
    });
    setClasses(updatedClasses);

    // Add immediate dispatch trigger
    setLastNotification({
      id: `notif-${Date.now()}`,
      type: 'whatsapp',
      recipient: 'superman@dc.com', // Simulate for Henry
      message: `🎟️ REGISTRATION SUCCESSFUL: You are scheduled for "${cl.name}" on ${cl.day} at ${cl.time}. Room: ${cl.room}. Check your upcoming calendar feeds!`,
      timestamp: new Date().toLocaleTimeString()
    });
  };

  // 5. Member logs progress in a gamified challenge
  const handleMemberLogWorkout = (challengeId: string) => {
    // Simulate updating Henry Cavill metrics
    const updatedMembers = members.map(m => {
      if (m.id === 'member-3') {
        return { ...m, attendanceCount: m.attendanceCount + 1 };
      }
      return m;
    });
    setMembers(updatedMembers);

    setLastNotification({
      id: `notif-${Date.now()}`,
      type: 'sms',
      recipient: '+1 (555) 888-9999',
      message: `🔥 CHALLENGE INCREMENT LOGGED: Henry Cavill checked in! Your workout count increased. Total overall FP score boosted by +50. Maintain the discipline!`,
      timestamp: new Date().toLocaleTimeString()
    });
  };


  // --- FAQ DATA LISTS ---
  const faqListArray = [
    {
      q: 'How do I active a complimentary free trial pass?',
      a: 'Simply fill out the "Free Pass" form in our lead system widget. You can choose to join an open gym slot or reserve a specific certified coach-led group class. Upon submission, an instant ticket passes code is dispatched via SMS or WhatsApp, which you present at our layout entry desk.',
      category: 'trial'
    },
    {
      q: 'What is your corporate cancellation or subscription freeze policy?',
      a: 'We believe in honest physical partnerships. Standard memberships can be frozen, reactivated, or canceled directly through the Member Portal with absolutely zero penalty transaction fees or administrative lock-in penalties.',
      category: 'memberships'
    },
    {
      q: 'Are personal training session programs private?',
      a: 'Absolutely. Personal training involves continuous 1-on-1 private conditioning, kinetic body analysis, and customized meal macronutrients. Apex VIP packages include weekly private coaching sessions, or you can book trainers individually.',
      category: 'personal_training'
    },
    {
      q: 'What are your operational working hours?',
      a: `${customization.gymName} is accessible from ${customization.hoursWeekdays} on work weekdays, ${customization.hoursSaturday} on Saturdays, and ${customization.hoursSunday} on Sundays. Keycode entry tokens are handed out to active Elite and VIP members.`,
      category: 'access'
    },
    {
      q: 'Do you carry cold plunge basins and real saunas?',
      a: 'Yes. Our premium Recovery Zone is stocked with 4°C chilled cold plunge basins and authentic 85°C dry Finnish saunas. Studies show alternating between these states reduces delayed onset muscle soreness (DOMS) up to 40% immediately.',
      category: 'access'
    }
  ];

  const activeThemeClass = getThemeClasses(customization.primaryColor);

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-150 relative">

      {/* PRIMARY HEADER SECTION */}
      <Header
        customization={customization}
        activeView={activeView}
        setActiveView={setActiveView}
        selectedRoleCount={{
          leads: leads.length,
          members: members.length,
          classes: classes.length
        }}
        onWhatsAppClick={() => {
          setLastNotification({
            id: `notif-${Date.now()}`,
            type: 'whatsapp',
            recipient: '+1 (555) Whatsapp',
            message: '🟢 WHATSAPP LIVE BOT CHAT: Welcome to APEX! How can we assist your athletic performance program today? Message back details.',
            timestamp: new Date().toLocaleTimeString()
          });
        }}
        onFreeTrialClick={() => {
          const el = document.getElementById('trial');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* =========================================================================
          VIEW ROUTINGS CONTROLLER (Public Website, Member space, or Admin space)
          ========================================================================= */}
      
      {activeView === 'public' && (
        <div className="animate-fade-in">
          {/* Public Website Sections mapping */}
          <PublicWebsite
            customization={customization}
            plans={plans}
            trainers={trainers}
            classes={classes}
            blogs={blogs}
            themeColorClasses={activeThemeClass}
            onBookTrial={() => {
              const el = document.getElementById('trial');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onSelectPlan={(pId) => {
              const el = document.getElementById('trial');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            onBookClassClick={handleBookClassFromTimetable}
            faqList={faqListArray}
          />

          {/* Transformation Gallery Showcase section */}
          <Transformations
            transformations={transformations}
            testimonials={testimonials}
            themeColor={customization.primaryColor}
          />

          {/* Free Trial reservation capture block */}
          <LeadCapture
            plans={plans}
            classes={classes}
            onSubmitLead={handleAddLead}
            lastNotification={lastNotification}
          />
        </div>
      )}

      {activeView === 'member' && (
        <div className="animate-fade-in">
          {/* Main dashboard for Henry Cavill */}
          <MemberPortal
            member={members.find(m => m.id === 'member-3') || members[0]}
            plans={plans}
            challenges={DEFAULT_CHALLENGES}
            classes={classes}
            onLogProgress={handleMemberLogProgress}
            onCancelBooking={handleMemberCancelBooking}
            onLogWorkout={handleMemberLogWorkout}
            customization={customization}
          />
        </div>
      )}

      {activeView === 'admin' && (
        <div className="animate-fade-in">
          {/* Complete Administrative backends */}
          <AdminDashboard
            plans={plans}
            leads={leads}
            classes={classes}
            trainers={trainers}
            members={members}
            blogs={blogs}
            customization={customization}
            seo={seo}
            testimonials={testimonials}
            transformations={transformations}
            onUpdatePlans={setPlans}
            onUpdateLeads={setLeads}
            onUpdateClasses={setClasses}
            onUpdateTrainers={setTrainers}
            onUpdateMembers={setMembers}
            onUpdateBlogs={setBlogs}
            onUpdateCustomization={setCustomization}
            onUpdateSeo={setSeo}
          />
        </div>
      )}

      {/* FIXED BOTTOM FOOTER SECTION (Clean and aesthetic) */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-12 px-4 sm:px-6 lg:px-8 text-center text-xs text-zinc-650 space-y-4 font-mono uppercase">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-7xl mx-auto border-b border-white/5 pb-8">
          <div className="flex items-center gap-2 text-zinc-200">
            <Dumbbell className={`h-4.5 w-4.5 ${activeThemeClass.text}`} />
            <span className="font-extrabold tracking-wider">{customization.gymName} HQ</span>
          </div>
          
          {/* Instagram Follow Us in Footer */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-wider ${activeThemeClass.text} bg-zinc-900/50 hover:bg-zinc-900 border ${activeThemeClass.border} px-5 py-2.5 rounded-xl transition-all`}
          >
            <Instagram className="h-4 w-4" />
            <span>Follow us on Instagram</span>
          </a>
        </div>

        <p className="text-zinc-500 font-sans tracking-wide max-w-lg mx-auto normal-case pt-2">
          © {new Date().getFullYear()} {customization.gymName}. Designed using sports training science and hyper-recovery contrasts. Under absolute local data privacy compliance codes.
        </p>
        <div className="flex justify-center gap-4 text-[10px] tracking-widest text-zinc-600 font-mono pt-1">
          <span>SECURE ACCESS CONTROLS</span>
          <span>•</span>
          <span>SITEMAP.INDEX</span>
          <span>•</span>
          <span>DIGITAL TELEMETRY COMPLIANT</span>
        </div>
      </footer>

      {/* FLOAT SLIDE-OUT SMS, EMAIL & WHATSAPP TOAST NOTIFICATION WIDGET! */}
      {showToast && lastNotification && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-4 flex gap-3 mr-4 animate-slide-in">
          
          {/* Left Avatar Icon based on dispatch channel */}
          <div className="shrink-0">
            {lastNotification.type === 'whatsapp' && (
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <MessageSquare className="h-5 w-5" />
              </div>
            )}
            {lastNotification.type === 'sms' && (
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <BellRing className="h-5 w-5" />
              </div>
            )}
            {lastNotification.type === 'email' && (
              <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Mail className="h-5 w-5" />
              </div>
            )}
          </div>

          {/* Alert messages details */}
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-black text-zinc-400 tracking-wider">
                {lastNotification.type === 'whatsapp' ? '🟢 WHATSAPP LIVE DISPATCH' : lastNotification.type === 'sms' ? '📲 SMS PROTOCOL SENT' : '✉️ AUTOMATED EMAIL INVOICED'}
              </span>
              <button 
                onClick={() => setShowToast(false)}
                className="text-zinc-600 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            
            <p className="text-[11px] text-zinc-500 font-mono">
              Sent To: <span className="text-zinc-300 font-bold">{lastNotification.recipient}</span>
            </p>
            
            <p className="text-zinc-200 text-xs leading-relaxed font-sans pt-1">
              {lastNotification.message}
            </p>
          </div>

        </div>
      )}

      {/* FLOATING WORKOUT PLANNER CHATBOT */}
      <WorkoutChatbot 
        customization={customization} 
        activeMember={members.find(m => m.id === 'member-3') || members[0]}
        activeView={activeView}
      />

    </div>
  );
}
