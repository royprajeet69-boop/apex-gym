import { 
  MembershipPlan, 
  Lead, 
  FitnessClass, 
  Trainer, 
  Member, 
  BlogArticle, 
  ActiveChallenge, 
  GymCustomization, 
  SeoSettings, 
  Testimonial, 
  Transformation 
} from './types';

export const DEFAULT_PLANS: MembershipPlan[] = [
  {
    id: 'plan-basic',
    name: 'Standard Access',
    price: 49,
    period: 'monthly',
    tagline: 'Perfect for regular self-driven training.',
    features: [
      'Unlimited gym floor access',
      'All cardio & heavy lifting zones',
      'Locker room & premium showers',
      'Free high-speed WiFi',
      '-10% discount on gym apparel'
    ],
    isPopular: false,
    category: 'Standard'
  },
  {
    id: 'plan-elite',
    name: 'Elite Performance',
    price: 79,
    period: 'monthly',
    tagline: 'Best value for high-intensity athletes.',
    features: [
      'Everything in Standard Access',
      'Unlimited coach-led group classes',
      '2x Guest passes per month',
      'Customized monthly mobility assessment',
      'Access to premium Recovery Zone (Sauna & Ice Bath)',
      'Complimentary clean towel service'
    ],
    isPopular: true,
    category: 'Elite'
  },
  {
    id: 'plan-recovery',
    name: 'Apex VIP Club',
    price: 149,
    period: 'monthly',
    tagline: 'The ultimate luxury fitness and recovery suite.',
    features: [
      'Everything in Elite Performance',
      'Unlimited access to MMA & CrossFit areas',
      '1x 1-on-1 Personal Training session per week',
      'Daily hyperbaric box & cold plunge lounge',
      'Personalized nutrition & macro plans',
      'Exclusive Apex hoodie & shaker bottle',
      'Unlimited guest privileges'
    ],
    isPopular: false,
    category: 'Elite'
  },
  {
    id: 'plan-annual-elite',
    name: 'Elite Annual Pass',
    price: 690, // discounted from 79 * 12 = 948
    period: 'annual',
    tagline: 'A long-term commitment to outstanding results.',
    features: [
      'All Elite Performance membership benefits',
      'Equivalent to just $57.50 / month',
      'Free comprehensive body composition scan (InBody)',
      '1x Physical Therapy screening per year',
      'Guaranteed membership price lock for life'
    ],
    isPopular: false,
    category: 'Elite'
  }
];

export const DEFAULT_TRAINERS: Trainer[] = [
  {
    id: 'trainer-alex',
    name: 'Coach Alex Rivera',
    specialties: ['Powerlifting', 'Olympic Weightlifting', 'Athletic Conditioning'],
    certifications: ['CSCS *D', 'USAW Level 2 Coach', 'M.S. Exercise Science'],
    bio: 'Former collegiate athlete specialized in explosive sports performance and mechanics. Over 10 years coaching competitive weightlifters and absolute beginners.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600',
    availability: ['Morning', 'Afternoon'],
    rating: 4.9,
    clientCount: 18
  },
  {
    id: 'trainer-sarah',
    name: 'Coach Sarah Jenkins',
    specialties: ['High Intensity HIIT', 'Fat Loss Protocols', 'Kettlebell Flow'],
    certifications: ['NASM-PES', 'RKC Kettlebell Certified', 'FMS Level 1'],
    bio: 'Passion-fueled, high-energy instructor focused on dynamic high-intensity conditioning. Sarah customizes safe, sweat-inducing programs targeting rapid, sustainable transformation.',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600',
    availability: ['Morning', 'Evening'],
    rating: 5.0,
    clientCount: 22
  },
  {
    id: 'trainer-marcus',
    name: 'Coach Marcus Vance',
    specialties: ['CrossFit Coach', 'Gymnastics', 'Endurance Development'],
    certifications: ['CrossFit Level 3 Trainer (CF-L3)', 'Certified Sport Nutritionist'],
    bio: 'Marcus has competed in Regional CrossFit finals. He bridges the gap between high-level gymnastics control and metabolic engine building.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    availability: ['Afternoon', 'Evening'],
    rating: 4.8,
    clientCount: 15
  },
  {
    id: 'trainer-elena',
    name: 'Elena Rostova',
    specialties: ['Vinyasa Yoga', 'Mobility & Posture', 'Breathwork Integration'],
    certifications: ['E-RYT 500 Yoga Alliance', 'Functional Range Conditioning (FRC)'],
    bio: 'Elena blends traditional flow with modern athletic mobility. Perfect for lifting-heavy individuals looking to bulletproof their joints, hips, and core stability.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600',
    availability: ['Morning', 'Evening'],
    rating: 4.9,
    clientCount: 14
  }
];

