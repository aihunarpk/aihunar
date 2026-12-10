export interface ModuleItem {
  code: string;
  title: string;
  lessons: string[];
}

export interface OutcomeItem {
  emoji: string;
  title: string;
  priceRange: string;
  description: string;
}

export interface IncomeCard {
  iconName: "camera" | "mic" | "trending" | "crown";
  title: string;
  range: string;
  description: string;
}

export interface RoadmapStep {
  tag: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  name: string;
  city: string;
  role: string;
  quote: string;
  earnings: string;
}

export interface CommunityReview {
  id: string;
  author: string;
  handle: string;
  title: string;
  note: string;
  tag: string;
  dateLabel: string;
  highlightMetric?: string;
  /** Screenshot of the original community post, served from /public. */
  screenshot?: { src: string; width: number; height: number; alt: string };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const MODULES: ModuleItem[] = [
  {
    code: "Module 01",
    title: "Welcome to the Future",
    lessons: [
      "Course Roadmap: What you'll learn, how you'll practice, and when you'll ship",
      "Tools Setup: The exact lightweight AI creative stack you need",
    ],
  },
  {
    code: "Module 02",
    title: "Understanding How Modern AI Works",
    lessons: [
      "How LLMs think and reason — practical mental models without jargon",
      "ChatGPT vs Claude vs Gemini: When to use each model for creative scripts",
      "Building reusable Custom GPTs, Skills, and Studio Projects",
    ],
  },
  {
    code: "Module 03",
    title: "Prompt Engineering — Where the Real Leverage Lives",
    lessons: [
      "Structured prompting frameworks for predictable creative output",
      "Writing visual prompts: Lighting, camera lens, skin texture, mood & framing",
      "Why custom prompt systems beat generic templates",
      "Voice-to-Prompt workflow: Turning raw ideas into production prompts",
    ],
  },
  {
    code: "Module 04",
    title: "AI Image Generation — Photorealistic Production",
    lessons: [
      "Top image models of 2026 — free & low-cost workflows compared",
      "Ultra-realistic AI portraits: Skin texture, pores & natural lighting secrets",
      "AI Product Photography: Skincare, perfume, apparel — studio shoots from home",
      "Character Consistency: Keeping the exact same face across every scene",
    ],
  },
  {
    code: "Module 05",
    title: "AI Voice & Audio — Studio Sound Without a Mic",
    lessons: [
      "Generating natural-sounding commercial voiceovers with ElevenLabs",
      "Voice cloning & pacing control for hooks and storytelling",
      "Multi-language voice pipelines: English, Urdu, Roman Urdu & Arabic",
      "Layering music beds, SFX, and clean mastering for ad retention",
    ],
  },
  {
    code: "Module 06",
    title: "AI Video Generation — Lights, Camera, Zero Crew",
    lessons: [
      "Kling, Runway, Seedance & Veo — matching each model to the right shot",
      "Text-to-Video camera choreography: Push-ins, tracking shots, slow motion",
      "Image-to-Video animation: Bringing your product and model shots to life",
      "Talking Avatars & Lip-Sync: Full UGC ad pipeline from script to final render",
      "Bonus workflow: Building mini AI creative tools with Google Flows",
    ],
  },
  {
    code: "Module 07",
    title: "Editing & Final Ad Assembly — Raw Clips to High-Converting Ads",
    lessons: [
      "CapCut & Premiere retention editing: Pacing, jump cuts & kinetic captions",
      "Assembling product + avatar + voice + motion into one cohesive commercial",
      "The Viral Reel Formula: 3-second hook → proof/story → irresistible CTA",
      "Full breakdown: Building a paid client ad from brief to final export",
    ],
  },
  {
    code: "Module 08",
    title: "AI Influencers & Faceless Content Systems",
    lessons: [
      "Designing a consistent AI persona: Face, tone, wardrobe & content pillars",
      "Faceless channel architecture: Niche selection and batch production",
      "High-retention viral formats: Cinematic explainers, POVs & micro-stories",
    ],
  },
  {
    code: "Module 09",
    title: "Client Acquisition & Monetization — Turn Skill Into Income",
    lessons: [
      "5 AI creative income streams ranked by speed to first client",
      "Cold outreach scripts, portfolio teardowns & DM frameworks that get replies",
      "Zero-budget local & international brand prospecting strategies",
      "Case study: Recovering your bootcamp fee with your very first project",
      "Cost-cutting tool stack strategies & digital product packaging",
    ],
  },
  {
    code: "Module 10",
    title: "Reverse-Engineering Viral Videos Shot-by-Shot",
    lessons: [
      "Decoding winning ads: Hook structure, pacing rhythm & visual transitions",
      "Recreating any reference style with AI: Reference → Prompt → Output",
      "Trend hunting system across TikTok, Instagram Reels & YouTube Shorts",
    ],
  },
];

export const OUTCOMES: OutcomeItem[] = [
  {
    emoji: "📸",
    title: "AI Product Photography",
    priceRange: "$300–$800",
    description: "Studio-quality shots for any brand.",
  },
  {
    emoji: "🎬",
    title: "UGC Talking Ads",
    priceRange: "$500–$2,000",
    description: "Avatars that sell on Meta & TikTok.",
  },
  {
    emoji: "🧠",
    title: "AI Influencer Builds",
    priceRange: "$2,000–$15,000",
    description: "Faceless personas with real income.",
  },
  {
    emoji: "🛍️",
    title: "E-com Creative Sets",
    priceRange: "$400–$1,200",
    description: "Full product creative kits per drop.",
  },
  {
    emoji: "💬",
    title: "Multi-language Ads",
    priceRange: "$300–$900",
    description: "Urdu, English, Arabic — one render.",
  },
  {
    emoji: "🎨",
    title: "Brand Style Systems",
    priceRange: "$600–$1,500",
    description: "Consistent AI aesthetic per brand.",
  },
  {
    emoji: "🎙️",
    title: "AI Voiceover Reels",
    priceRange: "$200–$600",
    description: "Hooks + voice + visuals — done.",
  },
  {
    emoji: "📈",
    title: "Performance Creative",
    priceRange: "$1,000–$5,000",
    description: "Iterative test creatives for ad spend.",
  },
];

export const INCLUDED_BONUSES: string[] = [
  "200+ proven AI prompts pack",
  "Cost-cutting tool stack hack",
  "Pakistan payment guide (Payoneer, Wise)",
  "Free Client Acquisition Ebook",
  "Private WhatsApp support group",
];

export const INCOME_POTENTIAL: IncomeCard[] = [
  {
    iconName: "camera",
    title: "AI Product Photography",
    range: "$300 – $800",
    description:
      "Studio-grade product shots without a studio. Local + e-commerce clients.",
  },
  {
    iconName: "mic",
    title: "UGC Talking Ad Videos",
    range: "$500 – $2,000",
    description:
      "Realistic AI avatars reading scripts for brand ads on Meta & TikTok.",
  },
  {
    iconName: "trending",
    title: "Monthly Brand Retainer",
    range: "$1,000 – $5,000",
    description:
      "Recurring content packages — 8 to 30 assets per brand per month.",
  },
  {
    iconName: "crown",
    title: "Faceless AI Influencer",
    range: "$2,000 – $15,000",
    description:
      "Build a viral AI persona. Brand deals, affiliate, sponsorships.",
  },
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    tag: "Day 1–5",
    stepNumber: "01",
    title: "Foundations",
    description: "Master the AI stack — prompts, tools, workflows.",
  },
  {
    tag: "Day 6–10",
    stepNumber: "02",
    title: "First Asset",
    description: "Ship your first paid AI ad. Build your portfolio.",
  },
  {
    tag: "Day 10–13",
    stepNumber: "03",
    title: "First Client",
    description: "Outreach scripts + DMs. Sign your first paying brand.",
  },
  {
    tag: "Day 14",
    stepNumber: "04",
    title: "Scale",
    description: "Retainer + faceless brand. $1K–$5K monthly target.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Ahmed Raza",
    city: "Karachi",
    role: "Freelancer",
    quote:
      "First time a practical skill started paying back immediately. Earned Rs. 45K in my very first month.",
    earnings: "Rs. 45K",
  },
  {
    name: "Fatima Sheikh",
    city: "Lahore",
    role: "Student",
    quote:
      "Started the bootcamp and signed a local skincare brand within 3 weeks. Mind blown!",
    earnings: "Rs. 28K",
  },
  {
    name: "Bilal Ahmed",
    city: "Islamabad",
    role: "Business Owner",
    quote:
      "Learned it for my own e-commerce store, now I also produce ad sets for clients. Game changer.",
    earnings: "$1.2K",
  },
  {
    name: "Ayesha Khan",
    city: "Karachi",
    role: "Creator",
    quote:
      "The faceless influencer module is gold. Hit 80K+ followers in just 2 months of consistent uploads.",
    earnings: "80K +",
  },
  {
    name: "Hassan Ali",
    city: "Faisalabad",
    role: "Beginner",
    quote:
      "Started from zero. Everything is explained step-by-step in simple language so you can execute right away.",
    earnings: "Rs. 35K",
  },
  {
    name: "Maria Tariq",
    city: "Multan",
    role: "Freelancer",
    quote:
      "Landed a recurring brand retainer locked at $800/month. Easily the best ROI decision this year.",
    earnings: "$800",
  },
  {
    name: "Usman Javed",
    city: "Rawalpindi",
    role: "Student",
    quote:
      "Zero fluff, 100% screen-share execution. Every workflow is shown click by click.",
    earnings: "Rs. 52K",
  },
  {
    name: "Zainab Iqbal",
    city: "Lahore",
    role: "Creator",
    quote:
      "AI product shots transformed my portfolio page. Brands now reach out to me directly.",
    earnings: "Rs. 65K",
  },
  {
    name: "Sana Khan",
    city: "Karachi",
    role: "Freelancer",
    quote:
      "Closed Rs. 28K worth of creative work in my first week applying the outreach scripts.",
    earnings: "Rs. 28K",
  },
  {
    name: "Talha Mehmood",
    city: "Peshawar",
    role: "Business Owner",
    quote:
      "Cut my e-commerce brand's video ad production cost by 70% while shipping twice as fast.",
    earnings: "Saved 70%",
  },
  {
    name: "Rabia Aslam",
    city: "Sialkot",
    role: "Beginner",
    quote:
      "The community and mentor feedback loop is super supportive. Doubts get cleared fast.",
    earnings: "Rs. 22K",
  },
  {
    name: "Imran Qureshi",
    city: "Karachi",
    role: "Dollar Earner",
    quote:
      "Closed a $2K/month international client retainer using the UGC ad pipeline from Module 06.",
    earnings: "$2K/mo",
  },
  {
    name: "Hira Yousuf",
    city: "Lahore",
    role: "Student",
    quote:
      "In my final semester and earning more from AI video ads than a typical starter internship.",
    earnings: "Rs. 38K",
  },
  {
    name: "Saad Anwar",
    city: "Karachi",
    role: "Freelancer",
    quote:
      "Much better than waiting on crowded freelance marketplaces — direct brand outreach works.",
    earnings: "$1.5K",
  },
  {
    name: "Nimra Hassan",
    city: "Islamabad",
    role: "Creator",
    quote:
      "AI avatar ads are still wide open locally. Early movers are capturing huge demand.",
    earnings: "Rs. 70K",
  },
  {
    name: "Hamza Tariq",
    city: "Lahore",
    role: "Beginner",
    quote:
      "Most cloud tools run right from a browser or mobile phone — you don't need an expensive rig.",
    earnings: "Rs. 18K",
  },
  {
    name: "Aisha Noor",
    city: "Karachi",
    role: "Dollar Earner",
    quote:
      "The Wise & Payoneer international payout setup guide saved me weeks of guesswork.",
    earnings: "$900",
  },
  {
    name: "Faisal Mehboob",
    city: "Multan",
    role: "Business Owner",
    quote:
      "I now produce all my store's social video ads in-house and saved 80% of our agency spend.",
    earnings: "Saved 80%",
  },
];

