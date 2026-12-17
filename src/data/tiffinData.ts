export interface MealPlan {
  id: 'trial' | 'veg-single' | 'veg-monthly' | 'nonveg-monthly';
  kicker: string;
  name: string;
  priceDisplay: string;
  priceNumeric: number;
  unitNote: string;
  description: string;
  includes: string[];
  ctaLabel: string;
  featured?: boolean;
  isVeg: boolean;
}

export interface SampleTestimonial {
  id: string;
  label: string;
  quote: string;
  name: string;
  roleAndArea: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICE_AREAS = ['Rasayani', 'Panvel', 'Taloja'] as const;
export type ServiceArea = (typeof SERVICE_AREAS)[number];

export const MEAL_PLANS: MealPlan[] = [
  {
    id: 'trial',
    kicker: 'First-time taste',
    name: 'Trial meal',
    priceDisplay: 'Rs 79',
    priceNumeric: 79,
    unitNote: '1 full veg tiffin · Pehla swad',
    description:
      'Taste our home-style cooking once before committing to a monthly dabba.',
    includes: [
      '4 soft tawa rotis',
      '1 seasonal dry or gravy sabzi',
      'Homestyle dal & steamed rice',
      'Pickle & crisp salad',
    ],
    ctaLabel: 'Order a trial meal',
    isVeg: true,
  },
  {
    id: 'veg-single',
    kicker: 'Pay per meal',
    name: 'Veg meal',
    priceDisplay: 'Rs 90',
    priceNumeric: 90,
    unitNote: 'Per single dabba · No lock-in',
    description:
      'Order whenever you need a warm meal on busy college or office days.',
    includes: [
      '4 soft tawa rotis',
      '2 sabzis (dry + gravy)',
      'Dal tadka & steamed rice',
      'Fresh salad & pickle',
    ],
    ctaLabel: 'Order veg meal',
    isVeg: true,
  },
  {
    id: 'veg-monthly',
    kicker: 'Popular · 26 meals',
    name: 'Veg monthly (26 meals)',
    priceDisplay: 'Rs 2,200',
    priceNumeric: 2200,
    unitNote: 'Rs 84.60 per meal · Mon–Sat',
    description:
      'A steady daily dabba for students and working folks who want ghar jaisa khana, roz.',
    includes: [
      '4 soft tawa rotis daily',
      'Rotating home-style sabzis & paneer days',
      'Dal, steamed rice, pickle & salad',
      'Easy meal pause when travelling',
    ],
    ctaLabel: 'Choose veg monthly',
    featured: true,
    isVeg: true,
  },
  {
    id: 'nonveg-monthly',
    kicker: '26 meals · Chicken & Egg days',
    name: 'Non-veg monthly (26 meals)',
    priceDisplay: 'Rs 2,800',
    priceNumeric: 2800,
    unitNote: 'Rs 107.70 per meal · Mon–Sat',
    description:
      'All the warmth of our veg menu plus homestyle chicken or egg curry 3 days a week.',
    includes: [
      'Chicken or egg curry Wed, Fri & Sun/Sat',
      '4 soft tawa rotis or bhakri option',
      'Jeera rice, dal & sliced onions',
      'Pause & carry forward unused meals',
    ],
    ctaLabel: 'Choose non-veg monthly',
    isVeg: false,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Home-cooked taste',
    hindiHint: 'Ghar ka swad, har roz',
    description:
      'Soft tawa rotis, comforting dal tadka, and everyday seasonal sabzis cooked with familiar home spices — never heavy hotel-style gravy.',
  },
  {
    number: '02',
    title: 'Fixed delivery time',
    hindiHint: 'Roz time pe dabba',
    description:
      'Whether you have a 1:00 PM lecture in Rasayani, a shift in Taloja MIDC, or work near Panvel station, your dabba arrives within your chosen slot.',
  },
  {
    number: '03',
    title: 'Flexible plans',
    hindiHint: 'Pause ya skip anytime',
    description:
      'Heading home for the weekend or eating out with friends? Just pause before cut-off time and your unused meal stays in your 26-meal count.',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    label: 'Sample',
    quote:
      'Hostel mess ke baad TiffinBox ka trial Rs 79 mein try kiya tha. Rotis soft rehti hain aur time pe 12:30 PM tak campus gate pe dabba aa jata hai.',
    name: 'Aarav Kulkarni',
    roleAndArea: 'B.Tech Student · Rasayani',
  },
  {
    id: 'sample-2',
    label: 'Sample',
    quote:
      'Working near Taloja MIDC meant skipping lunch or ordering pricey take-out. Having a fixed dabba at Rs 2,200 a month keeps my weekday routine sorted.',
    name: 'Sneha Deshmukh',
    roleAndArea: 'Quality Engineer · Taloja',
  },
  {
    id: 'sample-3',
    label: 'Sample',
    quote:
      'Wednesday aur Friday ka chicken curry bilkul ghar jaisa lagta hai. Best part is pausing meals easily when I travel back to Pune on weekends.',
    name: 'Rohan Patil',
    roleAndArea: 'Operations Executive · Panvel',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-areas',
    question: 'Which areas do you deliver to?',
    answer:
      'We deliver daily across Rasayani (including campus and Patalganga belt), Panvel (Old & New Panvel), and Taloja (Phase 1, Phase 2 & MIDC). Share your landmark when ordering and we will confirm your drop point.',
  },
  {
    id: 'faq-timing',
    question: 'What are the daily delivery timings?',
    answer:
      'Lunch dabbas arrive between 12:00 PM and 1:15 PM. Dinner dabbas arrive between 7:30 PM and 8:45 PM. Monthly subscribers get a consistent drop window so you never have to keep calling.',
  },
  {
    id: 'faq-trial',
    question: 'How does the Rs 79 trial meal work?',
    answer:
      'Every new customer can order one Trial meal at Rs 79 (one-time per person). It lets you taste our roti, sabzi, dal, and rice portion size before choosing a single Rs 90 veg meal or a 26-meal monthly subscription.',
  },
  {
    id: 'faq-pause',
    question: 'Can I pause or skip a meal if I am travelling?',
    answer:
      'Haan bilkul! Let us know before 9:00 AM for lunch or before 4:00 PM for dinner. Your skipped meal is paused and carried forward until all 26 meals in your plan are used.',
  },
  {
    id: 'faq-nonveg',
    question: 'What is included in the Non-veg monthly (26 meals) plan?',
    answer:
      'On standard veg days you receive our full veg tiffin. Three days a week (Wednesday, Friday, and Saturday), the main sabzi is replaced with homestyle chicken curry or egg curry along with rotis, jeera rice, and sliced onions.',
  },
  {
    id: 'faq-packaging',
    question: 'How is the tiffin packed?',
    answer:
      'Single orders and trials arrive in neat, leak-proof food-grade containers so gravies never spill inside your bag. Monthly subscribers in select societies and hostels can also opt for reusable steel dabbas.',
  },
];

export const CONTACT_DETAILS = {
  phoneDisplay: '+91 98765 00000',
  phoneNote: 'Placeholder number',
  emailDisplay: 'hello@tiffinbox-sample.in',
  emailNote: 'Placeholder email',
  hours: 'Mon – Sat · 8:00 AM to 9:00 PM',
  areas: 'Rasayani · Panvel · Taloja',
};
