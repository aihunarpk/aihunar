import { SITE_CONFIG } from "@/lib/site-config";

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
    title: "Start Here: Your AI Video Launchpad",
    lessons: [
      "The full roadmap: what you'll learn, how you'll practice and when you'll make your first ad",
      "Set up your lightweight AI toolkit, one step at a time",
    ],
  },
  {
    code: "Module 02",
    title: "How AI Really Thinks, in Plain Language",
    lessons: [
      "How AI language models reason, explained with simple mental models and zero jargon",
      "ChatGPT vs Claude vs Gemini: which one to pick for which creative script",
      "Build reusable Custom GPTs, Skills and Projects that save you hours every week",
    ],
  },
  {
    code: "Module 03",
    title: "Prompt Engineering: The Skill Behind Every Great Result",
    lessons: [
      "Structured prompt frameworks that give you predictable, high-quality output",
      "Visual prompting: lighting, lens, skin texture, mood and framing",
      "Why your own prompt system beats copy-paste templates every time",
      "Voice-to-prompt: speak a rough idea, get a production-ready prompt",
    ],
  },
  {
    code: "Module 04",
    title: "AI Images That Look Like Real Photos",
    lessons: [
      "2026's best image models compared, including free and low-cost options",
      "Ultra-realistic portraits: the secrets to natural skin, pores and lighting",
      "AI product photography for skincare, perfume and fashion, shot from your room",
      "Character consistency: keep the exact same face in every single scene",
    ],
  },
  {
    code: "Module 05",
    title: "AI Voice & Audio: Studio Sound, No Mic Needed",
    lessons: [
      "Natural, ad-ready voiceovers with ElevenLabs",
      "Voice cloning and pacing control for hooks and storytelling",
      "Multi-language voice workflows: English, Urdu, Roman Urdu and Arabic",
      "Music, sound effects and clean mixing that keep people watching",
    ],
  },
  {
    code: "Module 06",
    title: "AI Video Generation: Full Production, Zero Crew",
    lessons: [
      "Kling, Runway, Seedance and Veo: the right model for every shot",
      "Text-to-video camera moves: push-ins, tracking shots and slow motion",
      "Image-to-video: bring your product and model shots to life",
      "Talking avatars and lip-sync: the complete UGC ad workflow, from script to final render",
      "Bonus: build your own mini AI creative tools with Google Flows",
    ],
  },
  {
    code: "Module 07",
    title: "Editing: Turn Raw Clips Into Ads That Sell",
    lessons: [
      "Retention editing in CapCut and Premiere: pacing, jump cuts and animated captions",
      "Combine product, avatar, voice and motion into one polished commercial",
      "The viral reel formula: a 3-second hook, then proof or story, then a call to action they can't ignore",
      "Watch a real paid client ad built from brief to final export",
    ],
  },
  {
    code: "Module 08",
    title: "AI Influencers & Faceless Content Machines",
    lessons: [
      "Design a consistent AI persona: face, voice, wardrobe and content pillars",
      "Set up a faceless channel: pick a niche and batch-produce content",
      "Formats that hold attention: cinematic explainers, POVs and micro-stories",
    ],
  },
  {
    code: "Module 09",
    title: "Get Clients, Get Paid: Turn Your Skill Into Income",
    lessons: [
      "5 AI creative income streams, ranked by how fast they bring your first client",
      "Cold outreach scripts, portfolio reviews and DM frameworks that actually get replies",
      "Find local and international brands with zero ad budget",
      "Case study: earn back your full course fee from your very first project",
      "Cut your tool costs and package your work as digital products",
    ],
  },
  {
    code: "Module 10",
    title: "Reverse-Engineer Any Viral Video, Shot by Shot",
    lessons: [
      "Break down winning ads: hook structure, pacing and transitions",
      "Recreate any reference style with AI: reference, prompt, output",
      "A trend-spotting system for TikTok, Instagram Reels and YouTube Shorts",
    ],
  },
];