export const COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: "rev-1",
    author: "Hafiz Muhammad Ramzan",
    handle: "@ramzan_ai",
    title: "From Struggling With Prompts to End-to-End AI Video Ads",
    note: "Getting consistent results from AI tools used to feel impossible. With the step-by-step character consistency, scripting, and voiceover workflows inside AI Hunar, I just shipped my first full commercial video.",
    tag: "Student Result",
    dateLabel: "2 days ago",
    highlightMetric: "Full Ad Shipped",
    screenshot: {
      src: "/proof/review-hafiz-muhammad-ramzan.webp",
      width: 1280,
      height: 981,
      alt: "Community post by Hafiz Muhammad Ramzan thanking Sir Saad and sharing his practice AI video",
    },
  },
  {
    id: "rev-2",
    author: "Sadiq Rahman",
    handle: "@sadiq_creates",
    title: "I Never Thought I'd Learn to Create AI Videos… But Look at What I Made!",
    note: "I joined with so many questions about how to make an AI video. Then someone told me: complete every module, watch the lectures carefully, and practice along the way. Just 3 modules in, I'm already turning my ideas into reality.",
    tag: "Student Result",
    dateLabel: "4 days ago",
    highlightMetric: "Module 03 Win",
    screenshot: {
      src: "/proof/review-sadiq-rahman.webp",
      width: 766,
      height: 639,
      alt: "Community post by Sadiq Rahman: I never thought I'd learn to create AI videos, just 3 modules into my AI learning journey",
    },
  },
  {
    id: "rev-whatsapp-lectures",
    author: "New student",
    handle: "via WhatsApp",
    title: "\"Perfect and Easy to Understand Presentation\"",
    note: "Listened to just two lectures and loved them. \"I never enjoyed listening to anything before, but your lectures use such comfortable, easy language. Really appreciated.\"",
    tag: "Learning Experience",
    dateLabel: "Today",
    screenshot: {
      src: "/proof/student-whatsapp-lectures.webp",
      width: 709,
      height: 693,
      alt: "WhatsApp chat where a student tells Saad Khan his lectures were perfect and easy to understand",
    },
  },
  {
    id: "rev-repeated-client",
    author: "Hasaan Ajmal",
    handle: "Community post",
    title: "Repeated Client — Alhamdulillah!",
    note: "Hasaan Ajmal ka feedback: Client ko pehli video itni pasand aayi ke unhone same day 2nd video ka order de diya — Allah ke karam se repeated client mil gaya. AI Hunar bootcamp se seekhe hue skills directly real client work mein convert ho rahe hain.",
    tag: "Client Work",
    dateLabel: "",
    highlightMetric: "2x Order",
    screenshot: {
      src: "/proof/reviews/repeated-client.webp",
      width: 767,
      height: 467,
      alt: "Student review: Repeated Client — Alhamdulillah!",
    },
  },
  {
    id: "rev-international-order",
    author: "Bushra Bano",
    handle: "Community post",
    title: "First Order from International Customer",
    note: "Bushra Bano ka feedback: Alhamdulillah! Sirf 3 modules complete karne ke baad unhe pehla international customer mila — course fee se double se zyada income earn ki. Sir Saad ki guidance ne unhe international level par confidently kaam karne ke qaabil banaya.",
    tag: "Student Result",
    dateLabel: "",
    highlightMetric: "2x Fee Earned",
    screenshot: {
      src: "/proof/reviews/international-order.webp",
      width: 762,
      height: 666,
      alt: "Student review: First Order from International Customer",
    },
  },
  {
    id: "rev-zabardast-course",
    author: "Babar Zafar",
    handle: "Community post",
    title: "Zabardast Learning Course",
    note: "Babar Zafar ka feedback: saari modules ke videos bohot achi tarah asaan language mein samjhe gaye hain — Mashallah! Zabardast learning course hai.",
    tag: "Course Quality",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/zabardast-course.webp",
      width: 781,
      height: 191,
      alt: "Student review: Zabardast Learning Course",
    },
  },
  {
    id: "rev-excellent-experience",
    author: "Allah Bachaya",
    handle: "Community post",
    title: "Excellent Experience So Far",
    note: "Allah Bachaya ka feedback: pehle do lectures highly informative rahe — AI tools aur techniques clear aur practical tareeqe se samjhe gaye. Engaging teaching approach ne learning genuinely enjoyable bana di — great work AI Hunar team!",
    tag: "Feedback",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/excellent-experience.webp",
      width: 770,
      height: 528,
      alt: "Student review: Excellent Experience So Far",
    },
  },
  {
    id: "rev-right-place",
    author: "Jaffer Hussain",
    handle: "Community post",
    title: "AI Learning — Right Place",
    note: "Jaffer Hussain ne enroll ke baad kaha: social media pe research karne ke baad confirm hua ke ye AI seekhne ke liye bilkul sahi jagah hai — amazing knowledge mil rahi hai.",
    tag: "New Student",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/right-place.webp",
      width: 774,
      height: 256,
      alt: "Student review: AI Learning — Right Place",
    },
  },
  {
    id: "rev-best-teacher",
    author: "Muhammad Bilal",
    handle: "Direct message",
    title: "Best Teacher — Pure Soul",
    note: "Muhammad Bilal ne mentor ko 'best teacher' aur 'pure soul' kaha — pehle copywriting course ka experience aur ab AI bootcamp dono se bohot kuch seekha.",
    tag: "Mentorship",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/best-teacher.webp",
      width: 610,
      height: 437,
      alt: "Student review: Best Teacher — Pure Soul",
    },
  },
  {
    id: "rev-first-ad-order",
    author: "Naveed Ahmad",
    handle: "Community post",
    title: "First AI Ad Order",
    note: "Student ne apna pehla paid AI ad order close kiya — seekha hua skill direct income mein convert hua.",
    tag: "Client Work",
    dateLabel: "",
    highlightMetric: "First Paid Order",
    screenshot: {
      src: "/proof/reviews/first-ad-order.webp",
      width: 781,
      height: 226,
      alt: "Student review: First AI Ad Order",
    },
  },
  {
    id: "rev-lectures-easy",
    author: "Ubaid Ahmed",
    handle: "Community post",
    title: "Lectures Easy to Follow",
    note: "Module 2 ka LLM lecture simple aur clear laga — beginners ke liye bhi samajhna asaan.",
    tag: "Course Quality",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/lectures-easy.webp",
      width: 770,
      height: 219,
      alt: "Student review: Lectures Easy to Follow",
    },
  },
  {
    id: "rev-realistic-creation",
    author: "Tarique Nazar",
    handle: "Community post",
    title: "First Realistic AI Creation",
    note: "4th lecture ke baad realistic AI visuals banane shuru — practical results, sirf theory nahi.",
    tag: "Student Result",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/realistic-creation.webp",
      width: 783,
      height: 224,
      alt: "Student review: First Realistic AI Creation",
    },
  },
  {
    id: "rev-happy-part",
    author: "Mohsan Nazeer",
    handle: "Community post",
    title: "Happy to Be Part of It",
    note: "Long-term plan lene ke baad community mein active participation aur clear faida.",
    tag: "Community",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/happy-part.webp",
      width: 783,
      height: 222,
      alt: "Student review: Happy to Be Part of It",
    },
  },
  {
    id: "rev-mentor-support",
    author: "Ubaid Ahmed",
    handle: "Community post",
    title: "Mentor Support That Cares",
    note: "Mentor guidance aur support ki wajah se students ka confidence aur speed dono barhi.",
    tag: "Mentorship",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/mentor-support.webp",
      width: 777,
      height: 355,
      alt: "Student review: Mentor Support That Cares",
    },
  },
  {
    id: "rev-2-din",
    author: "Adrish Qureshi",
    handle: "Community post",
    title: "2 Din Mein Hi Maza Aa Gaya",
    note: "Naye student ko har lecture mein maza aa raha hai — kaafi kuch aisa seekha jo pehle pata hi nahi tha.",
    tag: "New Student",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/2-din.webp",
      width: 774,
      height: 226,
      alt: "Student review: 2 Din Mein Hi Maza Aa Gaya",
    },
  },
  {
    id: "rev-best-investment",
    author: "Zahid Ghafoor",
    handle: "Community post",
    title: "Best Investment I Made This Year!",
    note: "Sirf 2 modules dekhne ke baad student keh raha hai ye investment har penny ke qabil — realistic teaching ne motivation double kar di.",
    tag: "Best Investment",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/best-investment.webp",
      width: 789,
      height: 417,
      alt: "Student review: Best Investment I Made This Year!",
    },
  },
  {
    id: "rev-first-ad-office",
    author: "Rao Tarique Nazar",
    handle: "Community post",
    title: "1st Ad — AI Model in a Real Office",
    note: "Student ne apna pehla AI ad banaya — cousin ke real office mein AI model place karke professional result nikala.",
    tag: "Student Result",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/first-ad-office.webp",
      width: 771,
      height: 466,
      alt: "Student review: 1st Ad — AI Model in a Real Office",
    },
  },
  {
    id: "rev-worth-it",
    author: "Eman Qasim",
    handle: "Community comment",
    title: "Definitely Worth the Investment",
    note: "Online buying thoda risky lagta hai, lekin ye course definitely worth it hai. Abhi join kiya aur is journey ka part banke excited hun.",
    tag: "New Student",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/worth-it.webp",
      width: 744,
      height: 206,
      alt: "Student review: Definitely Worth the Investment",
    },
  },
  {
    id: "rev-teaching-style",
    author: "Student",
    handle: "WhatsApp",
    title: "Teaching Style Zabardast",
    note: "Student ka kehna hai teaching style bohot zabardast hai — apne doston aur students ko bhi refer karne ka irada.",
    tag: "Course Quality",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/teaching-style.webp",
      width: 670,
      height: 166,
      alt: "Student review: Teaching Style Zabardast",
    },
  },
  {
    id: "rev-informative",
    author: "Amara Arshad",
    handle: "Community post",
    title: "Informative",
    note: "Student ne feedback diya ke guide bohot acha aur detail mein samjhaya gaya — har koi itni depth se nahi batata.",
    tag: "Course Quality",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/informative.webp",
      width: 777,
      height: 223,
      alt: "Student review: Informative",
    },
  },
  {
    id: "rev-thankful",
    author: "Sadam Hussain",
    handle: "Community post",
    title: "Thankful to Sir",
    note: "Student ne mentor ka shukriya ada kiya — bootcamp se bohot kuch seekhne ko mil raha hai aur guidance ki wajah se hamesha khush rehne ki dua.",
    tag: "Mentorship",
    dateLabel: "",
    screenshot: {
      src: "/proof/reviews/thankful.webp",
      width: 778,
      height: 263,
      alt: "Student review: Thankful to Sir",
    },
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Do I need a high-end laptop?",
    answer:
      "No. Most of the workflow runs on cloud-based AI platforms and works smoothly on mid-range laptops or even mobile devices.",
  },
  {
    question: "I'm a complete beginner — will this work?",
    answer:
      "Yes. Module 01 starts from absolute zero with clear step-by-step walkthroughs in simple English and Roman Urdu friendly explanations.",
  },
  {
    question: "What if I don't find the course right for me?",
    answer:
      "We offer a 2-Day Refund Policy — if the bootcamp isn't the right fit, request a full refund within 2 days, no questions asked.",
  },
  {
    question: "How much time do I need per day?",
    answer:
      "1–2 hours daily is enough to finish in 10 days. Everything is self-paced with lifetime access.",
  },
  {
    question: "What language is the training delivered in?",
    answer:
      "Easy-to-follow Roman Urdu + English explanations tailored for Pakistani and global creators.",
  },
  {
    question: "How do I get paid by international clients?",
    answer:
      "Module 09 and the bonus pack include a complete setup guide for Wise, Payoneer, and local bank withdrawals.",
  },
  {
    question: "Will I get support after enrollment?",
    answer:
      "Yes. You get private community access, weekly Q&A threads, and direct mentor feedback on your ads.",
  },
  {
    question: "When does the next batch start?",
    answer:
      "Cohorts are rolling — as soon as your enrollment is verified, you get immediate access to the full LMS.",
  },
];

