export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  period: 'monthly' | 'quarterly' | 'annual';
  tagline: string;
  features: string[];
  isPopular: boolean;
  category: 'Standard' | 'Elite' | 'Recovery';
}

export type LeadType = 'trial' | 'consultation' | 'membership_inquiry' | 'generic';
export type LeadStatus = 'New' | 'Contacted' | 'Scheduled' | 'Joined' | 'Archive';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: LeadType;
  status: LeadStatus;
  notes: string;
  planId?: string;
  className?: string;
  date: string;
  timeSlot?: string;
  updatedAt: string;
}

export interface FitnessClass {
  id: string;
  name: string;
  category: 'Strength' | 'CrossFit' | 'Yoga' | 'HIIT' | 'Cardio' | 'MMA' | 'Pilates';
  time: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  duration: string; // e.g. "45 mins", "60 mins"
  trainerId: string;
  capacity: number;
  bookedCount: number;
  description: string;
  intensity: 'Low' | 'Medium' | 'High' | 'Elite';
  room: string;
}

export interface ClassBooking {
  id: string;
  classId: string;
  memberName: string;
  memberEmail: string;
  bookingDate: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialties: string[];
  certifications: string[];
  bio: string;
  image: string; // Unsplash URLs
  availability: string[]; // e.g. ["Morning", "Evening"]
  rating: number;
  clientCount: number;
}

export interface MemberProgress {
  id: string;
  date: string;
  weight: number; // kg or lbs
  bodyFat: number; // percentage
  muscleMass: number; // percentage or kg
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  description: string;
  status: 'Paid' | 'Pending' | 'Failed';
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  planId: string;
  status: 'Active' | 'Frozen' | 'Expired' | 'Pending';
  joinDate: string;
  attendanceCount: number;
  attendanceHistory: string[]; // dates of workouts
  progress: MemberProgress[];
  paymentHistory: PaymentRecord[];
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Workout' | 'Nutrition' | 'Mindset' | 'Announcement' | 'Success Story';
  author: string;
  summary: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
}

export interface ActiveChallenge {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  targetMetric: string; // e.g. "Attend 12 classes"
  currentProgress?: number;
  targetValue: number;
  pointsReward: number;
  participantsCount: number;
  iconName: string;
}

export interface GymCustomization {
  gymName: string;
  primaryColor: string; // e.g. "amber", "emerald", "rose", "cyan", "blue"
  accentColor: string; // e.g. "orange", "lime", "sky"
  heroHeadline: string;
  heroSubtitle: string;
  themeMode: 'light' | 'dark' | 'neon';
  contactPhone: string;
  contactEmail: string;
  locationAddress: string;
  hoursWeekdays: string;
  hoursSaturday: string;
  hoursSunday: string;
  enableWhatsApp: boolean;
  enableReferralBonus: boolean;
  referralBonusText: string;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  enableLocalSchema: boolean;
  robotsTxt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
}

export interface Transformation {
  id: string;
  name: string;
  age: number;
  goal: string;
  beforeImg: string;
  afterImg: string;
  duration: string; // e.g., "12 Weeks"
  quote: string;
  weightLoss?: string;
  muscleGained?: string;
}

export interface NotificationLog {
  id: string;
  type: 'sms' | 'whatsapp' | 'email';
  recipient: string;
  message: string;
  timestamp: string;
}