export const OUTCOMES: OutcomeItem[] = [
  {
    emoji: "📸",
    title: "AI Product Photography",
    priceRange: "$300–$800",
    description: "Studio-quality product shots. No studio needed.",
  },
  {
    emoji: "🎬",
    title: "UGC Talking Ads",
    priceRange: "$500–$2,000",
    description: "AI presenters that sell on Meta and TikTok.",
  },
  {
    emoji: "🧠",
    title: "AI Influencer Builds",
    priceRange: "$2,000–$15,000",
    description: "Faceless personas that earn from brand deals.",
  },
  {
    emoji: "🛍️",
    title: "E-commerce Ad Kits",
    priceRange: "$400–$1,200",
    description: "A full set of creatives for every product launch.",
  },
  {
    emoji: "💬",
    title: "Multi-language Ads",
    priceRange: "$300–$900",
    description: "Urdu, English and Arabic from a single render.",
  },
  {
    emoji: "🎨",
    title: "Brand Style Systems",
    priceRange: "$600–$1,500",
    description: "One consistent AI look across a brand's content.",
  },
  {
    emoji: "🎙️",
    title: "AI Voiceover Reels",
    priceRange: "$200–$600",
    description: "Hook, voice and visuals, ready to post.",
  },
  {
    emoji: "📈",
    title: "Performance Creative",
    priceRange: "$1,000–$5,000",
    description: "Fresh ad variations for brands running paid ads.",
  },
];

export const INCLUDED_BONUSES: string[] = [
  "200+ ready-to-use AI prompts",
  "The low-cost AI tool stack that saves you on subscriptions",
  "Get paid from abroad: Payoneer & Wise guide for Pakistan",
  "Client-finding ebook: where to find buyers and how to pitch them",
  "Private WhatsApp group for support",
];