export const ENROLL_FAQS: FaqItem[] = [
  {
    question: "How will I receive the course?",
    answer:
      "You will receive an invite link to the AI Hunar Learning Management System (LMS) via email, where all 10 modules and bonus packs are hosted.",
  },
  {
    question: "Is this a 2026 updated course?",
    answer:
      "Yes, this is the fully updated 2026 edition featuring the latest AI image, voice, and video generation pipelines.",
  },
  {
    question: "Is this a recorded course?",
    answer:
      "Yes, all sessions are recorded in HD so you can learn on your own schedule from mobile or PC, anywhere and anytime.",
  },
  {
    question: "How will you update the course?",
    answer:
      "AI evolves weekly. Whenever a better model or workflow drops, outdated lessons are replaced automatically in your portal at no extra cost.",
  },
  {
    question: "Who will answer my questions?",
    answer:
      "You can post questions and ad drafts inside the private AI Hunar community where senior creators and mentors actively review your work.",
  },
  {
    question: "What is the refund policy?",
    answer:
      "2-Day Refund Policy — if you feel the course isn't for you within 48 hours of enrollment, you get a 100% full refund, no questions asked.",
  },
];

export const FULL_FAQS: FaqItem[] = [
  ...ENROLL_FAQS,
  {
    question: "What is the fee and how do I pay?",
    answer:
      "The current launch fee is PKR 2,499. Head to the Enroll page, enter your details, send the fee by EasyPaisa, JazzCash or bank transfer, and upload your payment screenshot for instant verification.",
  },
  {
    question: "How long is the course and how much time do I need daily?",
    answer:
      "The curriculum spans 10 modules (~10 hours of focused lessons). Most students complete it in 10 days at 1 hour/day.",
  },
  {
    question: "Do I need prior editing experience or paid tools to start?",
    answer:
      "No prior experience is needed, and we specifically cover free & cost-cutting tool stacks so you can start generating ads immediately.",
  },
  {
    question: "How long do I have access?",
    answer:
      "You receive lifetime access to all lectures, prompt packs, and future 2026+ curriculum updates.",
  },
  {
    question: "Will I be able to earn from this skill?",
    answer:
      "The bootcamp teaches commercial AI video workflows used by agencies and faceless creators. Results depend on consistent practice and outreach.",
  },
  {
    question: "How can I contact support before enrolling?",
    answer:
      "You can message us anytime via the WhatsApp button on screen or visit the Contact page.",
  },
];