export const DEFAULT_CLASSES: FitnessClass[] = [
  // Monday
  {
    id: 'class-m1',
    name: 'CrossFit WOD',
    category: 'CrossFit',
    time: '06:00 AM',
    day: 'Monday',
    duration: '60 mins',
    trainerId: 'trainer-marcus',
    capacity: 15,
    bookedCount: 12,
    description: 'High-intensity barbell lifting, gymnastic skills, and aerobic intervals. Scaleable for all tiers.',
    intensity: 'High',
    room: 'Main Arena'
  },
  {
    id: 'class-m2',
    name: 'Powerlifting Fundamentals',
    category: 'Strength',
    time: '09:00 AM',
    day: 'Monday',
    duration: '60 mins',
    trainerId: 'trainer-alex',
    capacity: 10,
    bookedCount: 6,
    description: 'Squat, Bench Press, and Deadlift mechanical optimization, core branding, and bar path guidelines.',
    intensity: 'Medium',
    room: 'Barbell Club Zone'
  },
  {
    id: 'class-m3',
    name: 'MetCon Burnout',
    category: 'HIIT',
    time: '05:30 PM',
    day: 'Monday',
    duration: '45 mins',
    trainerId: 'trainer-sarah',
    capacity: 20,
    bookedCount: 16,
    description: 'Slam balls, rows, battle ropes, and assault bike intervals designed to elevate your metabolism.',
    intensity: 'High',
    room: 'Hiit Studio B'
  },

  // Tuesday
  {
    id: 'class-t1',
    name: 'Athletic Mobility',
    category: 'Yoga',
    time: '07:30 AM',
    day: 'Tuesday',
    duration: '60 mins',
    trainerId: 'trainer-elena',
    capacity: 18,
    bookedCount: 8,
    description: 'Joint flossing, active standard stretching, and thoracic spinal releases to alleviate stiffness.',
    intensity: 'Low',
    room: 'MindBody Studio'
  },
  {
    id: 'class-t2',
    name: 'HIIT Cardio Ignite',
    category: 'HIIT',
    time: '12:00 PM',
    day: 'Tuesday',
    duration: '45 mins',
    trainerId: 'trainer-sarah',
    capacity: 22,
    bookedCount: 19,
    description: 'Lunchbreak rapid intervals including kettlebells, steps, and heavy core routines.',
    intensity: 'High',
    room: 'Hiit Studio B'
  },
  {
    id: 'class-t3',
    name: 'CrossFit Team WOD',
    category: 'CrossFit',
    time: '06:30 PM',
    day: 'Tuesday',
    duration: '60 mins',
    trainerId: 'trainer-marcus',
    capacity: 16,
    bookedCount: 14,
    description: 'Partner or team formatted conditioning. Sweat with the community!',
    intensity: 'High',
    room: 'Main Arena'
  },

  // Wednesday
  {
    id: 'class-w1',
    name: 'Hypertrophy Full Body',
    category: 'Strength',
    time: '07:00 AM',
    day: 'Wednesday',
    duration: '60 mins',
    trainerId: 'trainer-alex',
    capacity: 12,
    bookedCount: 10,
    description: 'Targeted mechanical fatigue focusing on progressive overload and aesthetic gains.',
    intensity: 'Medium',
    room: 'Strength Deck'
  },
  {
    id: 'class-w2',
    name: 'Power Yoga & Core',
    category: 'Yoga',
    time: '05:00 PM',
    day: 'Wednesday',
    duration: '60 mins',
    trainerId: 'trainer-elena',
    capacity: 20,
    bookedCount: 15,
    description: 'Sweat-inducing static holds, core engagement, and mindfulness breathing sequences.',
    intensity: 'Medium',
    room: 'MindBody Studio'
  }
];

export const DEFAULT_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'James Harrison',
    email: 'james.h@example.com',
    phone: '+1 (555) 234-5678',
    type: 'trial',
    status: 'New',
    notes: 'Inquired about CrossFit class bookings. Goal: Improve cardiovascular conditioning.',
    className: 'CrossFit WOD',
    date: '2026-06-13',
    timeSlot: '06:00 AM',
    updatedAt: '2026-06-12T10:00:00Z'
  },
  {
    id: 'lead-2',
    name: 'Rebecca Miller',
    email: 'rebecca.m@example.com',
    phone: '+1 (555) 876-5432',
    type: 'consultation',
    status: 'Contacted',
    notes: 'Needs 1-on-1 coaching for a wedding in 3 months. Prefers Coach Sarah.',
    date: '2026-06-15',
    timeSlot: '11:00 AM',
    updatedAt: '2026-06-11T12:30:00Z'
  },
  {
    id: 'lead-3',
    name: 'Tyler Durden',
    email: 'thesoapguy@example.com',
    phone: '+1 (555) 911-0000',
    type: 'membership_inquiry',
    status: 'Scheduled',
    notes: 'Wants to inspect the recovery area, specifically the ice baths and sauna.',
    planId: 'plan-recovery',
    date: '2026-06-14',
    timeSlot: '04:00 PM',
    updatedAt: '2026-06-12T08:15:00Z'
  }
];

