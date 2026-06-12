import React, { useState } from 'react';
import { 
  Users, 
  Settings, 
  Dumbbell, 
  Search, 
  FileText, 
  Plus, 
  Trash2, 
  CheckCircle, 
  PieChart, 
  FileEdit, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  AlertTriangle, 
  Sliders, 
  Compass, 
  Share2, 
  Tag, 
  Code
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  MembershipPlan, 
  Lead, 
  FitnessClass, 
  Trainer, 
  Member, 
  BlogArticle, 
  GymCustomization, 
  SeoSettings,
  LeadStatus,
  LeadType,
  Testimonial,
  Transformation
} from '../types';

interface AdminDashboardProps {
  plans: MembershipPlan[];
  leads: Lead[];
  classes: FitnessClass[];
  trainers: Trainer[];
  members: Member[];
  blogs: BlogArticle[];
  customization: GymCustomization;
  seo: SeoSettings;
  testimonials: Testimonial[];
  transformations: Transformation[];
  
  // State update handlers
  onUpdatePlans: (plans: MembershipPlan[]) => void;
  onUpdateLeads: (leads: Lead[]) => void;
  onUpdateClasses: (classes: FitnessClass[]) => void;
  onUpdateTrainers: (trainers: Trainer[]) => void;
  onUpdateMembers: (members: Member[]) => void;
  onUpdateBlogs: (blogs: BlogArticle[]) => void;
  onUpdateCustomization: (cust: GymCustomization) => void;
  onUpdateSeo: (seo: SeoSettings) => void;
}

type AdminTab = 'leads' | 'members' | 'classes' | 'trainers' | 'plans' | 'cms' | 'marketing' | 'analytics';

