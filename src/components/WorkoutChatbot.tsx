import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Dumbbell, 
  Sparkles, 
  Instagram, 
  ChevronDown, 
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { GymCustomization, Member } from '../types';
import { getThemeClasses } from '../App';

interface WorkoutChatbotProps {
  customization: GymCustomization;
  activeMember?: Member;
  activeView: 'public' | 'member' | 'admin';
}

interface Message {
  role: 'user' | 'model';
  content: string;
  sources?: { title: string; url: string }[];
}

export default function WorkoutChatbot({ customization, activeMember, activeView }: WorkoutChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: "🔥 **WELCOME TO APEX PHYSICAL INTELLIGENCE**\n\nI am your elite AI Personal Coach, trained in sports science, physical optimization, and high-performance recovery. \n\nTell me your **fitness goals, routine, or injury limits**, and I will immediate customize a scientific workout routine or active contrast contrast-therapy schedule for you!"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const theme = getThemeClasses(customization.primaryColor);

  const [suggestionChips, setSuggestionChips] = useState<string[]>([
    "Plan a 4-Day Power Split",
    "High-Performance Legs & Core",
    "Elite MetCon Conditioning Plan",
    "Infrared Contrast Plunge Schedule"
  ]);

  // Handle proactive automation and personalized onboarding upon member detection
  useEffect(() => {
    if (activeMember && activeView === 'member') {
      const latestProgress = activeMember.progress?.[activeMember.progress.length - 1];
      const weightDesc = latestProgress ? `${latestProgress.weight}kg` : '102kg';
      const fatDesc = latestProgress ? ` (Body Fat: ${latestProgress.bodyFat}%, Muscle: ${latestProgress.muscleMass}%)` : '';
      
      setMessages([
        {
          role: 'model',
          content: `⚡ **APEX PHYSICAL AUDIT MODE: AUTOPILOT ENABLED**\n\nWelcome back, Elite Athlete **${activeMember.name}**! I have synchronized your biometric stats directly into my sports-science processor.\n\n* **Synchronized Weight:** ${weightDesc}${fatDesc}\n* **Active Status:** ${activeMember.status}\n* **Attendance History:** ${activeMember.attendanceCount} high-intensity sessions\n\nMy core intelligence is connected to **Google Search live training databases**. Click below to automatically generate your biomechanically-optimized training schedule or type your goals.`
        }
      ]);
      
      setSuggestionChips([
        `🤖 Auto-Optimize My Training Program`,
        `🔬 Search research on lifting at ${weightDesc}`,
        "❄️ Cryo Contrast Recovery Ratios",
        "🥗 Meal Prep Nutrition Macros Guide"
      ]);
    } else {
      setMessages([
        {
          role: 'model',
          content: "🔥 **WELCOME TO APEX PHYSICAL INTELLIGENCE**\n\nI am your elite AI Personal Coach, trained in sports science, physical optimization, and high-performance recovery. \n\nTell me your **fitness goals, routine, or injury limits**, and I will immediate customize a scientific workout routine or active contrast contrast-therapy schedule for you!"
        }
      ]);
      setSuggestionChips([
        "Plan a 4-Day Power Split",
        "High-Performance Legs & Core",
        "Elite MetCon Conditioning Plan",
        "Infrared Contrast Plunge Schedule"
      ]);
    }
  }, [activeMember, activeView]);

  // Scroll to bottom on message updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    
    // Automatically translate customized buttons into highly descriptive search-grounded queries
    let promptContent = textToSend;
    if (textToSend.startsWith("🤖 Auto-Optimize My Training Program") && activeMember) {
      const latestProgress = activeMember.progress?.[activeMember.progress.length - 1];
      const statsStr = latestProgress ? `${latestProgress.weight}kg, Body Fat ${latestProgress.bodyFat}%, Muscle ${latestProgress.muscleMass}%` : '102kg';
      promptContent = `As an elite APEX VIP athlete (${activeMember.name}, stats: ${statsStr}). Look up the absolute latest sports biomechanics papers on power-hypertrophy splits to design and automate a premium scientific training routine for today. Include targeted recovery protocols.`;
    } else if (textToSend.startsWith("🔬 Search research on lifting") && activeMember) {
      const latestProgress = activeMember.progress?.[activeMember.progress.length - 1];
      const statsStr = latestProgress ? `${latestProgress.weight}kg` : '102kg';
      promptContent = `Search Google for elite sports training research on loading scales, metabolic damage, and relative volume parameters for an athlete weighing ${statsStr}. Detail the recommended intensity percentages based on the science.`;
    }

    const userMessage: Message = { role: 'user', content: textToSend };
    const apiPayloadMessages = [
      ...messages.map(m => ({
        role: m.role,
        content: m.content === messages[0].content ? "Initialize APEX Physical Intelligence coach session." : m.content
      })), 
      { role: 'user' as const, content: promptContent }
    ];

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: apiPayloadMessages }),
      });

      if (!response.ok) {
        throw new Error('API server failed to process request');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      if (data.message) {
        setMessages(prev => [...prev, data.message]);
      } else {
        throw new Error('Empty response from coach API');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to reach AI Personal Trainer. Please verify server connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  // Helper function to format bot responses nicely
  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, idx) => {
      // Bold rendering
      let parsedLine = line;
      
      // Match bold markdown **text**
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="text-white font-black">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      
      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const hasContent = parts.length > 0 ? parts : line;

      if (line.startsWith('### ')) {
        return <h3 key={idx} className="text-sm font-black text-white uppercase tracking-wider mt-4 mb-2 border-b border-white/15 pb-1">{parsedLine.replace('### ', '')}</h3>;
      }
      if (line.startsWith('* ') || line.startsWith('- ')) {
        return (
          <li key={idx} className="ml-3 list-disc pl-1 text-[11px] text-zinc-300 leading-relaxed my-1">
            {hasContent}
          </li>
        );
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-2" />;
      }
      return <p key={idx} className="text-[11px] text-zinc-300 leading-relaxed my-1">{hasContent}</p>;
    });
  };

  return (
    <>
      {/* FLOATING SPHERICAL CHAT BUTTON */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setErrorMsg(null);
          }}
          className={`fixed bottom-6 right-6 z-50 p-4.5 bg-black border-2 border-[#CCFF00] text-black rounded-full shadow-2xl backdrop-blur transition-all hover:scale-110 active:scale-95 group flex items-center justify-center`}
          style={{ boxShadow: `0 0 20px rgba(204, 255, 0, 0.45)` }}
          id="floating-coach-chatbot-btn"
        >
          <div className="absolute -top-1.5 -right-1.5 bg-[#CCFF00] text-black font-black text-[8px] px-1.5 py-0.5 rounded uppercase flex items-center gap-0.5 animate-bounce">
            <Sparkles className="h-2 w-2" />
            Coach
          </div>
          <Dumbbell className="h-6 w-6 text-[#CCFF00] transition-transform group-hover:rotate-12" />
        </button>
      )}

      {/* DOCKED EXPANDED CHAT CHASSIS */}
      {isOpen && (
        <div 
          className="fixed bottom-6 right-6 z-50 w-[92%] sm:w-[410px] h-[550px] bg-black border-2 border-white/10 rounded-2xl flex flex-col justify-between overflow-hidden shadow-2xl mr-0 md:mr-4"
          id="ai-coach-chat-window"
        >
          {/* 1. HEADER BRAND BAR */}
          <div className="p-4 bg-zinc-950/95 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black rounded border border-white/25 flex items-center justify-center text-[#CCFF00]">
                <Dumbbell className="h-4 w-4 text-[#CCFF00]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xs tracking-wider text-white uppercase italic">
                  APEX AI COACH
                </span>
                <span className="text-[9px] text-[#CCFF00] font-mono tracking-widest font-extrabold uppercase">
                  ● ACTIVE PHYSICAL AGENT
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-zinc-500 hover:text-white rounded transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 2. CHAT FEED SCRIPTLIST */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950/80 custom-scrollbar">
            {messages.map((message, i) => (
              <div 
                key={i} 
                className={`flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[85%] rounded-xl px-3.5 py-3 text-xs shadow-md border ${
                    message.role === 'user'
                      ? 'bg-zinc-900 border-white/10 text-white rounded-br-none'
                      : 'bg-black border-zinc-800 text-zinc-300 rounded-bl-none'
                  }`}
                >
                  {message.role === 'model' ? (
                    <div className="space-y-1">
                      {renderFormattedText(message.content)}
                      
                      {/* Web search citations list */}
                      {message.sources && message.sources.length > 0 && (
                        <div className="mt-3.5 pt-2 border-t border-white/10 text-[10px] space-y-1 bg-black/45 rounded-lg p-2">
                          <div className="flex items-center gap-1.5 text-[#CCFF00] font-mono text-[9px] uppercase tracking-wider font-extrabold mb-1">
                            <Sparkles className="h-3 w-3 animate-pulse text-[#CCFF00]" />
                            <span>Verified Search Grounding Sources:</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            {message.sources.map((src, sIdx) => (
                              <a
                                key={sIdx}
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#CCFF00] font-medium font-mono hover:underline flex items-center justify-between gap-1 text-[9px] truncate"
                              >
                                <span className="truncate text-zinc-300">{sIdx + 1}. {src.title}</span>
                                <ArrowRight className="h-2.5 w-2.5 text-[#CCFF00] shrink-0" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  )}
                </div>
                <span className="text-[8px] text-zinc-500 mt-1 font-mono uppercase">
                  {message.role === 'user' ? 'Athlete Profile' : 'AI Bio-Coach'}
                </span>
              </div>
            ))}

            {/* Simulated Live Query States */}
            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="bg-black border border-zinc-800 rounded-xl rounded-bl-none px-4 py-3 shadow-md flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono italic">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#CCFF00]" />
                  <span>Synthesizing sports science plans...</span>
                  <div className="flex gap-1 pl-1">
                    <span className="h-1.5 w-1.5 bg-[#CCFF00] rounded-full animate-bounce delay-0" />
                    <span className="h-1.5 w-1.5 bg-[#CCFF00] rounded-full animate-bounce delay-150" />
                    <span className="h-1.5 w-1.5 bg-[#CCFF00] rounded-full animate-bounce delay-300" />
                  </div>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-950/20 text-red-400 border border-red-900/40 p-3 rounded-lg text-[10px] font-mono leading-relaxed">
                <strong>CONNECTION OVERHEAD:</strong> {errorMsg}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* 3. DYNAMIC SUGGESTION PILLS */}
          {!isLoading && (
            <div className="px-4 py-1.5 bg-[#070707] border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
              {suggestionChips.map((chip, n) => (
                <button
                  key={n}
                  onClick={() => handleSendMessage(chip)}
                  className="shrink-0 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-mono font-bold tracking-tight text-zinc-400 hover:text-white px-2.5 py-1 rounded border border-white/5 transition"
                >
                  + {chip}
                </button>
              ))}
            </div>
          )}

          {/* 4. INSTAGRAM CALL TO ACTION WIDGET */}
          <div className="bg-gradient-to-r from-purple-950/30 via-black to-orange-950/30 p-3 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-gradient-to-tr from-yellow-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow">
                <Instagram className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-white tracking-wide leading-none">FOLLOW US</span>
                <span className="text-[8px] text-zinc-400 font-sans leading-none mt-1">Get elite athletic hacks daily</span>
              </div>
            </div>
            
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-rose-600 hover:opacity-95 text-white font-black text-[9px] uppercase tracking-wider px-3 py-1.5 rounded flex items-center gap-1 italic"
            >
              Follow Us
              <ArrowRight className="h-2.5 w-2.5" />
            </a>
          </div>

          {/* 5. INPUT CHASSIS FIELD */}
          <form 
            onSubmit={handleSubmit}
            className="p-3 bg-zinc-950 border-t border-white/10 flex gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask personal trainer..."
              disabled={isLoading}
              className="flex-1 bg-black border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#CCFF00]"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="bg-[#CCFF00] disabled:bg-zinc-800 text-black p-2 rounded transition cursor-pointer flex items-center justify-center shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