export const DEFAULT_MEMBERS: Member[] = [
  {
    id: 'member-1',
    name: 'Christian Bale',
    email: 'bale@batman.com',
    phone: '+1 (555) 777-8888',
    planId: 'plan-basic',
    status: 'Active',
    joinDate: '2026-01-10',
    attendanceCount: 42,
    attendanceHistory: ['2026-06-08', '2026-06-10', '2026-06-12'],
    progress: [
      { id: 'prog-1', date: '2026-01-10', weight: 88.5, bodyFat: 16.2, muscleMass: 42.1 },
      { id: 'prog-2', date: '2026-03-10', weight: 84.2, bodyFat: 12.5, muscleMass: 44.3 },
      { id: 'prog-3', date: '2026-06-12', weight: 81.0, bodyFat: 8.5, muscleMass: 46.8 }
    ],
    paymentHistory: [
      { id: 'pay-1', date: '2026-04-10', amount: 49, description: 'Standard Access Membership Feed', status: 'Paid' },
      { id: 'pay-2', date: '2026-05-10', amount: 49, description: 'Standard Access Membership Feed', status: 'Paid' },
      { id: 'pay-3', date: '2026-06-10', amount: 49, description: 'Standard Access Membership Feed', status: 'Paid' }
    ]
  },
  {
    id: 'member-2',
    name: 'Scarlett Johansson',
    email: 'widow@avenge.com',
    phone: '+1 (555) 123-0000',
    planId: 'plan-elite',
    status: 'Active',
    joinDate: '2026-02-14',
    attendanceCount: 68,
    attendanceHistory: ['2026-06-07', '2026-06-09', '2026-06-11'],
    progress: [
      { id: 'p-1', date: '2026-02-14', weight: 60.5, bodyFat: 21.0, muscleMass: 35.2 },
      { id: 'p-2', date: '2026-04-14', weight: 58.0, bodyFat: 17.5, muscleMass: 38.0 },
      { id: 'p-3', date: '2026-06-11', weight: 56.5, bodyFat: 14.8, muscleMass: 40.1 }
    ],
    paymentHistory: [
      { id: 'pay-b1', date: '2026-04-14', amount: 79, description: 'Elite Performance Monthly Premium', status: 'Paid' },
      { id: 'pay-b2', date: '2026-05-14', amount: 79, description: 'Elite Performance Monthly Premium', status: 'Paid' },
      { id: 'pay-b3', date: '2026-06-14', amount: 79, description: 'Elite Performance Monthly Premium', status: 'Pending' }
    ]
  },
  {
    id: 'member-3',
    name: 'Henry Cavill',
    email: 'superman@dc.com',
    phone: '+1 (555) 888-9999',
    planId: 'plan-recovery',
    status: 'Active',
    joinDate: '2025-12-01',
    attendanceCount: 112,
    attendanceHistory: ['2026-06-08', '2026-06-09', '2026-06-10', '2026-06-11', '2026-06-12'],
    progress: [
      { id: 'hc-1', date: '2025-12-01', weight: 98.0, bodyFat: 13.0, muscleMass: 48.0 },
      { id: 'hc-2', date: '2026-03-01', weight: 100.5, bodyFat: 10.5, muscleMass: 50.8 },
      { id: 'hc-3', date: '2026-06-12', weight: 102.0, bodyFat: 7.9, muscleMass: 53.5 }
    ],
    paymentHistory: [
      { id: 'pay-c1', date: '2026-04-01', amount: 149, description: 'Apex VIP Club Monthly Fee', status: 'Paid' },
      { id: 'pay-c2', date: '2026-05-01', amount: 149, description: 'Apex VIP Club Monthly Fee', status: 'Paid' },
      { id: 'pay-c3', date: '2026-06-01', amount: 149, description: 'Apex VIP Club Monthly Fee', status: 'Paid' }
    ]
  }
];

