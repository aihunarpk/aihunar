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

export interface CommunityReview {
  id: string;
  author: string;
  handle: string;
  title: string;
  note: string;
  /** Short line in the student's own words (from their post), used in the highlights slider. */
  quote?: string;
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
  {
    code: "Module 11",
    title: "AI Ads Creation: From Brief to Ready-to-Run Ad",
    lessons: [
      "Turn a brand's brief into a clear ad plan: offer, audience, angle and hook",
      "Write ad scripts and captions with AI that speak to Pakistani and international buyers",
      "Make scroll-stopping static ads and carousels for Facebook and Instagram",
      "Build video ads in the right size for every platform: Reels, TikTok, Stories and YouTube",
      "Create 5 hook variations of one ad in minutes so brands can test what sells",
    ],
  },
  {
    code: "Module 12",
    title: "Freelancing in Dollars: Fiverr, Upwork & Getting Paid",
    lessons: [
      "Set up a Fiverr gig and Upwork profile that sell your AI video services",
      "Price your work in dollars: packages, add-ons and when to raise your rates",
      "Write proposals that win jobs, even with zero reviews",
      "Deliver like a pro: revisions, deadlines and turning one order into repeat work",
      "Receive international payments safely in Pakistan",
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

export const COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: "rev-1",
    author: "Hafiz Muhammad Ramzan",
    handle: "Community post",
    title: "AI Felt Impossible. Now I Make Full AI Videos Myself.",
    note: "AI se accurate results lena Hafiz Ramzan ke liye ek real challenge tha. Sir Saad ke simple teaching style ki wajah se Hafiz Ramzan ne character consistency, powerful scripting, voiceover aur end-to-end AI video banana khud seekh liya. Neeche wali video practice ke dauran banayi gayi.",
    quote: "Ab character consistency, powerful scripting, accurate voiceover aur end-to-end AI video creation khud handle kar raha hun.",
    tag: "Student Result",
    dateLabel: "2 days ago",
    highlightMetric: "End-to-End AI Video",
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
    handle: "Community post",
    title: "3 Modules In, and My Ideas Are Turning Into AI Videos",
    note: "Sadiq joined with a hundred questions about how AI videos even work. One simple piece of advice changed everything: finish every module, watch carefully and practice along. Now at Module 3, Sadiq is already turning ideas into real AI videos.",
    quote: "I never thought I'd learn to create AI videos… but look at what I made!",
    tag: "Student Result",
    dateLabel: "4 days ago",
    highlightMetric: "Module 3 Win",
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
    title: "“Boht Perfect Aur Easy Presentation Thi”",
    note: "Sirf do lectures ke baad is student ne mentor ko seedha WhatsApp kiya: pehle kabhi kuch sun-na acha nahi lagta tha, lekin ye lectures itni comfortable aur easy language mein hain ke boht maza aaya.",
    quote: "Abi may nay ap k 2 lectures sunay hain, boht hi maza aya. Boht perfect or easy to understand presentation thi.",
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
    title: "Client Loved Video #1, Then Ordered Video #2",
    note: "Hasaan ke client ko pehli AI video itni pasand aayi ke unhone dusri video ka order bhi de diya. Alhamdulillah, AI Hunar mein seekhi hui skill ab repeat client work la rahi hai.",
    quote: "Client ko 1st video inti pasand aai or aj Allah ky karam se 2nd video ka order diya client ny.",
    tag: "Client Work",
    dateLabel: "",
    highlightMetric: "Repeat Order",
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
    title: "First International Order, After Just 3 Modules",
    note: "Alhamdulillah! Sirf teen modules seekh kar aur practice karke Bushra ne apna pehla international order liya, aur course fee se double se zyada kama bhi liya. Unke alfaaz mein, ye sirf ek order nahi, is baat ka saboot hai ke khud par invest karna kaam karta hai.",
    quote: "I have already earned more than double the amount I invested in my course fee, after learning and practicing just three modules.",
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
    title: "Har Module, Asaan Zubaan Mein",
    note: "Babar Zafar ke mutabiq har module ki videos bohot asaan language mein samjhayi gayi hain. Unka verdict: Mashallah, zabardast learning course!",
    quote: "AI modules video ko bhot achi tarah asaan language mein samjhya hay. Mashallah!! Zaberdast learning course hai.",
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
    title: "Two Lectures In, Already Using Real AI Tools",
    note: "Allah Bachaya found the first two lectures clear, practical and genuinely enjoyable, and has already picked up several AI tools and techniques for real-world projects.",
    quote: "I've already learned several valuable AI tools and techniques that are directly applicable to real-world projects.",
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
    title: "Researched Everywhere. Chose AI Hunar.",
    note: "Jaffer ne enroll karne se pehle social media par khoob research ki. Ab Jaffer khush hain ke AI seekhne ke liye bilkul sahi jagah mil gayi.",
    quote: "After researching on social media, I am very happy that I am in the right place. Amazing knowledge for learning AI.",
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
    title: "“Best Teacher, Pure Soul”",
    note: "Muhammad Bilal ne pehle mentor ka copywriting course bhi liya tha. Unke mutabiq woh zyada mehenga tha, lekin is AI course mein us se kahin zyada mehnat ki gayi hai.",
    quote: "You are best teacher pure soul. Once again thank you so much sir for this.",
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
    title: "Alhamdulillah, First AI Ad Order Done!",
    note: "Naveed ne apna pehla paid AI ad order close kiya, aur mentor ki us support ka shukriya ada kiya jo WhatsApp par bhi milti rahi.",
    quote: "Alhamdulillah, I got my first AI ad order. I am grateful to you for your support and guidance even on WhatsApp.",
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
    title: "Even the LLM Lecture Was Easy",
    note: "Module 2 ka LLM lecture sunne mein technical lagta hai, lekin Ubaid ko ye informative aur samajhne mein bilkul asaan laga.",
    quote: "Module 2, Lecture 1 LLM was very informative and easy to understand. I really enjoyed the lecture and learned a lot from it.",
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
    title: "From Entertainment to Realistic AI Creations",
    note: "Pehle Tarique ke liye AI sirf entertainment tha. 4th lecture ki pehli video ke baad samajh aaya ke AI kitna realistic kaam kar sakta hai, aur phir bani pehli realistic AI creation.",
    quote: "Ab tk AI ko sirf entertainment k lye use kr rha tha… aaj AI ka thek se pta chla k ye kis hd tk realistic hoskti ha.",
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
    title: "“Bohat Faida Hua”",
    note: "Mohsan ne long-term plan liya, aur unke mutabiq bootcamp ka hissa ban kar bohot faida hua. Aage aur bhi dil se participate karne ka irada hai, InshaAllah.",
    quote: "AI Hunar AI boot mein hissa lainy sy mjhy bohat faida howa, ab or dill sy participate karain gai Insha Allah.",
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
    title: "A Mentor Who Lifts Everyone Up",
    note: "Ubaid noticed how the mentor keeps reminding students to support one another. As Ubaid puts it, the students should be the ones saying thank you, because they're learning so much from the guidance.",
    quote: "We are learning so much because of your guidance. In fact we should be the ones thanking you.",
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
    title: "Sirf 2 Din, Aur Har Lecture Mein Maza",
    note: "Adrish ne sirf do din pehle join kiya, aur har lecture mein maza aa raha hai. Bohot kuch aisa seekhne ko mil raha hai jo pehle pata hi nahi tha.",
    quote: "Har lecture me maza araha hy. Bht kch smjhaya jaraha hy jo aaj sy pehly mujhy pata tk nhi tha.",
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
    title: "“Worth Every Penny,” After Just 2 Modules",
    note: "Zahid ne 10 mein se sirf 2 modules dekhe hain, aur unke mutabiq ye saal ki best investment hai. Realistic aur effective teaching ne baqi course ke liye excitement aur barha di.",
    quote: "Even after going through just two out of the ten modules, I can confidently say that this investment was worth every penny.",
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
    title: "First Ad: An AI Model in a Real Office",
    note: "Rao Tarique ne apna pehla AI ad banaya, aur AI model ko apne cousin ke asli office mein place karke professional result nikala.",
    quote: "My first ad, in my cousin's office. I mean AI model in a real office!",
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
    title: "Online Buying Feels Risky. This Was Worth It.",
    note: "Eman admits buying anything online feels a little risky, but says this course is definitely worth it, and is excited to be part of the journey.",
    quote: "Buying something online always feels a little risky, but I think this course is definitely worth it.",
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
    title: "Teaching Style Itna Acha, Referrals Pakke",
    note: "Is student ko teaching style itna zabardast laga ke ab doosre students ko bhi AI Hunar refer karne ka irada hai.",
    quote: "Apki teaching style bhot zabardast ha. In sha Allah me or student refer krunga apki trff.",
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
    title: "Itni Detail Koi Nahi Batata",
    note: "Amara ke mutabiq guidance bohot achi hai, aur har cheez itni detail mein samjhayi jati hai jitni har koi nahi batata.",
    quote: "Bhttt acha guide kr rehy Saad, hr koi itna detail mein ni btata.",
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
    title: "Shukriya Aur Duaein, Sir Ke Liye",
    note: "Sadam ne mentor ka dil se shukriya ada kiya. Bootcamp se bohot kuch seekhne ko mil raha hai, aur unhone mentor ke liye sehat aur khushi ki dua ki.",
    quote: "Thanks sir. Allah apko sahat ata frmay, ap sy boht kuch seekhny ko mil rha hy.",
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
      "About 1 to 2 hours a day. At that pace you can finish all 12 modules (roughly 12 hours of lessons) in 10 days. It's fully self-paced, so you can go faster or slower whenever life gets busy.",
  },
  delivery: {
    question: "How will I get the course after I pay?",
    answer:
      "Once your payment is verified, you'll receive a Google Drive link on your email with all 12 recorded modules, plus your invite to the lifetime WhatsApp community.",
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