export const INCOME_POTENTIAL: IncomeCard[] = [
  {
    iconName: "camera",
    title: "AI Product Photography",
    range: "$300 – $800",
    description:
      "Polished product shots for local shops and online stores, with zero studio costs.",
  },
  {
    iconName: "mic",
    title: "UGC Talking Ad Videos",
    range: "$500 – $2,000",
    description:
      "Lifelike AI presenters delivering scripts for brand ads on Meta and TikTok.",
  },
  {
    iconName: "trending",
    title: "Monthly Brand Retainer",
    range: "$1,000 – $5,000",
    description:
      "Ongoing content deals: 8 to 30 assets per brand, delivered every month.",
  },
  {
    iconName: "crown",
    title: "Faceless AI Influencer",
    range: "$2,000 – $15,000",
    description:
      "Grow an AI persona that earns from brand deals, affiliate links and sponsorships.",
  },
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    tag: "Day 1–5",
    stepNumber: "01",
    title: "Build the Base",
    description: "Learn the AI tools, prompts and workflows that do the heavy lifting.",
  },
  {
    tag: "Day 6–10",
    stepNumber: "02",
    title: "Make Your First Ad",
    description: "Create a client-ready AI ad and start your portfolio.",
  },
  {
    tag: "Day 10–13",
    stepNumber: "03",
    title: "Land a Client",
    description: "Use ready outreach scripts and DMs to win your first paying brand.",
  },
  {
    tag: "Day 14",
    stepNumber: "04",
    title: "Grow",
    description: "Turn one-off orders into monthly retainers. Target: $1K–$5K a month.",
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

const FAQ = {
  beginner: {
    question: "I'm a total beginner. Can I really do this?",
    answer:
      "Yes. Module 01 starts from absolute zero, and every tool is shown click by click in simple language, so you always know the next step. Editing experience is not needed. If you can use WhatsApp, you can follow along.",
  },
  laptop: {
    question: "Do I need a laptop or an expensive computer?",
    answer:
      "No. Most of the work runs on cloud-based AI tools in your browser, so a normal phone or an ordinary laptop is enough. A laptop is handy for longer editing sessions, but you don't need one to start.",
  },
  urdu: {
    question: "Is the course in Urdu?",
    answer:
      "Yes. Lessons are explained in easy Urdu mixed with everyday English, the way we actually talk. Every English tool name and technical term is explained as you go, so nothing feels confusing.",
  },
  dailyTime: {
    question: "How much time do I need each day?",
    answer:
      "About 1 to 2 hours a day. At that pace you can finish all 10 modules (roughly 10 hours of lessons) in 10 days. It's fully self-paced, so you can go faster or slower whenever life gets busy.",
  },
  delivery: {
    question: "How will I get the course after I pay?",
    answer:
      "Once your payment is verified, you'll receive a Google Drive link on your email with all 10 recorded modules, plus your invite to the lifetime WhatsApp community.",
  },
  recorded: {
    question: "Is it live or recorded?",
    answer:
      "Fully recorded, in HD. Watch on your phone or laptop whenever you want, and rewatch any lesson as many times as you need.",
  },
  access: {
    question: "How long do I get access?",
    answer:
      "For life. The recorded modules, the WhatsApp community and every future lesson update are yours to keep. One payment, no monthly fees.",
  },
  startDate: {
    question: "When can I start?",
    answer:
      "Right away. There are no batch dates to wait for. As soon as your payment is verified, your course link is sent to your email.",
  },
  cost: {
    question: "How much does it cost?",
    answer: `${SITE_CONFIG.pricePkrCode}, paid once. No subscriptions and no hidden charges. This is the launch price, and it will go up to ${SITE_CONFIG.nextPricePkrFormatted} later.`,
  },
  paymentMethods: {
    question: "Which payment methods can I use?",
    answer:
      "EasyPaisa, JazzCash or a bank transfer to our Allied Bank account. No credit card or international account needed. Send the fee, fill the short form on the Enroll page and upload your payment screenshot. All account details are on that page with copy buttons.",
  },
  refund: {
    question: "What if the course isn't right for me?",
    answer:
      "Message us within 2 days of paying and you'll get a full refund. No questions asked.",
  },
  toolCosts: {
    question: "Do I have to pay for expensive AI tools?",
    answer:
      "No. You'll learn free and low-cost tool options, plus our bonus methods for using premium tools without the monthly bill, so you can start creating straight away.",
  },
  earning: {
    question: "How fast can I start earning?",
    answer:
      "That depends on how much you practice and how actively you reach out to clients. The course gives you the skills, a portfolio plan and outreach scripts, and some students have landed paid orders while still working through the modules. Nobody can promise you a fixed income, but you'll know exactly what to do.",
  },
  international: {
    question: "How do I get paid by international clients from Pakistan?",
    answer:
      "The bonus pack includes a step-by-step guide to receiving payments through Payoneer and Wise, and withdrawing the money to your local bank.",
  },
  support: {
    question: "Who answers my questions?",
    answer:
      "The mentor and the community. Post your questions and drafts in the lifetime WhatsApp group and get guidance and feedback whenever you're stuck.",
  },
  updates: {
    question: "Is the course up to date for 2026?",
    answer:
      "Yes. This is the 2026 edition, covering the latest AI image, voice and video tools. AI moves fast, so when a better tool or workflow comes out, the lessons are updated and you get the new versions free.",
  },
  askFirst: {
    question: "Can I ask questions before I pay?",
    answer:
      "Of course. Tap the WhatsApp button on any page or visit the Contact page. We're happy to help you decide.",
  },
} satisfies Record<string, FaqItem>;

export const HOME_FAQS: FaqItem[] = [
  FAQ.beginner,
  FAQ.laptop,
  FAQ.urdu,
  FAQ.dailyTime,
  FAQ.access,
  FAQ.paymentMethods,
  FAQ.earning,
  FAQ.refund,
];

export const ENROLL_FAQS: FaqItem[] = [
  FAQ.delivery,
  FAQ.recorded,
  FAQ.paymentMethods,
  FAQ.refund,
  FAQ.updates,
  FAQ.support,
];

export const FULL_FAQS: FaqItem[] = [
  FAQ.beginner,
  FAQ.laptop,
  FAQ.urdu,
  FAQ.dailyTime,
  FAQ.delivery,
  FAQ.recorded,
  FAQ.access,
  FAQ.startDate,
  FAQ.cost,
  FAQ.paymentMethods,
  FAQ.refund,
  FAQ.toolCosts,
  FAQ.earning,
  FAQ.international,
  FAQ.support,
  FAQ.updates,
  FAQ.askFirst,
];