export const DEFAULT_BLOGS: BlogArticle[] = [
  {
    id: 'blog-1',
    title: 'The Ultimate Guide to Progressive Overload in Strength Training',
    category: 'Workout',
    author: 'Coach Alex Rivera',
    summary: 'Discover the exact mechanisms to trigger muscle hypertrophy and neurological strength recruits through tactical load manipulations.',
    content: 'Progressive overload is the gradual increase of stress placed upon the body during exercise training. It is the core tenet of physical capacity adaptation. Often, people equate overload strictly with loading heavier plates. However, you can progressive overload safely through multiple pathways: 1) Increasing volume (comprising reps * sets), 2) Improving structural range of motion, 3) Reducing critical recovery rest breaks, and 4) Increasing movement kinetic velocity.\n\nTo begin applying progressive overload safely, pick a standard lift—such as the Bench Press or Squat. Record your weights rigorously. Once you can execute 3 sets of 10 repetitions with absolute biomechanical control, elevate the weight by 2.5% to 5% at your subsequent training session. Focus on consistency over sheer weight; a perfect 80kg squat defeats a sketchy, half-depth 100kg squat every single day of the week.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
    date: '2026-06-05',
    readTime: '5 min read'
  },
  {
    id: 'blog-2',
    title: 'Meal Prep Protocols for Hyperactive Fat Loss and Muscle Mass Preservation',
    category: 'Nutrition',
    author: 'Coach Sarah Jenkins',
    summary: 'Fuel the engine correctly. Learn our three-step weekly container workflow to lock in macros and bypass unhealthy impulse fast food purchases.',
    content: 'Nutrition represents 70-80% of any physical body remodelling effort. Without a caloric outline matched with optimal macronutrients (Proteins, Carbs, and Essential Fats), hard training yields limited visual progress. Our Elite methodology recommends setting up a systematic weekly meal prep. This saves hundreds of dollars and isolates you from impulsive high-sodium eating selections.\n\nStep 1: Calculate your basal metabolic rate. For active fat-loss with muscle retention, aim for a minor caloric deficit of 15% and consume 2.0g of lean protein per kg of body weight.\nStep 2: Sunday Prep. Cook carbohydrate carbs (like organic Jasmine rice or sweet potatoes) and complete proteins (poultry, lean meat, block tofu) in massive batches. Weigh and portion them directly into airtight BPA-free meal prep containers alongside dense green fiber vegetables (broccoli, asparagus).\nStep 3: Freeze 3 days, refrigerate 2 days. This maintains culinary freshness. When ready, heat and add healthy sauce. Prepared fitness nutrition equals unbreakable consistency.',
    image: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&q=80&w=600',
    date: '2026-06-08',
    readTime: '7 min read'
  },
  {
    id: 'blog-3',
    title: 'How Cold Plunges and Saunas Rapidly Speed Up Muscle Tissue Restoration',
    category: 'Mindset',
    author: 'Elena Rostova',
    summary: 'The science behind thermal contrast therapy. Explore how toggling hot and cold elements reduces systemic soreness, drains waste, and sharpens mental focus.',
    content: 'In modern conditioning circles, recovery is prioritized alongside intense efforts. Contrast therapy—alternating high-heat Finnish saunas with ice baths—is the golden protocol utilized by Olympic competitors inside our premium Apex Recovery lounge.\n\nSitting in a sauna heated to 85°C (185°F) triggers heat-shock proteins that accelerate muscle micro-tear repair, dilates blood vessels, and stimulates human growth hormone. Stepping directly into a 4°C (39°F) ice bath instantly constricts peripheral veins, flushing metabolic waste from tired limbs back to central filtration. Toggling between these states 3 times not only reduces delayed onset muscle soreness (DOMS) by up to 40%, but also stimulates the vagus nerve, lowering cortisol and building unyielding mental resilience.',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=600',
    date: '2026-06-10',
    readTime: '6 min read'
  }
];

export const DEFAULT_CHALLENGES: ActiveChallenge[] = [
  {
    id: 'chal-1',
    name: 'VIGOR 30-Day Conditioning Blitz',
    description: 'Boost aerobic capability. Complete 12 custom High-Intensity MetCon or CrossFit workouts within 30 days.',
    startDate: '2026-06-01',
    endDate: '2026-06-30',
    targetMetric: 'Classes Attended',
    targetValue: 12,
    pointsReward: 500,
    participantsCount: 38,
    iconName: 'Flame'
  },
  {
    id: 'chal-2',
    name: 'The Iron Lifter Benchmark',
    description: 'Submit an off-floor video deadlifting or squatting your exact corporate body weight or higher for 10 unassisted repetitions.',
    startDate: '2026-06-10',
    endDate: '2026-07-10',
    targetMetric: 'Proof Video upload approved by coach',
    targetValue: 1,
    pointsReward: 750,
    participantsCount: 24,
    iconName: 'ShieldAlert'
  },
  {
    id: 'chal-3',
    name: 'Recovery & Mobility Streak',
    description: 'Attend 8 Athletic Mobility or Yoga classes with instructor Elena to bulletproof posture and loosen joints.',
    startDate: '2026-06-15',
    endDate: '2026-07-15',
    targetMetric: 'Mobility hours completed',
    targetValue: 8,
    pointsReward: 400,
    participantsCount: 19,
    iconName: 'Sparkles'
  }
];