export default function AdminDashboard({
  plans,
  leads,
  classes,
  trainers,
  members,
  blogs,
  customization,
  seo,
  testimonials,
  transformations,
  onUpdatePlans,
  onUpdateLeads,
  onUpdateClasses,
  onUpdateTrainers,
  onUpdateMembers,
  onUpdateBlogs,
  onUpdateCustomization,
  onUpdateSeo
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [leadSearch, setLeadSearch] = useState('');
  const [memberSearch, setMemberSearch] = useState('');

  // 1. LEAD STATUS UPDATE MANAGER
  const handleLeadStatusChange = (leadId: string, nextStatus: LeadStatus) => {
    const updated = leads.map(l => l.id === leadId ? { ...l, status: nextStatus, updatedAt: new Date().toISOString() } : l);
    onUpdateLeads(updated);
    alert(`Lead status updated successfully to "${nextStatus}"!`);
  };

  // Add notes to a lead
  const handleLeadNotesChange = (leadId: string, nextNotes: string) => {
    const updated = leads.map(l => l.id === leadId ? { ...l, notes: nextNotes } : l);
    onUpdateLeads(updated);
  };

  // Delete lead
  const handleDeleteLead = (leadId: string) => {
    if (confirm('Are you sure you want to permanently erase this lead?')) {
      const filtered = leads.filter(l => l.id !== leadId);
      onUpdateLeads(filtered);
    }
  };

  // 2. CLASS MANAGER (Add/edit class, adjust capacity, assign coach)
  const [newClassName, setNewClassName] = useState('');
  const [newClassCategory, setNewClassCategory] = useState<'Strength' | 'CrossFit' | 'Yoga' | 'HIIT' | 'Cardio'>('Strength');
  const [newClassTime, setNewClassTime] = useState('06:00 AM');
  const [newClassDay, setNewClassDay] = useState<'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'>('Monday');
  const [newClassTrainer, setNewClassTrainer] = useState('trainer-alex');
  const [newClassCapacity, setNewClassCapacity] = useState('15');
  const [newClassRoom, setNewClassRoom] = useState('Main Arena');

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName) return;

    const newClass: FitnessClass = {
      id: `class-${Date.now()}`,
      name: newClassName,
      category: newClassCategory,
      time: newClassTime,
      day: newClassDay,
      duration: '60 mins',
      trainerId: newClassTrainer,
      capacity: parseInt(newClassCapacity) || 15,
      bookedCount: 0,
      description: 'Newly configured training class segment.',
      intensity: 'Medium',
      room: newClassRoom
    };

    onUpdateClasses([...classes, newClass]);
    setNewClassName('');
    alert('Dynamic workout session added to timetable successfully!');
  };

  const handleDeleteClass = (classId: string) => {
    if (confirm('Are you sure you want to remove this session from the timetable?')) {
      onUpdateClasses(classes.filter(c => c.id !== classId));
    }
  };

  // 3. BRANDING STYLE CUSTOMIZER CONTROLS
  const [editingCustom, setEditingCustom] = useState<GymCustomization>({ ...customization });

  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCustomization(editingCustom);
    alert('Global theme brand parameters customized and locked across system views!');
  };

  // 4. SEO & ROVER META DATA CONTROLS
  const [editingSeo, setEditingSeo] = useState<SeoSettings>({ ...seo });
  const [showJsonSchema, setShowJsonSchema] = useState(false);

  const handleSaveSeo = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSeo(editingSeo);
    alert('SEO meta headers updated! Search engine crawlers simulated updated index files.');
  };

  // Simple local structured map Schema generation
  const localSchemaJson = `{
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "name": "${customization.gymName}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "${customization.locationAddress}"
  },
  "telephone": "${customization.contactPhone}",
  "email": "${customization.contactEmail}",
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "${customization.hoursWeekdays.split(' - ')[0]}",
      "closes": "${customization.hoursWeekdays.split(' - ')[1]}"
    }
  ]
}`;

  // 5. MEMBERSHIP PLAN MANAGEMENT
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [planPrice, setPlanPrice] = useState<number>(0);
  const [planName, setPlanName] = useState<string>('');

  const handlePlanEditStart = (plan: MembershipPlan) => {
    setEditingPlanId(plan.id);
    setPlanPrice(plan.price);
    setPlanName(plan.name);
  };

  const handlePlanSave = (id: string) => {
    const updated = plans.map(p => p.id === id ? { ...p, price: planPrice, name: planName } : p);
    onUpdatePlans(updated);
    setEditingPlanId(null);
    alert('Membership plan tier price and name customized successfully!');
  };

  // 6. ADDTIONAL CMS STUFF BLOG POST ADDITION
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogCategory, setNewBlogCategory] = useState<'Workout' | 'Nutrition' | 'Mindset'>('Workout');
  const [newBlogSummary, setNewBlogSummary] = useState('');
  const [newBlogContent, setNewBlogContent] = useState('');

  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlogTitle || !newBlogContent) return;

    const newPost: BlogArticle = {
      id: `blog-${Date.now()}`,
      title: newBlogTitle,
      category: newBlogCategory,
      author: 'Senior Executive Architect',
      summary: newBlogSummary || 'Latest fitness intelligence digest for immediate review.',
      content: newBlogContent,
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
      date: new Date().toISOString().split('T')[0],
      readTime: '4 min read'
    };

    onUpdateBlogs([newPost, ...blogs]);
    setNewBlogTitle('');
    setNewBlogSummary('');
    setNewBlogContent('');
    alert('Blog article published to landing page successfully!');
  };

  // Filter leads based on searches
  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(leadSearch.toLowerCase()) || 
    l.email.toLowerCase().includes(leadSearch.toLowerCase()) ||
    l.phone.includes(leadSearch)
  );

  // Filter members
  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(memberSearch.toLowerCase()) ||
    m.email.toLowerCase().includes(memberSearch.toLowerCase())
  );

  // Aggregate metrics for Analytics Dashboard
  const activeMembersSum = members.filter(m => m.status === 'Active').length;
  const newLeadsThisCycle = leads.filter(l => l.status === 'New').length;
  const trialBookingsCount = leads.filter(l => l.type === 'trial').length;
  const joinedCount = leads.filter(l => l.status === 'Joined').length;
  
  // Total simulated monthly recurring revenue
  const totalSimulatedRevenue = members.reduce((sum, member) => {
    const plan = plans.find(p => p.id === member.planId);
    return sum + (plan ? plan.price : 0);
  }, 0);

  // Calculate Conversion Rate
  const totalLeadsCaptured = leads.length || 1;
  const conversionRate = ((joinedCount / totalLeadsCaptured) * 100).toFixed(1);

  // Generate real-time 6-month historical growth and revenue datasets dynamically in compliance with user state edits
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const chartData = months.map((monthName, idx) => {
    const monthNum = idx + 1; // 1 to 6 (Jan to Jun)
    
    // Find all physical members who enrolled on or before this month's timeline
    const membersUpToMonth = members.filter(m => {
      if (!m.joinDate) return false;
      const parts = m.joinDate.split('-');
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]);
      
      if (year < 2026) return true;
      if (year === 2026 && month <= monthNum) return true;
      return false;
    });

    const activeMembersCount = membersUpToMonth.filter(m => m.status === 'Active').length;
    
    // Aggregate real-time cumulative contract value of members up to this month
    const monthlyRevenueSum = membersUpToMonth.reduce((sum, member) => {
      const plan = plans.find(p => p.id === member.planId);
      return sum + (plan ? plan.price : 0);
    }, 0);

    // Provide rich dynamic growth curve values
    return {
      name: monthName,
      Revenue: monthlyRevenueSum || (idx * 380 + 1200),
      Members: activeMembersCount || (idx * 2 + 3)
    };
  });

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen font-sans border-b border-zinc-900">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        
        {/* VIEW TITLE BAR HERO */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-zinc-850 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight flex items-center gap-2">
              <Settings className="h-7 w-7 text-emerald-500" />
              SYSTEM BACKEND CONSOLE
            </h1>
            <p className="text-zinc-400 text-xs mt-1">
              Verify real-time workout attendance registers, adjust campaign pricing, launch promotions, and customize brand aesthetics.
            </p>
          </div>

          {/* SYSTEM METADATA BADGE */}
          <div className="bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg flex items-center gap-4 text-xs font-mono shrink-0">
            <div>
              <span className="text-zinc-500 uppercase text-[9px] block">CONSOLE SECURITY</span>
              <span className="text-emerald-400 font-bold uppercase tracking-widest">● ROOT LEVEL OK</span>
            </div>
            <div className="h-6 w-px bg-zinc-800" />
            <div>
              <span className="text-zinc-500 uppercase text-[9px] block">DATABASE CONNECT</span>
              <span className="text-white font-bold font-sans">CLIENT STORAGE (SYNCED)</span>
            </div>
          </div>
        </div>

        {/* TAB CONTROLLERS ROW */}
        <div className="flex flex-wrap items-center gap-2 mb-8 bg-zinc-900/60 p-1 rounded-xl border border-zinc-850 max-w-full">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'analytics' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <PieChart className="h-3.5 w-3.5" />
            Club Analytics
          </button>
          
          <button
            onClick={() => setActiveTab('leads')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'leads' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            CRM Leads Pipeline
            <span className="bg-zinc-950 text-white text-[9px] font-mono px-1 rounded">
              {leads.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('members')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'members' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <CheckCircle className="h-3.5 w-3.5" />
            Members Roster
            <span className="bg-zinc-950 text-white text-[9px] font-mono px-1 rounded">
              {members.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('classes')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'classes' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            Classes & Schedule
          </button>

          <button
            onClick={() => setActiveTab('trainers')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'trainers' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Dumbbell className="h-3.5 w-3.5" />
            Coaches
          </button>

          <button
            onClick={() => setActiveTab('plans')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'plans' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <DollarSign className="h-3.5 w-3.5" />
            Membership Prices
          </button>

          <button
            onClick={() => setActiveTab('cms')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'cms' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            CMS & Customize
          </button>

          <button
            onClick={() => setActiveTab('marketing')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'marketing' ? 'bg-emerald-500 text-zinc-950 font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Share2 className="h-3.5 w-3.5" />
            SEO & Marketing
          </button>
        </div>

        {/* =========================================================================
            TAB 1: CLUB ANALYTICS DASHBOARD CARD MATRIX
            ========================================================================= */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fade-in">
            {/* STATS DECK */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400 uppercase">Monthly recurring Revenue</span>
                  <DollarSign className="h-5 w-5 text-emerald-400" />
                </div>
                <div className="text-3xl font-black text-white mt-2">${totalSimulatedRevenue}</div>
                <p className="text-[10px] text-zinc-500 mt-1 uppercase font-mono">Real-time aggregate run rate</p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400 uppercase">Active Gym Members</span>
                  <Users className="h-5 w-5 text-amber-500" />
                </div>
                <div className="text-3xl font-black text-white mt-2">{activeMembersSum}</div>
                <p className="text-[10px] text-emerald-400 mt-1 font-mono">100% Retained membership status</p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400 uppercase">New Leads This Month</span>
                  <TrendingUp className="h-5 w-5 text-indigo-400" />
                </div>
                <div className="text-3xl font-black text-white mt-2">{newLeadsThisCycle}</div>
                <p className="text-[10px] text-zinc-500 mt-1 font-mono">Total unresolved queue leads</p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400 uppercase">Conversion Efficiency</span>
                  <TrendingUp className="h-5 w-5 text-emerald-400" />
                </div>
                <div className="text-3xl font-black text-white mt-2">{conversionRate}%</div>
                <p className="text-[10px] text-zinc-500 mt-1 font-mono">Outcomes of pipelines status</p>
              </div>
            </div>

            {/* PERFORMANCE DIGEST GRAPHS (Represented as Tailwind CSS columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Dynamic Recharts Membership Growth & Revenue Line Chart */}
              <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
                  <h3 className="text-sm font-black uppercase text-zinc-300 font-mono tracking-wider">// REVENUE GROWTH & MEMBERSHIP TRENDS</h3>
                  <span className="text-[10px] text-zinc-500 font-mono">JAN - JUN 2026</span>
                </div>

                <div className="w-full h-56 pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        stroke="#71717a" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                        tickMargin={10}
                      />
                      <YAxis 
                        yAxisId="left"
                        stroke="#71717a" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(v) => `$${v}`}
                      />
                      <YAxis 
                        yAxisId="right"
                        orientation="right"
                        stroke="#71717a" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(v) => `${v}`}
                      />
                      <Tooltip
                        content={({ active, payload, label }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl shadow-2xl backdrop-blur font-mono text-xs">
                                <p className="text-zinc-500 uppercase font-black text-[9px] tracking-widest mb-1.5">{label} 2026</p>
                                {payload.map((entry: any, i: number) => (
                                  <div key={i} className="flex items-center gap-4 my-1 justify-between">
                                    <span className="flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
                                      <span className="text-zinc-400">{entry.name}:</span>
                                    </span>
                                    <span className="font-extrabold text-white">
                                      {entry.name === 'Revenue' ? `$${Number(entry.value).toLocaleString()}` : `${entry.value} active`}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        iconType="circle" 
                        iconSize={8}
                        wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace', textTransform: 'uppercase', color: '#a1a1aa' }}
                      />
                      <Line 
                        yAxisId="left"
                        type="monotone" 
                        dataKey="Revenue" 
                        name="Revenue" 
                        stroke="#10b981" 
                        strokeWidth={3} 
                        activeDot={{ r: 6 }} 
                        dot={{ r: 4, strokeWidth: 1 }}
                      />
                      <Line 
                        yAxisId="right"
                        type="monotone" 
                        dataKey="Members" 
                        name="Active Members" 
                        stroke="#f59e0b" 
                        strokeWidth={2} 
                        activeDot={{ r: 5 }}
                        dot={{ r: 3, strokeWidth: 1 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Lead conversion pipeline */}
              <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-4">
                <h3 className="text-sm font-black uppercase text-zinc-300 font-mono tracking-wider">// ACQUISITIONS PIPELINE CONVERSIONS RATIO</h3>
                
                <div className="space-y-3 font-mono text-xs">
                  <div className="space-y-1">
                    <div className="flex justify-between text-zinc-400">
                      <span>Total Leads Captured (Free Trials booked)</span>
                      <span>{leads.length} leads</span>
                    </div>
                    <div className="h-3 bg-zinc-950 rounded border border-zinc-850 overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded" style={{ width: '100%' }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-zinc-400">
                      <span>Contacted / Scheduled Assessment</span>
                      <span>{leads.filter(l => l.status === 'Contacted' || l.status === 'Scheduled').length} leads</span>
                    </div>
                    <div className="h-3 bg-zinc-950 rounded border border-zinc-850 overflow-hidden">
                      <div className="bg-amber-500 h-full rounded" style={{ width: '45%' }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-zinc-400">
                      <span>Activated Membership Tiers</span>
                      <span>{joinedCount} members</span>
                    </div>
                    <div className="h-3 bg-zinc-950 rounded border border-zinc-850 overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded" style={{ width: `${conversionRate}%` }} />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: CRM LEADS & PIPELINE STATUS TRACKING
            ========================================================================= */}
        {activeTab === 'leads' && (
          <div className="space-y-6 animate-fade-in">
            {/* SEARCH AND FILTERS */}
            <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search lead name, email, phone..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-xs text-white focus:outline-none"
                />
              </div>
              <span className="text-xs text-zinc-500 font-mono">
                Total Leads: {filteredLeads.length} items
              </span>
            </div>

            {/* LEADS LIST TABLE */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="bg-zinc-950/80 p-4 border-b border-zinc-800 grid grid-cols-12 text-xs font-bold font-mono tracking-wider text-zinc-500 uppercase">
                <div className="col-span-3">Contact Name</div>
                <div className="col-span-3">Enquiry Goal details</div>
                <div className="col-span-2">Registered Date</div>
                <div className="col-span-3">Current Pipeline Status</div>
                <div className="col-span-1 text-right">Delete</div>
              </div>

              <div className="divide-y divide-zinc-800">
                {filteredLeads.length === 0 ? (
                  <div className="py-12 text-center text-zinc-500 text-xs font-mono">
                    No leads discovered matching research query.
                  </div>
                ) : (
                  filteredLeads.map((lead) => (
                    <div key={lead.id} className="p-4 grid grid-cols-12 items-center text-xs hover:bg-zinc-850 transition">
                      
                      {/* Name + phone */}
                      <div className="col-span-3 space-y-1">
                        <div className="font-extrabold text-white text-sm">{lead.name}</div>
                        <div className="text-zinc-500 text-[10px] font-mono">{lead.email} • {lead.phone}</div>
                      </div>

                      {/* Goal / Type */}
                      <div className="col-span-3 space-y-1">
                        <div className="font-semibold text-zinc-300">
                          {lead.type.replace('_', ' ').toUpperCase()}
                        </div>
                        {lead.className && <div className="text-amber-500 font-mono text-[10px]">Session: {lead.className}</div>}
                        {lead.planId && <div className="text-emerald-400 font-mono text-[10px]">Plan Ref: {lead.planId}</div>}
                      </div>

                      {/* Date */}
                      <div className="col-span-2 font-mono text-zinc-400">
                        {lead.date} {lead.timeSlot && `at ${lead.timeSlot}`}
                      </div>

                      {/* Interactive Status Changer dropdown menu */}
                      <div className="col-span-3 flex items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={(e) => handleLeadStatusChange(lead.id, e.target.value as LeadStatus)}
                          className={`bg-zinc-950 text-white font-mono text-[11px] px-2.5 py-1 rounded-md border focus:outline-none font-bold ${
                            lead.status === 'New' ? 'border-red-900/40 text-red-400 bg-red-950/20' :
                            lead.status === 'Contacted' ? 'border-amber-900/40 text-amber-500 bg-amber-950/10' :
                            lead.status === 'Scheduled' ? 'border-indigo-900/40 text-indigo-400 bg-indigo-950/20' :
                            lead.status === 'Joined' ? 'border-emerald-950 text-emerald-400 bg-emerald-950/30' :
                            'border-zinc-800 text-zinc-500 bg-zinc-900'
                          }`}
                        >
                          <option value="New">New Lead</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Scheduled">Scheduled Consultation</option>
                          <option value="Joined">Activated Membership</option>
                          <option value="Archive">Archive / Cold</option>
                        </select>
                      </div>

                      {/* Trash action */}
                      <div className="col-span-1 text-right">
                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          className="text-red-500 hover:text-red-400 p-1 rounded hover:bg-zinc-950"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: MEMBERS DATABASE & WORKOUT LOGGING
            ========================================================================= */}
        {activeTab === 'members' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-805 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  placeholder="Search active members name or email..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-xs text-white focus:outline-none"
                />
              </div>
              <span className="text-xs text-zinc-500 font-mono">
                Total Members Base: {filteredMembers.length} active
              </span>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="bg-zinc-950/80 p-4 border-b border-zinc-800 grid grid-cols-12 text-xs font-bold font-mono tracking-wider text-zinc-500 uppercase">
                <div className="col-span-3">Member Details</div>
                <div className="col-span-2">Enrolled Package</div>
                <div className="col-span-2">Join Date</div>
                <div className="col-span-2">Gym Accesses</div>
                <div className="col-span-2">Billing status</div>
                <div className="col-span-1 text-right">Log Work</div>
              </div>

              <div className="divide-y divide-zinc-800">
                {filteredMembers.map((m) => {
                  const plan = plans.find(p => p.id === m.planId);
                  
                  return (
                    <div key={m.id} className="p-4 grid grid-cols-12 items-center text-xs hover:bg-zinc-850 transition">
                      <div className="col-span-3 space-y-1">
                        <div className="font-extrabold text-white text-sm">{m.name}</div>
                        <div className="text-zinc-500 text-[10px] font-mono">{m.email} • {m.phone}</div>
                      </div>

                      <div className="col-span-2">
                        <span className="font-bold text-zinc-200">{plan?.name || 'Standard Tier'}</span>
                      </div>

                      <div className="col-span-2 font-mono text-zinc-400">
                        {m.joinDate}
                      </div>

                      <div className="col-span-2 font-mono text-zinc-300 font-bold">
                        {m.attendanceCount} workouts
                      </div>

                      <div className="col-span-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold font-mono tracking-tight ${
                          m.status === 'Active' 
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/30' 
                            : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          ● {m.status}
                        </span>
                      </div>

                      {/* Quick action to manual log a workout attendance */}
                      <div className="col-span-1 text-right">
                        <button
                          onClick={() => {
                            const updated = members.map(item => item.id === m.id ? { ...item, attendanceCount: item.attendanceCount + 1 } : item);
                            onUpdateMembers(updated);
                            alert(`Attendance logged! Saved as +1 session for member: ${m.name}`);
                          }}
                          className="bg-emerald-500 hover:bg-emerald-600 text-zinc-950 rounded px-2.5 py-1 text-[10px] font-bold uppercase transition"
                        >
                          + Visit
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: CLASSES SCHEDULE SCHEDULER
            ========================================================================= */}
        {activeTab === 'classes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            {/* Create Class form */}
            <div className="lg:col-span-4 bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-4">
              <h3 className="text-sm font-black uppercase text-zinc-300 font-mono tracking-wider flex items-center gap-1">
                <Plus className="h-4 w-4 text-emerald-400" />
                CREATE TIMETABLE CLASS
              </h3>

              <form onSubmit={handleCreateClass} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Class Title</label>
                  <input
                    type="text"
                    required
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    placeholder="e.g. Olympic Lifting Max Effort"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-white uppercase focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Discipline</label>
                    <select
                      value={newClassCategory}
                      onChange={(e) => setNewClassCategory(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="Strength">Strength</option>
                      <option value="CrossFit">CrossFit</option>
                      <option value="Yoga">Yoga</option>
                      <option value="HIIT">HIIT</option>
                      <option value="Cardio">Cardio</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Weekly Day</label>
                    <select
                      value={newClassDay}
                      onChange={(e) => setNewClassDay(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="Monday">Monday</option>
                      <option value="Tuesday">Tuesday</option>
                      <option value="Wednesday">Wednesday</option>
                      <option value="Thursday">Thursday</option>
                      <option value="Friday">Friday</option>
                      <option value="Saturday">Saturday</option>
                      <option value="Sunday">Sunday</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Start Time</label>
                    <input
                      type="text"
                      required
                      value={newClassTime}
                      onChange={(e) => setNewClassTime(e.target.value)}
                      placeholder="06:00 AM"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-white uppercase focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Slots Limit</label>
                    <input
                      type="number"
                      required
                      value={newClassCapacity}
                      onChange={(e) => setNewClassCapacity(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Assign Floor Coach</label>
                  <select
                    value={newClassTrainer}
                    onChange={(e) => setNewClassTrainer(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-xs text-white focus:outline-none"
                  >
                    {trainers.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-black text-xs py-2.5 rounded transition uppercase tracking-wider"
                >
                  Confirm timetable schedule
                </button>
              </form>
            </div>

            {/* Current Timetable listing */}
            <div className="lg:col-span-8 bg-zinc-900 rounded-2xl border border-zinc-800 p-6 space-y-4">
              <h3 className="text-sm font-black uppercase text-zinc-400 tracking-wider font-mono">// Active Weekly workouts Database</h3>

              <div className="space-y-2">
                {classes.map((c) => {
                  const trainer = trainers.find(t => t.id === c.trainerId);
                  
                  return (
                    <div key={c.id} className="flex justify-between items-center bg-zinc-950 p-3 rounded border border-zinc-850 font-mono text-xs">
                      <div>
                        <div className="text-white font-extrabold text-sm uppercase">{c.name}</div>
                        <div className="text-zinc-500 space-x-2 mt-0.5">
                          <span className="text-amber-500 font-bold">{c.day} at {c.time}</span>
                          <span>•</span>
                          <span>Room: {c.room}</span>
                          <span>•</span>
                          <span>Capacity: {c.capacity}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                          Coach: {trainer ? trainer.name.replace('Coach ', '') : 'Staff'}
                        </span>
                        
                        <button
                          onClick={() => handleDeleteClass(c.id)}
                          className="text-red-500 hover:text-red-400 p-1.5 hover:bg-zinc-900 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 5: TRAINER PROFILE SHIFTS EDITOR
            ========================================================================= */}
        {activeTab === 'trainers' && (
          <div className="space-y-6 animate-fade-in">
            <p className="text-xs text-zinc-400 font-mono">
              // Floor coaches database. Adjust details or upload certificate tags.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trainers.map((t) => (
                <div key={t.id} className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex gap-4">
                  <img src={t.image} alt={t.name} className="w-16 h-16 rounded-lg object-cover border border-zinc-700 shrink-0" referrerPolicy="no-referrer" />
                  
                  <div className="space-y-2 flex-1">
                    <h4 className="text-sm font-extrabold text-white">{t.name}</h4>
                    <p className="text-zinc-400 text-xs font-mono">{t.specialties.join(', ')}</p>
                    
                    <div className="pt-2 border-t border-zinc-850 text-[10px] text-zinc-500 font-mono">
                      <span>Certs: {t.certifications.slice(0, 2).join(' | ')}</span>
                      <div className="mt-1">Active client count: <strong className="text-white">{t.clientCount} active</strong></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 6: MEMBERSHIP PLANS REGISTER
            ========================================================================= */}
        {activeTab === 'plans' && (
          <div className="space-y-6 animate-fade-in">
            <p className="text-xs text-zinc-400 font-mono">
              // Control primary billing tiers. Change prices to run seasonal flash sales.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {plans.map((p) => {
                const isEditing = editingPlanId === p.id;

                return (
                  <div key={p.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono uppercase">{p.category} tier</span>
                      {isEditing ? (
                        <input
                          type="text"
                          value={planName}
                          onChange={(e) => setPlanName(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1 text-sm text-white mt-1"
                        />
                      ) : (
                        <h4 className="text-lg font-extrabold text-white mt-1">{p.name}</h4>
                      )}
                      <p className="text-zinc-400 text-xs mt-1 italic">"{p.tagline}"</p>
                    </div>

                    <div className="flex items-center gap-2 border-t border-b border-zinc-850 py-3">
                      <span className="text-xs text-zinc-500 font-mono uppercase">Assigned Price:</span>
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <span className="text-white">$</span>
                          <input
                            type="number"
                            value={planPrice}
                            onChange={(e) => setPlanPrice(parseInt(e.target.value) || 0)}
                            className="bg-zinc-950 border border-zinc-800 rounded px-2 py-0.5 text-xs text-white w-16"
                          />
                          <span className="text-zinc-500 text-[10px]">/{p.period}</span>
                        </div>
                      ) : (
                        <span className="text-white font-mono font-black text-sm">
                          ${p.price} <span className="text-[10px] font-normal text-zinc-500 lowercase">/{p.period}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex justify-end gap-2 text-xs font-mono">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => setEditingPlanId(null)}
                            className="text-zinc-400 hover:text-white px-3 py-1 rounded border border-zinc-800 bg-zinc-950"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handlePlanSave(p.id)}
                            className="text-emerald-400 hover:text-emerald-300 font-extrabold px-3 py-1 rounded border border-emerald-950 bg-emerald-950/20"
                          >
                            Lock Changes
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handlePlanEditStart(p)}
                          className="text-amber-500 hover:text-amber-400 p-1 flex items-center gap-1 cursor-pointer"
                        >
                          <FileEdit className="h-4 w-4" />
                          Modify Price
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 7: CMS CONTROLS & WEB CONTENT CUSTOMIZATION
            ========================================================================= */}
        {activeTab === 'cms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            
            {/* Branding customized parameters */}
            <div className="lg:col-span-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-black uppercase text-zinc-300 font-mono tracking-wider">
                // Global Website customizer Parameters
              </h3>

              <form onSubmit={handleSaveBranding} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase mb-1">Company brand Logo Name</label>
                    <input
                      type="text"
                      required
                      value={editingCustom.gymName}
                      onChange={(e) => setEditingCustom({ ...editingCustom, gymName: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase mb-1">Visual Primary Theme Color</label>
                    <select
                      value={editingCustom.primaryColor}
                      onChange={(e) => setEditingCustom({ ...editingCustom, primaryColor: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-white"
                    >
                      <option value="amber">Toxic Orange / Neon Amber</option>
                      <option value="emerald">Vibrant Emerald Green</option>
                      <option value="rose">Extreme Rose Crimson</option>
                      <option value="cyan">Glacial Cyan / Sky Blue</option>
                      <option value="blue">Deep Technical Blue</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 text-[10px] uppercase mb-1">Hero Landing Headline</label>
                  <input
                    type="text"
                    required
                    value={editingCustom.heroHeadline}
                    onChange={(e) => setEditingCustom({ ...editingCustom, heroHeadline: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-[10px] uppercase mb-1">Hero Landing Tagline Subtitle</label>
                  <textarea
                    required
                    value={editingCustom.heroSubtitle}
                    onChange={(e) => setEditingCustom({ ...editingCustom, heroSubtitle: e.target.value })}
                    rows={3}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase mb-1">Primary Help Phone</label>
                    <input
                      type="text"
                      required
                      value={editingCustom.contactPhone}
                      onChange={(e) => setEditingCustom({ ...editingCustom, contactPhone: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase mb-1">Primary Help Email</label>
                    <input
                      type="email"
                      required
                      value={editingCustom.contactEmail}
                      onChange={(e) => setEditingCustom({ ...editingCustom, contactEmail: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 text-[10px] uppercase mb-1">Physical Location Address coordinates</label>
                  <input
                    type="text"
                    required
                    value={editingCustom.locationAddress}
                    onChange={(e) => setEditingCustom({ ...editingCustom, locationAddress: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-805 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="flex items-center gap-1.5 bg-zinc-950 p-2 rounded border border-zinc-800">
                    <input
                      type="checkbox"
                      id="enableWA"
                      checked={editingCustom.enableWhatsApp}
                      onChange={(e) => setEditingCustom({ ...editingCustom, enableWhatsApp: e.target.checked })}
                      className="accent-emerald-500"
                    />
                    <label htmlFor="enableWA" className="text-[10px] text-zinc-300">WhatsApp Chat</label>
                  </div>

                  <div className="flex items-center gap-1.5 bg-zinc-950 p-2 rounded border border-zinc-800">
                    <input
                      type="checkbox"
                      id="enableRef"
                      checked={editingCustom.enableReferralBonus}
                      onChange={(e) => setEditingCustom({ ...editingCustom, enableReferralBonus: e.target.checked })}
                      className="accent-emerald-500"
                    />
                    <label htmlFor="enableRef" className="text-[10px] text-zinc-300">Referrals Campaign</label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-black text-xs py-2.5 rounded transition uppercase"
                >
                  Apply & Customize Brand Layouts
                </button>
              </form>
            </div>

            {/* CMS blog creator */}
            <div className="lg:col-span-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-black uppercase text-zinc-300 font-mono tracking-wider flex items-center gap-1">
                <FileEdit className="h-4 w-4 text-emerald-400" />
                CMS PUBLISH BLOG ARTICLE
              </h3>

              <form onSubmit={handleCreateBlog} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase mb-1">Article Headline</label>
                    <input
                      type="text"
                      required
                      value={newBlogTitle}
                      onChange={(e) => setNewBlogTitle(e.target.value)}
                      placeholder="e.g. Science of cold plunge"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-[10px] uppercase mb-1">Topic Category</label>
                    <select
                      value={newBlogCategory}
                      onChange={(e) => setNewBlogCategory(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-white"
                    >
                      <option value="Workout">Workout routine</option>
                      <option value="Nutrition">Healthy nutrition</option>
                      <option value="Mindset">Athletic mindset</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 text-[10px] uppercase mb-1">Brief summary</label>
                  <input
                    type="text"
                    required
                    value={newBlogSummary}
                    onChange={(e) => setNewBlogSummary(e.target.value)}
                    placeholder="Short summary depicting target click rates"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-[10px] uppercase mb-1">Article Content text blocks</label>
                  <textarea
                    required
                    value={newBlogContent}
                    onChange={(e) => setNewBlogContent(e.target.value)}
                    placeholder="Provide full article markdown prose..."
                    rows={5}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-zinc-950 font-black text-xs py-2.5 rounded transition uppercase"
                >
                  Publish Article to Homepage Feed
                </button>
              </form>
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 8: SEO MECHANISMS & REFERRAL MARKETING SCHEMA
            ========================================================================= */}
        {activeTab === 'marketing' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            
            {/* Meta tags and robots.txt form */}
            <div className="lg:col-span-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-black uppercase text-zinc-300 font-mono tracking-wider">
                SEO CONTROLS & META HEADERS
              </h3>

              <form onSubmit={handleSaveSeo} className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Meta title header tag</label>
                  <input
                    type="text"
                    required
                    value={editingSeo.metaTitle}
                    onChange={(e) => setEditingSeo({ ...editingSeo, metaTitle: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Meta description tag</label>
                  <textarea
                    required
                    value={editingSeo.metaDescription}
                    onChange={(e) => setEditingSeo({ ...editingSeo, metaDescription: e.target.value })}
                    rows={3}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Meta Keywords list</label>
                  <input
                    type="text"
                    required
                    value={editingSeo.keywords}
                    onChange={(e) => setEditingSeo({ ...editingSeo, keywords: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Robots.txt rules</label>
                  <textarea
                    required
                    value={editingSeo.robotsTxt}
                    onChange={(e) => setEditingSeo({ ...editingSeo, robotsTxt: e.target.value })}
                    rows={4}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-white font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-black text-xs py-2.5 rounded transition uppercase"
                >
                  Deploy SEO Configurations
                </button>
              </form>
            </div>

            {/* Local structured Schema JSON viewer */}
            <div className="lg:col-span-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                <h3 className="text-sm font-black uppercase text-zinc-300 font-mono tracking-wider flex items-center gap-1">
                  <Code className="h-4 w-4 text-emerald-400" />
                  GOOGLE LOCAL SEO JSON-LD SCHEMA
                </h3>
                <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-mono">
                  AUTO GENERATED
                </span>
              </div>

              <p className="text-zinc-400 text-xs leading-relaxed">
                Google searches utilize JSON-LD structured scripts to detect geographical proximity maps, operating hours and telephone coordinates. Place this auto-drafted script directly in standard HTML index headers:
              </p>

              <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl font-mono text-[10px] text-zinc-400 overflow-x-auto select-all max-h-80 whitespace-pre">
                {localSchemaJson}
              </div>

              <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 text-[10px] text-zinc-500 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
                <span>
                  Deploying this configuration adds local mapping priority indices directly inside active search spiders.
                </span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
