import React from 'react';
import { Dumbbell, Users, Settings, UserCheck, PhoneCall, Key, Menu, X, Instagram } from 'lucide-react';
import { GymCustomization } from '../types';
import { getThemeClasses } from '../App';

interface HeaderProps {
  customization: GymCustomization;
  activeView: 'public' | 'member' | 'admin';
  setActiveView: (view: 'public' | 'member' | 'admin') => void;
  selectedRoleCount: {
    leads: number;
    members: number;
    classes: number;
  };
  onWhatsAppClick: () => void;
  onFreeTrialClick: () => void;
}

export default function Header({
  customization,
  activeView,
  setActiveView,
  selectedRoleCount,
  onWhatsAppClick,
  onFreeTrialClick
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const theme = getThemeClasses(customization.primaryColor);

  return (
    <header className="sticky top-0 z-50 w-full bg-black/95 border-b border-white/10 backdrop-blur-md">
      {/* Simulation Banner - Explains multi-persona access */}
      <div className="bg-[#0A0A0A] border-b border-white/5 text-xs text-zinc-300 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 font-medium">
            <span className={`flex h-2 w-2 rounded-full ${theme.bg} animate-pulse`}></span>
            <span className="text-black font-black uppercase tracking-widest text-[9px] bg-[#CCFF00] px-2 py-0.5 rounded italic">
              Interactive Mode Switcher
            </span>
            <span className="text-zinc-300 font-sans text-[11px] tracking-wide">Select spaces to test user flows, automated SMS channels, and dashboard customizers:</span>
          </div>
          <div className="flex items-center bg-black rounded-lg p-0.5 border border-white/10">
            <button
              onClick={() => { setActiveView('public'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1 px-3 py-1 rounded-md transition-all font-black text-[10px] uppercase tracking-wider ${
                activeView === 'public'
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Dumbbell className="h-3 w-3" />
              Public Website
            </button>
            <button
              onClick={() => { setActiveView('member'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1 px-3 py-1 rounded-md transition-all font-black text-[10px] uppercase tracking-wider ${
                activeView === 'member'
                  ? 'bg-white/10 text-[#CCFF00] shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <UserCheck className="h-3 w-3" />
              Member Space
              <span className="bg-[#CCFF00]/15 text-[#CCFF00] text-[8px] px-1.5 py-0.2 rounded font-mono font-bold border border-[#CCFF00]/20 ml-1">Cavill</span>
            </button>
            <button
              onClick={() => { setActiveView('admin'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1 px-3 py-1 rounded-md transition-all font-black text-[10px] uppercase tracking-wider ${
                activeView === 'admin'
                  ? 'bg-white/10 text-emerald-400 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Settings className="h-3 w-3" />
              Admin Portal
              <span className="bg-emerald-950/40 text-emerald-400 text-[8px] px-1.5 py-0.2 rounded font-mono font-bold border border-emerald-900/30 ml-1">Console</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Gym Title Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded border-2 border-white/10 flex items-center justify-center text-[#CCFF00] shadow-lg italic overflow-hidden skew-x-[-12deg]">
              <Dumbbell className="h-5 w-5 text-[#CCFF00] skew-x-[12deg]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black tracking-tight text-lg sm:text-xl text-white italic leading-none">
                {customization.gymName}
              </span>
              <span className="text-[9px] text-[#CCFF00] tracking-widest font-mono font-bold uppercase mt-1">
                {activeView === 'admin' ? '🛡️ SYSTEM POWER ENGINE' : activeView === 'member' ? '👥 ELITE PERFORMER CONSOLE' : '🔥 NO-LIMIT ATHLETICS'}
              </span>
            </div>
          </div>

          {/* Navigation Links for Public View */}
          {activeView === 'public' && (
            <nav className="hidden md:flex space-x-5 text-xs font-black uppercase tracking-wider text-zinc-400">
              <a href="#about" className={`hover:${theme.text} hover:text-white transition-colors`}>About</a>
              <a href="#classes" className={`hover:${theme.text} hover:text-white transition-colors`}>Classes</a>
              <a href="#schedule" className={`hover:${theme.text} hover:text-white transition-colors`}>Timetable</a>
              <a href="#memberships" className={`hover:${theme.text} hover:text-white transition-colors`}>Memberships</a>
              <a href="#trainers" className={`hover:${theme.text} hover:text-white transition-colors`}>Coaches</a>
              <a href="#transformations" className={`hover:${theme.text} hover:text-white transition-colors`}>Stories</a>
              <a href="#blog" className={`hover:${theme.text} hover:text-white transition-colors`}>Blogs</a>
            </nav>
          )}

          {activeView === 'member' && (
            <div className="hidden md:flex space-x-4 text-xs bg-[#0A0A0A] px-3.5 py-2 rounded border border-white/10 text-zinc-300">
              <span>ACTIVE PROFESSIONAL: <strong className="text-[#CCFF00] font-black tracking-wide">HENRY CAVILL</strong></span>
              <span className="text-white/20">|</span>
              <span>COMPLIANCE: <span className="text-emerald-400 font-extrabold font-mono uppercase">● VIP MEMBERSHIP</span></span>
              <span className="text-white/20">|</span>
              <span>FP XP SCORE: <span className="text-[#CCFF00] font-mono font-bold">1,150 POINTS</span></span>
            </div>
          )}

          {activeView === 'admin' && (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-[10px] font-mono bg-zinc-950 border border-white/10 px-2.5 py-1.2 rounded text-zinc-400">
                LEADS_POOL: <strong className="text-[#CCFF00] font-black">{selectedRoleCount.leads}</strong>
              </span>
              <span className="text-[10px] font-mono bg-zinc-950 border border-white/10 px-2.5 py-1.2 rounded text-zinc-400">
                ACTIVE_MEMBERS: <strong className="text-emerald-400 font-black">{selectedRoleCount.members}</strong>
              </span>
              <span className="text-[10px] font-mono bg-zinc-950 border border-white/10 px-2.5 py-1.2 rounded text-zinc-400">
                TOTAL_CLASSES: <strong className="text-white font-black">{selectedRoleCount.classes}</strong>
              </span>
            </div>
          )}

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {customization.enableWhatsApp && (
              <button
                onClick={onWhatsAppClick}
                className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-zinc-300 bg-zinc-950 hover:bg-black px-3.5 py-2 rounded border border-white/10 transition"
              >
                <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                WhatsApp Live
              </button>
            )}
            
            {/* Instagram CTA Follow Us Action */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-widest text-[#CCFF00] bg-zinc-950 hover:bg-zinc-900 px-3.5 py-2.5 rounded border border-[#CCFF00]/25 hover:border-[#CCFF00]/60 transition italic"
            >
              <Instagram className="h-4 w-4" />
              Follow Us
            </a>

            <button
              onClick={onFreeTrialClick}
              className={`skew-btn ${theme.bg} ${theme.bgHover || 'hover:opacity-90'} text-black font-black text-xs px-5 py-2.5 rounded shadow-lg shadow-[#CCFF00]/10 cursor-pointer uppercase italic`}
            >
              <span className="skew-btn-content">Book Free Trial</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 px-2.5 rounded border border-white/10 bg-black text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black border-b border-light/10 px-4 pt-3 pb-6 space-y-4">
          {activeView === 'public' && (
            <div className="flex flex-col space-y-2 text-xs font-black uppercase tracking-wider">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-zinc-300 hover:text-white py-1"
              >
                About Us
              </a>
              <a
                href="#classes"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-zinc-300 hover:text-white py-1"
              >
                Classes
              </a>
              <a
                href="#schedule"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-zinc-300 hover:text-white py-1"
              >
                Timetable
              </a>
              <a
                href="#memberships"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-zinc-300 hover:text-white py-1"
              >
                Memberships
              </a>
              <a
                href="#trainers"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-zinc-300 hover:text-white py-1"
              >
                Coaches
              </a>
              <a
                href="#transformations"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-zinc-300 hover:text-white py-1"
              >
                Success stories
              </a>
              <a
                href="#blog"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-zinc-300 hover:text-white py-1"
              >
                Blogs
              </a>
            </div>
          )}

          {activeView === 'member' && (
            <div className="p-4 bg-[#0A0A0A] rounded border border-white/10 text-xs space-y-1">
              <p className="text-zinc-500 font-mono tracking-widest uppercase text-[9px]">Logged in performer:</p>
              <p className="text-white font-black text-sm tracking-wide">Henry Cavill</p>
              <p className="text-[#CCFF00] font-mono text-[10px] font-bold">● ACTIVE VIP CLUB TIER</p>
            </div>
          )}

          {activeView === 'admin' && (
            <div className="p-4 bg-[#0A0A0A] rounded text-xs space-y-1 border border-emerald-900/30">
              <p className="text-zinc-500 font-mono tracking-widest uppercase text-[9px]">System console overview:</p>
              <p className="text-emerald-400 font-black text-sm">🛡️ System Administration Console</p>
            </div>
          )}

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => { onFreeTrialClick(); setMobileMenuOpen(false); }}
              className={`w-full ${theme.bg} text-black font-black text-xs py-3 rounded text-center uppercase skew-btn cursor-pointer`}
            >
              <span className="skew-btn-content">Book Free Trial Session</span>
            </button>

            {/* Mobile Instagram Button */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-[#18181b] text-[#CCFF00] font-black text-xs py-3 rounded text-center uppercase tracking-wider border border-[#CCFF00]/20 flex items-center justify-center gap-2"
            >
              <Instagram className="h-4 w-4" />
              Follow Us on Instagram
            </a>

            {customization.enableWhatsApp && (
              <button
                onClick={() => { onWhatsAppClick(); setMobileMenuOpen(false); }}
                className="w-full bg-zinc-950 hover:bg-black text-white font-bold text-xs py-2.5 rounded border border-white/10 text-center transition uppercase font-mono tracking-wide"
              >
                WhatsApp Chat
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