export const DEFAULT_CUSTOMIZATION: GymCustomization = {
  gymName: 'APEX ATHLETIC CLUB',
  primaryColor: 'lime', // Can be: 'lime', 'amber', 'emerald', 'rose', 'cyan', 'blue' (with rich corresponding high-performance color codes!)
  accentColor: 'orange',
  heroHeadline: 'UNLEASH YOUR HIGHEST PHYSICAL CAPABILITY',
  heroSubtitle: 'Where elite scientific conditioning, luxury cold recovery plunge pools, and motivated world-class trainers converge to build your ultimate physique.',
  themeMode: 'dark',
  contactPhone: '+1 (555) 300-4444',
  contactEmail: 'join@apexathletic.com',
  locationAddress: '240 Performance Blvd, Gridiron Suite 100, Capital City',
  hoursWeekdays: '05:00 AM - 10:00 PM',
  hoursSaturday: '06:00 AM - 08:00 PM',
  hoursSunday: '07:00 AM - 06:00 PM',
  enableWhatsApp: true,
  enableReferralBonus: true,
  referralBonusText: 'Refer a training partner or colleague. When they activate an Elite plan, BOTH of you enjoy a complimentary free month plus a customized Apex Gym nutrition shaker bottle.'
};

export const DEFAULT_SEO: SeoSettings = {
  metaTitle: 'Apex Athletic Club | Premium Strength Gym & Elite Training Center',
  metaDescription: 'Experience elite personal training, high-intensity CrossFit, Yoga, and a premium recovery suite including authentic saunas and clean cold plunge basins. Request your free trial pass today.',
  keywords: 'premium powerlifting gym, personal trainers near me, crossfit box facility, cold plunge sauna recovery, muscle transformation programs, strength athletes gym club',
  enableLocalSchema: true,
  robotsTxt: 'User-agent: *\nAllow: /\nSitemap: https://apexathletic.com/sitemap.xml'
};

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Robert Downey Jr.',
    role: 'Executive Member & Entrepreneur',
    quote: "Finding a facility with state-of-the-art free weights, a zero-line high-performance rack scene, and a dedicated, ultra-clean cold plunge with hot sauna contrast zone is impossible. Apex provides standard-setting excellence in athletic recovery.",
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Serena Williams',
    role: 'Competitive Athlete',
    quote: "The coaching staff is incredible. Coach Alex revamped my Olympic layout lifts from scratch, focusing on my hips and shoulder trajectory. I have added 15kg to my clean-and-jerk inside a single quarter of specialized training.",
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Michael B. Jordan',
    role: 'Actor / Physical Transformation Client',
    quote: "Maintaining extreme body-composition shifts for demanding roles is hard work. Apex is my sanctuary. The trainers are science-backed professionals. There are no hype tricks, just real, raw, premium progress metrics.",
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    rating: 5
  }
];

export const DEFAULT_TRANSFORMATIONS: Transformation[] = [
  {
    id: 'trans-1',
    name: 'David Carter',
    age: 34,
    goal: 'Lean Muscle Rebuild & Posture Correction',
    beforeImg: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=400',
    afterImg: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400',
    duration: '12 Weeks',
    quote: 'Coach Sarah redesigned my macronutrients and pushed my cardio conditioning. I lost 12kg of persistent body fat while increasing my barbell squat volume significantly.',
    weightLoss: '12 kg Fat Loss',
    muscleGained: '3.5 kg Lean Muscle'
  },
  {
    id: 'trans-2',
    name: 'Sophia Larson',
    age: 28,
    goal: 'Athletic Speed & Joint Stability Builder',
    beforeImg: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400',
    afterImg: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400',
    duration: '16 Weeks',
    quote: 'As a busy developer, my back and hips were weak. Combining Mobility with Flow Yoga and Strength twice weekly has completely cured my lower back pain and enabled me to execute unassisted pulls.',
    weightLoss: '3% Body Fat Reduced',
    muscleGained: '2 kg Lean Muscle'
  }
];
