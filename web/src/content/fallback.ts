// Fallback content used when the CMS is not configured (no VITE_SANITY_PROJECT_ID)
// or unreachable. Mirrors the documents seeded into Sanity (studio/seed/content.ndjson).
// Once the CMS is live, edits happen in Sanity Studio — not here.

export interface Program {
  icon: string;
  title: string;
  slug: string;
  short: string;
  subtitle: string;
  description: string;
  benefits: string[];
  includes: string[];
  whoIsItFor: string;
  duration: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  slug: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  stars: number;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const fallbackPrograms: Program[] = [
  {
    icon: "activity",
    title: "Longevity Assessment",
    slug: "longevity-assessment",
    short:
      "Your biological blueprint. Comprehensive biomarker testing and analysis to understand your true health age and optimize your trajectory.",
    subtitle: "Your Biological Blueprint",
    description:
      "Our comprehensive longevity assessment goes beyond standard health checks. Using advanced biomarker panels, genetic insights, and functional testing, we map your biological age, identify hidden risk factors, and create a data-driven roadmap for optimal healthspan.",
    benefits: [
      "Understand your true biological age vs. chronological age",
      "Identify metabolic, hormonal, and inflammatory imbalances early",
      "Receive a detailed health optimization report",
      "Get a personalized action plan based on your unique data",
      "Track your progress with follow-up assessments",
    ],
    includes: [
      "Advanced blood biomarker panel (80+ markers)",
      "Cardiovascular risk assessment",
      "Metabolic and hormonal profiling",
      "Inflammation and oxidative stress markers",
      "Body composition analysis (DEXA scan)",
      "One-on-one physician consultation (60 min)",
      "Personalized longevity report and action plan",
    ],
    whoIsItFor:
      "Anyone who wants a comprehensive understanding of their current health status and a science-backed plan to optimize their longevity trajectory. Ideal for proactive individuals aged 30–65.",
    duration:
      "Initial assessment: 2–3 hours. Results consultation: 60 minutes.",
  },
  {
    icon: "trending-up",
    title: "Metabolic & Hormone Balance",
    slug: "metabolic-hormone",
    short:
      "Precision-calibrated hormonal and metabolic optimization for sustained energy, body composition, and long-term vitality.",
    subtitle: "Precision Calibration for Vitality",
    description:
      "Hormonal and metabolic balance is foundational to energy, mood, body composition, and aging. This program uses precision diagnostics to identify and correct imbalances, restoring your body's natural rhythm and resilience.",
    benefits: [
      "Restore sustained energy and mental clarity",
      "Optimize body composition and metabolic rate",
      "Improve sleep quality and stress resilience",
      "Support healthy aging through hormonal balance",
      "Enhance libido and overall vitality",
    ],
    includes: [
      "Comprehensive hormonal panel (thyroid, cortisol, sex hormones, insulin)",
      "Metabolic rate assessment",
      "Personalized bioidentical hormone therapy (if indicated)",
      "Nutritional and lifestyle protocol",
      "Monthly monitoring and dosage optimization",
      "Dedicated physician follow-ups",
    ],
    whoIsItFor:
      "Individuals experiencing fatigue, weight resistance, mood changes, low libido, or those seeking to proactively optimize their hormonal health.",
    duration:
      "Ongoing program with monthly check-ins. Initial assessment: 90 minutes.",
  },
  {
    icon: "droplets",
    title: "IV Therapy & Precision Supplementation",
    slug: "iv-therapy",
    short:
      "Targeted micronutrient infusions and evidence-based supplementation designed around your individual biochemistry.",
    subtitle: "Targeted Micronutrient Optimization",
    description:
      "Oral supplements have limitations. Our IV therapy and precision supplementation program delivers essential nutrients directly to your cells, based on your individual biochemistry and needs — for measurable, fast-acting results.",
    benefits: [
      "Rapid correction of nutrient deficiencies",
      "Enhanced energy, immunity, and recovery",
      "Optimized cellular hydration and detoxification",
      "Support for athletic performance and jet lag recovery",
      "Visible improvement in skin quality and vitality",
    ],
    includes: [
      "Micronutrient blood panel",
      "Custom IV formulations (NAD+, glutathione, vitamin C, B-complex, minerals)",
      "Personalized oral supplement protocol",
      "Physician-supervised sessions in a premium setting",
      "Follow-up biomarker testing",
    ],
    whoIsItFor:
      "Anyone seeking to optimize their nutrient status, recover from travel or physical stress, or support overall vitality through evidence-based infusion therapy.",
    duration: "Sessions: 45–90 minutes. Recommended course: 4–8 sessions.",
  },
  {
    icon: "heart",
    title: "Recovery & Resilience",
    slug: "recovery",
    short:
      "Advanced recovery protocols combining regenerative techniques to enhance physical resilience and reduce biological stress.",
    subtitle: "Restore, Rebuild, Rebound",
    description:
      "True resilience is built through intentional recovery. This program combines cutting-edge regenerative techniques with evidence-based protocols to enhance your body's natural healing capacity, reduce biological stress, and support long-term physical performance.",
    benefits: [
      "Accelerated recovery from physical stress and injury",
      "Reduced chronic inflammation and oxidative damage",
      "Improved sleep architecture and HRV",
      "Enhanced tissue regeneration and joint health",
      "Greater physical and mental resilience to daily stressors",
    ],
    includes: [
      "Recovery assessment (inflammatory markers, HRV, sleep analysis)",
      "Hyperbaric oxygen therapy sessions",
      "Red light / photobiomodulation therapy",
      "Targeted supplementation for recovery",
      "Guided breathwork and stress management protocols",
      "Follow-up progress evaluation",
    ],
    whoIsItFor:
      "Active individuals, athletes, executives under chronic stress, or anyone recovering from illness or injury who wants to rebuild resilience from the cellular level up.",
    duration: "Customized program, typically 6–12 weeks.",
  },
  {
    icon: "sparkles",
    title: "Skin Health & Regenerative Care",
    slug: "skin-health",
    short:
      "Science-backed regenerative therapies that work at the cellular level to restore skin vitality and slow visible aging.",
    subtitle: "Cellular Renewal, Visible Results",
    description:
      "Skin is a reflection of internal health. Our regenerative skin care program combines advanced clinical treatments with internal optimization to address skin aging at its source — your cells.",
    benefits: [
      "Improved skin elasticity, texture, and luminosity",
      "Reduction in fine lines, pigmentation, and dullness",
      "Enhanced collagen synthesis and cellular turnover",
      "Healthier skin from the inside out",
      "Sustainable, natural-looking rejuvenation",
    ],
    includes: [
      "Skin health assessment and biomarker analysis",
      "PRP (Platelet-Rich Plasma) therapy",
      "Medical-grade facials and LED therapy",
      "Collagen-boosting IV protocols",
      "Topical and internal supplement protocol",
      "Follow-up assessment and maintenance plan",
    ],
    whoIsItFor:
      "Anyone seeking science-backed skin rejuvenation that goes beyond surface treatments — addressing aging, dullness, or skin conditions from a holistic, cellular level.",
    duration: "Initial program: 8–12 weeks with maintenance phase.",
  },
  {
    icon: "brain",
    title: "Weight & Performance Optimization",
    slug: "weight-performance",
    short:
      "Data-driven body composition and cognitive performance programs for peak physical and mental function.",
    subtitle: "Data-Driven Peak Performance",
    description:
      "Achieving and maintaining optimal body composition isn't about willpower — it's about biology. This program uses metabolic testing, hormonal analysis, and cognitive assessments to create a precision roadmap for peak physical and mental performance.",
    benefits: [
      "Sustainable body composition optimization",
      "Enhanced cognitive function and focus",
      "Improved athletic output and endurance",
      "Better metabolic flexibility and fat utilization",
      "Data-driven progress tracking",
    ],
    includes: [
      "Metabolic rate testing (RMR)",
      "Body composition analysis (DEXA)",
      "Hormonal and inflammation panel",
      "Personalized nutrition and training protocol",
      "Cognitive performance assessment",
      "Monthly check-ins with physician and coach",
      "Supplement and peptide protocol (if indicated)",
    ],
    whoIsItFor:
      "Executives, athletes, and high-performers seeking measurable improvement in body composition, energy, and cognitive function through a medically supervised, data-driven approach.",
    duration: "12-week initial program with ongoing optimization.",
  },
];

export const fallbackPosts: BlogPost[] = [
  {
    title:
      "What Is Biological Age — And Why Does It Matter More Than Your Birthday?",
    excerpt:
      "Your chronological age tells you how many years you've been alive. Your biological age tells you how well your body is aging. Here's why the distinction matters for longevity.",
    category: "Longevity Science",
    readTime: "6 min read",
    date: "Feb 2025",
    slug: "biological-age",
  },
  {
    title:
      "The Five Pillars of Longevity: Sleep, Nutrition, Movement, Stress, and Connection",
    excerpt:
      "Longevity isn't just about supplements or treatments — it's about the daily habits that compound over decades. We break down the five pillars that form the foundation of healthspan.",
    category: "Lifestyle",
    readTime: "8 min read",
    date: "Jan 2025",
    slug: "five-pillars",
  },
  {
    title:
      "NAD+ Therapy: What the Science Says About Cellular Energy and Aging",
    excerpt:
      "NAD+ has become one of the most discussed molecules in longevity medicine. We review the evidence, the mechanisms, and what to expect from NAD+ infusion therapy.",
    category: "Treatments",
    readTime: "7 min read",
    date: "Jan 2025",
    slug: "nad-therapy",
  },
  {
    title: "Hormones and Aging: Understanding the Metabolic Shifts After 35",
    excerpt:
      "Hormonal changes begin earlier than most people think. Learn how shifts in cortisol, thyroid, and sex hormones impact energy, body composition, and mood — and what you can do about it.",
    category: "Hormonal Health",
    readTime: "5 min read",
    date: "Dec 2024",
    slug: "hormones-aging",
  },
  {
    title: "Why Preventive Health Is the Best Investment You'll Ever Make",
    excerpt:
      "The cost of prevention is a fraction of the cost of treatment. Here's a data-driven case for shifting your healthcare mindset from reactive to proactive.",
    category: "Preventive Care",
    readTime: "4 min read",
    date: "Dec 2024",
    slug: "preventive-health",
  },
  {
    title: "Gut Health and Longevity: The Connection You Can't Ignore",
    excerpt:
      "Your gut microbiome influences everything from immunity to mood to metabolic health. Discover the latest research on how gut health impacts your longevity trajectory.",
    category: "Nutrition",
    readTime: "6 min read",
    date: "Nov 2024",
    slug: "gut-health",
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    name: "Natasha K.",
    role: "Executive, 42",
    text: "Jiva transformed my approach to health. After years of feeling fatigued, my personalized protocol — based on actual biomarker data — gave me more clarity and energy than I've had in a decade.",
    stars: 5,
  },
  {
    name: "Dr. Marcus W.",
    role: "Entrepreneur, 55",
    text: "As someone who values evidence, I was impressed by the depth of the assessment. The team takes the time to explain everything. It feels like true partnership in my health journey.",
    stars: 5,
  },
  {
    name: "Sophia L.",
    role: "Artist, 38",
    text: "The experience is unlike any clinic I've been to. From the calm environment to the attentive follow-ups, everything feels intentional. I genuinely look forward to my check-ins.",
    stars: 5,
  },
  {
    name: "Daniel C.",
    role: "Software Engineer, 34",
    text: "The insights from my health assessment were eye-opening. Instead of generic advice, I received a plan tailored specifically to my lifestyle and goals.",
    stars: 5,
  },
  {
    name: "Emily R.",
    role: "Marketing Director, 46",
    text: "I appreciate how every recommendation was backed by data and explained in a way that was easy to understand. I feel more confident about my long-term health decisions.",
    stars: 5,
  },
  {
    name: "James T.",
    role: "Business Owner, 51",
    text: "Within a few months of following my personalized program, I noticed significant improvements in my energy, sleep, and overall wellbeing. The support has been exceptional.",
    stars: 5,
  },
  {
    name: "Olivia P.",
    role: "Architect, 40",
    text: "The team genuinely listens. Every consultation feels collaborative, and the attention to detail makes me feel like my health is truly being prioritized.",
    stars: 5,
  },
  {
    name: "Michael S.",
    role: "Consultant, 48",
    text: "I've tried numerous wellness programs over the years, but this was the first that combined advanced diagnostics with practical, achievable recommendations.",
    stars: 5,
  },
  {
    name: "Grace H.",
    role: "Teacher, 36",
    text: "From the initial consultation to ongoing follow-ups, the experience has been seamless. I've learned so much about my body and how to better care for it.",
    stars: 5,
  },
  {
    name: "Richard B.",
    role: "Retired Pilot, 63",
    text: "The level of professionalism and care exceeded my expectations. It's reassuring to have a team focused not just on treating symptoms, but on optimizing overall health.",
    stars: 5,
  },
];

export const fallbackFaqs: FaqItem[] = [
  {
    q: "What is longevity medicine?",
    a: "Longevity medicine is a proactive, science-based approach to healthcare that focuses on optimizing your healthspan — the number of years you live in good health. Rather than waiting for disease to appear, we use advanced diagnostics, biomarker analysis, and personalized interventions to prevent illness, slow biological aging, and enhance vitality.",
  },
  {
    q: "Who is this for?",
    a: "Our programs are designed for proactive individuals who want more than reactive healthcare. Whether you're a busy executive, an athlete, or simply someone who values long-term wellness, our services are tailored to anyone aged 25–70+ who wants to take control of their health trajectory.",
  },
  {
    q: "How long before I see results?",
    a: "Many clients report improvements in energy, sleep, and mental clarity within 2–4 weeks of starting their personalized protocol. Measurable biomarker improvements typically appear within 8–12 weeks. Longevity is a long-term commitment, and our programs are designed for sustained, cumulative benefits.",
  },
  {
    q: "Is it safe?",
    a: "Absolutely. All protocols are developed and supervised by board-certified physicians with extensive training in preventive and functional medicine. Every treatment is evidence-based, individually calibrated, and monitored through regular follow-ups and biomarker testing.",
  },
  {
    q: "Do I need lab testing?",
    a: "Yes. Lab testing is the foundation of our approach. Comprehensive biomarker panels allow us to understand your unique biology and create truly personalized care plans. We handle all testing in-house or through trusted partner laboratories.",
  },
  {
    q: "How do I book a consultation?",
    a: "You can book your initial consultation through our website by visiting the Book Consultation page. Simply fill out the intake form, choose your preferred date and time, and our team will confirm your appointment within 24 hours. Consultations are available in-person and via secure video call.",
  },
  {
    q: "What happens during the first consultation?",
    a: "Your first visit is a relaxed, in-depth conversation with one of our physicians. We'll discuss your health history, current concerns, lifestyle, and goals. Based on this, we'll recommend the most appropriate assessment and program for you. There's no pressure — it's an opportunity to explore whether Jiva is the right fit.",
  },
  {
    q: "Do you accept insurance?",
    a: "We operate as a private-pay clinic to ensure we can dedicate the time and resources necessary for truly personalized care. We're happy to provide detailed invoices that you can submit to your insurance provider for potential reimbursement.",
  },
  {
    q: "Can I do a virtual consultation?",
    a: "Yes. We offer secure video consultations for initial and follow-up appointments. In-person visits are recommended for physical assessments and treatments such as IV therapy, but much of our ongoing care can be managed remotely.",
  },
];
