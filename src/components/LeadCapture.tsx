import React, { useState } from 'react';
import { Mail, Phone, Calendar, Clock, Goal, Send, CheckCircle2, MessageSquare, BellRing } from 'lucide-react';
import { MembershipPlan, FitnessClass, LeadType } from '../types';

interface LeadCaptureProps {
  plans: MembershipPlan[];
  classes: FitnessClass[];
  onSubmitLead: (leadData: {
    name: string;
    email: string;
    phone: string;
    type: LeadType;
    planId?: string;
    className?: string;
    date: string;
    timeSlot: string;
    notes: string;
  }) => void;
  lastNotification: { type: string; recipient: string; message: string } | null;
}

export default function LeadCapture({ plans, classes, onSubmitLead, lastNotification }: LeadCaptureProps) {
  const [formType, setFormType] = useState<LeadType>('trial');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-06-13');
  const [timeSlot, setTimeSlot] = useState('06:00 AM');
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);

  // Filter classes matching standard time slots
  const uniqueClassNames = Array.from(new Set(classes.map(c => c.name)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    onSubmitLead({
      name,
      email,
      phone,
      type: formType,
      planId: formType === 'membership_inquiry' ? selectedPlan : undefined,
      className: formType === 'trial' ? selectedClass : undefined,
      date: bookingDate,
      timeSlot,
      notes: notes || `Interested in starting as a ${formType}`
    });

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      // Reset form fields
      setName('');
      setEmail('');
      setPhone('');
      setNotes('');
    }, 4500);
  };

  return (
    <section id="trial" className="py-24 bg-zinc-900 border-t border-b border-zinc-800 relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Informational Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Immediate Access Pass
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase">
              CLAIM YOUR COMPLIMENTARY TRIAL PASS
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Step onto the training floor. Meet our world-class coaches, test our specialized lifting racks, examine our premium recovery features, and engage in high-intensity coach-guided group classes—absolutely free of charge.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-amber-500 font-bold shrink-0">
                  1
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Select Your Focus Session</h4>
                  <p className="text-zinc-500 text-xs">Choose CrossFit, Powerlifting coaching, or deep Vinyasa Yoga mobility.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-amber-500 font-bold shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Secure Your Timeslot</h4>
                  <p className="text-zinc-500 text-xs">Fill out the fast verification secure checkout form.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-emerald-500 font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="text-emerald-400 font-bold text-sm">Instant SMS & WhatsApp Validation</h4>
                  <p className="text-zinc-500 text-xs">Receive a digital smartphone entry QR pass and confirmation instantly.</p>
                </div>
              </div>
            </div>

            {/* Realtime API notification log window! */}
            {lastNotification && (
              <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 shadow-2xl mt-8 animate-bounce">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">
                      INTEGRATED CRM SMS SENDER
                    </span>
                  </div>
                  <span className="text-[9px] bg-zinc-900 text-emerald-400 border border-zinc-800 px-1.5 rounded uppercase font-mono">
                    {lastNotification.type} STATUS: SENT
                  </span>
                </div>
                <div className="space-y-1 font-mono text-xs">
                  <p className="text-zinc-500 text-[10px]">
                    To: <span className="text-zinc-300 font-bold">{lastNotification.recipient}</span>
                  </p>
                  <p className="text-white text-[11px] leading-relaxed bg-zinc-900/60 p-2 rounded border border-zinc-900">
                    "{lastNotification.message}"
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
              
              {/* Heading selector tabs */}
              <div className="grid grid-cols-3 gap-2 p-1 bg-zinc-90 w-full mb-6 rounded-xl border border-zinc-850">
                <button
                  type="button"
                  onClick={() => setFormType('trial')}
                  className={`py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-lg transition ${
                    formType === 'trial'
                      ? 'bg-amber-500 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Free Pass
                </button>
                <button
                  type="button"
                  onClick={() => setFormType('consultation')}
                  className={`py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-lg transition ${
                    formType === 'consultation'
                      ? 'bg-amber-500 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Private Coach
                </button>
                <button
                  type="button"
                  onClick={() => setFormType('membership_inquiry')}
                  className={`py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-lg transition ${
                    formType === 'membership_inquiry'
                      ? 'bg-amber-500 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Join Inquiry
                </button>
              </div>

              {success ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white uppercase">RESERVATION DISPATCHED!</h3>
                    <p className="text-zinc-400 text-sm mt-1 max-w-md">
                      We have captured your lead details. An automated SMS verification code has been dispatched to your device. Check the simulator panel on the left!
                    </p>
                  </div>
                  <div className="border border-emerald-500/10 bg-emerald-950/20 px-4 py-2 rounded text-zinc-300 font-mono text-[11px]">
                    Auto-Route: Added to Leads Queue with High Priority
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                        Mobile Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                      />
                    </div>

                    {formType === 'trial' && (
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                          Target Session Template
                        </label>
                        <select
                          value={selectedClass}
                          onChange={(e) => setSelectedClass(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                        >
                          <option value="">No preference (Gym floor access)</option>
                          {uniqueClassNames.map((name, i) => (
                            <option key={i} value={name}>{name}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {formType === 'membership_inquiry' && (
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                          Preferred Tier Plan
                        </label>
                        <select
                          value={selectedPlan}
                          onChange={(e) => setSelectedPlan(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                        >
                          <option value="">Select Plan</option>
                          {plans.map((p) => (
                            <option key={p.id} value={p.id}>{p.name} (${p.price}/{p.period === 'annual' ? 'yr' : 'mo'})</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {formType === 'consultation' && (
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                          Primary Fitness Goal
                        </label>
                        <select
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                        >
                          <option value="Fat loss and physical conditioning rebuild">Fat Loss & Conditioning Rebuild</option>
                          <option value="Maximum powerlifting, strength development, squats">Maximum Strength & Powerlifting</option>
                          <option value="Joint mobility, flexibility, yoga coordination">Joint Health & Vinyasa Yoga</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                        Booking Appointment Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                        <input
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                        Appointment Timeslot
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                        <select
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                        >
                          <option value="06:00 AM">06:00 AM (Early Lifters)</option>
                          <option value="09:00 AM">09:00 AM (Mid-Morning)</option>
                          <option value="12:00 PM">12:00 PM (Lunch session)</option>
                          <option value="04:00 PM">04:00 PM (Early Evening)</option>
                          <option value="06:30 PM">06:30 PM (Peak Shred)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 font-mono">
                      Special requests or historical bodily injuries
                    </label>
                    <textarea
                      value={formType === 'consultation' ? undefined : notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Back injury history, first time in CrossFit box, pre-existing posture guidelines..."
                      rows={3}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-amber-500 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-zinc-950 font-black text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition duration-200 mt-2 shadow-lg shadow-amber-500/10 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    CONFIRM FREE RESERVATION
                  </button>
                  
                  <p className="text-center text-[10px] text-zinc-600">
                    By submitting, you agree to receive automated fitness calendar reminders via email and text message. Check out your browser dashboard notifications feed!
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
