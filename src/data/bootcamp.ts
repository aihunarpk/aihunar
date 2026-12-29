import { SITE_CONFIG } from "@/lib/site-config";

export interface ModuleAssignment {
  title: string;
  brief: string;
  steps: string[];
  submit: string;
}

export interface ModuleItem {
  code: string;
  title: string;
  lessons: string[];
  /** One assignment at the end of the module, shown under the heading "Assignment". */
  assignment?: ModuleAssignment;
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
    title: "Course Roadmap & Tools Setup",
    lessons: [
      "Lecture 1: Welcome to AI Hunar: meet your instructor and see the full 16-module roadmap",
      "Lecture 2: Tools Setup: every free account you need, step by step",
    ],
    assignment: {
      title: "Get Ready to Create",
      brief: "Have every tool and your course folder ready before Module 2 starts.",
      steps: [
        "Sign in with one Google account and open Google Flow, Gemini, ChatGPT and Claude on their free plans",
        "Make free accounts on ElevenLabs, CapCut and Canva",
        "Make a course folder in Google Drive with one subfolder for each module",
        "Write 3 lines: why you joined, which product you would love to make an ad for, and your goal for the 14 days",
      ],
      submit: "Post one screenshot of each account signed in, your folder and your 3 lines in the community group.",
    },
  },
  {
    code: "Module 02",
    title: "Best AI Tools for Each Task",
    lessons: [
      "Lecture 1: Best AI Video Tools: 10 tools, one prompt, one winner for ads",
      "Lecture 2: Best AI Image Tools: 10 tools, one product shot, one winner",
      "Lecture 3: Best AI Voice Tools: 8 tools, one Urdu script, the voice for your ads",
      "Lecture 4: Best AI Chat Tools: 8 chat tools, one ad task, your daily assistant",
    ],
    assignment: {
      title: "Your Own Tool Shootout",
      brief: "Run the class tests yourself and pick your own winning tool in each category.",
      steps: [
        "Run the video test prompt in 2 free video tools",
        "Run the product-shot test prompt in 2 free image tools",
        "Run the Roman Urdu voice script in 2 voice tools",
        "Run the ad-hook test prompt in 3 chat tools",
        "Score every result 1 to 5 on the scorecard and name your winner for video, image, voice and chat",
      ],
      submit: "Post your four filled scorecards and your results side by side. Hide the tool names and let the group guess.",
    },
  },
  {
    code: "Module 03",
    title: "AI Chat Tools & Prompting",
    lessons: [
      "Lecture 1: What Is an LLM, and How Does It Work? In plain Urdu, no maths, no coding",
      "Lecture 2: Make AI Work for You: personalise it, prompt it and research with it",
    ],
    assignment: {
      title: "Set Up Your AI",
      brief: "Turn your chat tool into an assistant that knows you and your work.",
      steps: [
        "Explain in 3 lines, in your own words, how an LLM writes an answer and why it can be wrong",
        "Add your custom instructions in your main chat tool",
        "Make one project for this course or for a client, with at least 2 files in it",
        "Turn one simple Urdu idea into a detailed image prompt with AI",
        "Make a NotebookLM notebook from 3 sources, then research one question and check the answer in 2 sources",
      ],
      submit: "Post a screenshot of your project or notebook, your image prompt and your checked research answer before Module 4.",
    },
  },
  {
    code: "Module 04",
    title: "Ads Fundamentals",
    lessons: [
      "Lecture 1: Plan Your Ad with AI: from product to a ready 40-second UGC script",
      "Lecture 2: Build Your Prompt Pack: every prompt your ad needs, in the right order",
    ],
    assignment: {
      title: "Your Complete Prompt Pack",
      brief: "Pick one real product and plan its full ad on paper, the way the Ronaq pack was built in class.",
      steps: [
        "Pick a real product you can photograph, then write its brief, buyer and creator with Prompts 1 and 2",
        "Keep 3 hooks that pass the 3-second test and write an 8-clip script that you read aloud and time",
        "Write the character sheet (C1 to C3), the product shots (P1 to P3) and one logo idea",
        "Write the room plate and all 8 scenes, each with keyframes and a video prompt",
        "Add the B-roll list and your editing notes",
      ],
      submit: "Put everything in one Google Doc and share the link in the community before Module 5.",
    },
  },
  {
    code: "Module 05",
    title: "AI Image Creation",
    lessons: [
      "Lecture 1: Top Image Models, for Free: find this month's best model and test it with one hard prompt",
      "Lecture 2: Real Skin, Real References: make people look real, then lock the face, product and room",
      "Lecture 3: Keyframes and Static Ads: every scene of your ad, plus images that sell on their own",
    ],
    assignment: {
      title: "All the Images for Your Ad",
      brief: "Turn your Module 4 prompt pack into real images.",
      steps: [
        "Run the stress-test prompt in your free tools, score the results and pick your main tool",
        "Make your references with real skin: C1 to C3, P1 to P3 and the empty room L1",
        "Make the keyframes for all 8 scenes",
        "Make 3 B-roll stills of the product",
        "Make 2 static ads: one 4:5 for the feed and one 9:16 for stories",
      ],
      submit: "Put every image in one Google Drive folder, named by scene (KF1.1, P1 and so on), and share the link before Module 6.",
    },
  },
  {
    code: "Module 06",
    title: "AI Video Creation",
    lessons: [
      "Lecture 1: From Still to Video: turn one approved image into a talking ad clip, free",
      "Lecture 2: Camera Moves and Real Motion: push-ins, orbits and handheld, with real faces, hands and fabric",
      "Lecture 3: Storyboard to Scenes: every clip your ad needs, with the same face, light and look",
    ],
    assignment: {
      title: "Every Scene of Your Ad",
      brief: "Bring all your Module 5 keyframes to life as video clips.",
      steps: [
        "Animate your Scene 1 still in 2 tools with the same timed prompt, score both and fix one problem",
        "Make 3 camera moves from one product still: push-in, orbit and handheld",
        "Write your shot list: every scene, frame, camera move and tool",
        "Make 2 takes of each talking scene and 1 of each B-roll shot",
        "Run the checklist and redo every clip that fails",
      ],
      submit: "Post a contact sheet of all your clips in order. Mark the one you like least and ask the group how to fix it.",
    },
  },
  {
    code: "Module 07",
    title: "AI Voice, Music & Lip-sync",
    lessons: [
      "Lecture 1: AI Voiceovers and Voice Cloning: a natural Urdu voiceover, and your own voice cloned the right way",
      "Lecture 2: Lip-sync and AI Presenters: make your character speak your exact script",
      "Lecture 3: Music, Sound and Safe Use: music and sound effects that fit, mixed right and safe for clients",
    ],
    assignment: {
      title: "All the Audio for Your Ad",
      brief: "Give your ad its voice, its presenter and its sound.",
      steps: [
        "Pick one voice for your character, test the hook in Roman Urdu and in Urdu script, then voice every scene",
        "Make Scene 1 talk with Route A (Flow) and Route B (your voice plus lip-sync), and keep the better one",
        "Make one music track that fits your product and 3 sound effects for your B-roll",
        "Do a quick mix and play it on your phone speaker",
        "Write down where each sound came from and whether you may use it for a client",
      ],
      submit: "Post your 30-second audio mix without picture, plus your talking Scene 1. Ask the group if every word is clear.",
    },
  },
  {
    code: "Module 08",
    title: "AI Video Editing",
    lessons: [
      "Lecture 1: AI Editing Tools: let AI do the slow editing jobs, like captions and clean-up",
      "Lecture 2: Edit with Claude Code and Remotion: describe the edit in plain words and AI builds it",
      "Lecture 3: Finish and Deliver in CapCut: pacing, sound, branding and export for every platform",
    ],
    assignment: {
      title: "Your First Finished Ad",
      brief: "Edit everything from Modules 4 to 7 into one complete ad, ready for a client.",
      steps: [
        "Do an AI pass: clips and voice in script order, a caption file from ElevenLabs Speech to Text, fixed to Roman Urdu",
        "Edit the full 30-second ad in CapCut in the order from Lecture 3",
        "Add captions, sound and an end card with one clear call to action",
        "Run the quality check and fix everything it finds",
        "Export two hook versions in 9:16 and one in 4:5, named properly",
      ],
      submit: "Post your finished ad. The group scores it on hook, clarity and call to action.",
    },
  },
  {
    code: "Module 09",
    title: "Reverse-Engineer Any Video",
    lessons: [
      "Break down winning videos: hook, shots, pacing and transitions",
      "Spot the AI tools behind any video",
      "Rebuild any style with your own idea: reference, prompt, output",
      "A trend-spotting system for TikTok, Instagram Reels and YouTube Shorts",
    ],
  },
  {
    code: "Module 10",
    title: "Get Clients, Get Paid",
    lessons: [
      "Package your skills and build a portfolio from your course projects",
      "Set up a Fiverr gig and an Upwork profile that sell your AI video services",
      "Find local brands with outreach scripts and DMs that get replies",
      "Price your work in dollars and deliver like a pro",
      "Receive international payments safely in Pakistan",
    ],
  },
  {
    code: "Module 11",
    title: "AI Influencers",
    lessons: [
      "Design a consistent AI persona: face, voice, wardrobe and niche",
      "Create photos and reels for your persona",
      "Grow the account with a simple content plan",
      "Earn from brand deals, UGC work and affiliate links",
    ],
  },
  {
    code: "Module 12",
    title: "Meta Ads Mastery",
    lessons: [
      "Set up Business Manager, the Pixel and your ad account",
      "Campaign structure: campaign, ad set and ad",
      "Targeting, budgets and testing creatives",
      "Read the results and scale the winners",
    ],
  },
  {
    code: "Module 13",
    title: "Google & TikTok Ads",
    lessons: [
      "Google Search and YouTube ads basics",
      "TikTok Ads Manager and Spark Ads",
      "Choose the right platform for each business",
      "Budgets that work for small businesses",
    ],
  },
  {
    code: "Module 14",
    title: "Final Project",
    lessons: [
      "Pick a real product or client brief",
      "Create the full AI ad yourself, from script to final edit",
      "Launch it with a real campaign",
      "Get feedback, polish it and earn your certificate",
    ],
  },
  {
    code: "Module 15",
    title: "AI Website Creation",
    lessons: [
      "AI website builders compared",
      "Landing pages for your ads and gigs",
      "A simple online store for Pakistani buyers",
      "Your own portfolio site to win clients",
    ],
  },
  {
    code: "Module 16",
    title: "Industry Ad Blueprints",
    lessons: [
      "Complete ad builds for perfume, shoes, clothing, skincare, food and more",
      "Every script, storyboard and prompt used, ready to follow",
      "Images, clips and project files to download and adapt for your clients",
      "New industries added regularly, free for you",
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
    tag: "Day 1–4",
    stepNumber: "01",
    title: "Build the Base",
    description: "Set up your tools, master prompting and learn why ads work. Modules 1 to 4.",
  },
  {
    tag: "Day 5–9",
    stepNumber: "02",
    title: "Make Your First Ad",
    description: "Create the images, video, voice and final AI edit of one complete ad. Modules 5 to 9.",
  },
  {
    tag: "Day 10–12",
    stepNumber: "03",
    title: "Land a Client",
    description: "Go live on Fiverr and Upwork, reach local brands and run paid ads. Modules 10 to 13.",
  },
  {
    tag: "Day 13–14",
    stepNumber: "04",
    title: "Launch & Grow",
    description: "Launch your final project, build your website and use ready-made industry ad blueprints. Target: $1K–$5K a month.",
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
      "About 1 to 2 hours a day. At that pace you can finish all 16 modules in 14 days. It's fully self-paced, so you can go faster or slower whenever life gets busy.",
  },
  delivery: {
    question: "How will I get the course after I pay?",
    answer:
      "Once your payment is verified, you'll receive a Google Drive link on your email with all 16 recorded modules, plus your invite to the lifetime WhatsApp community.",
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
      "EasyPaisa, right in the join form on our home page. If you would rather use JazzCash or a bank transfer to our Allied Bank account, those details are on the Enroll page. Either way, you send the fee and upload your payment screenshot. No credit card or international account needed.",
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

export const TRAINING_FAQS: FaqItem[] = [
  FAQ.beginner,
  FAQ.laptop,
  FAQ.urdu,
  FAQ.recorded,
  FAQ.delivery,
  FAQ.toolCosts,
  FAQ.refund,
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
