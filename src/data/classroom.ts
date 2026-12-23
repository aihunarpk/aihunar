/**
 * Public preview of the Skool classroom, shown on /classroom.
 * Titles and descriptions only: no video links, files or full assignments here.
 */
export interface ClassroomLesson {
  title: string;
  kind: "video" | "assignment" | "text";
  intro: string;
  points: string[];
  /** Practice task at the end of the lesson. */
  practice?: string;
  /** Real video length, set only when the video is on Skool. */
  duration?: string;
}

export interface ClassroomModule {
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  cover: string;
  lessons: ClassroomLesson[];
}

export const CLASSROOM: ClassroomModule[] = [
  {
    "number": 1,
    "slug": "start-here",
    "title": "Start Here",
    "subtitle": "(Roadmap & Tools Setup)",
    "cover": "/classroom/module-01.webp",
    "lessons": [
      {
        "title": "Read This First: Rules",
        "kind": "text",
        "intro": "Welcome to AI Hunar Bootcamp! Follow the modules in order, starting with Module 1.",
        "points": [
          "Watch one lesson, then do its practice task the same day.",
          "Click the tick icon after each lesson to track your progress.",
          "Stuck? Post in Questions & Help in the Community tab.",
          "Share your finished work in Student Work to get feedback."
        ]
      },
      {
        "title": "1.1 Welcome to AI Hunar: Meet Your Instructor",
        "kind": "video",
        "intro": "Meet your instructor, watch a real AI ad being made live, and see exactly what you will be able to build in the next 14 days.",
        "points": [
          "Who is teaching you: Haris Khan Afridi, 8+ years in digital marketing, 1 crore+ PKR earned on Fiverr, and 4 running businesses",
          "Live demo: a UGC-style skincare ad made with AI, and why a quick one-line prompt is not enough",
          "What makes an AI video look professional: the same product, the same model and the same setting in every scene",
          "Everything you will learn: free AI tools, prompting, AI images, voice cloning, AI video, editing, ads and websites",
          "How this course is different: you learn every step of the full system, not just a tour of tools",
          "Creator or consumer: the one decision that decides whether this course works for you"
        ],
        "duration": "13:53"
      },
      {
        "title": "1.2 Course Roadmap Part 1: Tools, Prompts & Images",
        "kind": "video",
        "intro": "A quick walk through the first half of the bootcamp, from choosing the right free AI tools to making realistic AI images.",
        "points": [
          "Why this whole course runs on free tools, and when a paid tool is worth it for a big client project",
          "How to brief AI like you brief a tailor: give every detail, in the right order",
          "The best tool for each job: AI video, AI images, AI voice in English and Urdu, and chat (ChatGPT, Claude or Gemini)",
          "Large language models (LLMs) explained in simple words, and how to set up and use ChatGPT, Claude and Gemini",
          "Ad fundamentals: hooks, choosing the right model for your audience, and why every detail in an ad is planned",
          "Image creation: realistic images and consistent models made with free tools, then the step into AI video"
        ],
        "duration": "7:24"
      },
      {
        "title": "1.3 Course Roadmap Part 2: Video, Ads & Clients",
        "kind": "video",
        "intro": "The second half of the bootcamp: realistic AI video, editing, ads, getting paid clients, and the final project that earns your certificate.",
        "points": [
          "Realistic motion: natural faces, hands and cloth, and keeping fabric the same from scene to scene",
          "Voice and lip sync: making the words and the mouth move together",
          "AI video editing: a full professional edit in 1 to 2 hours instead of 5 to 6",
          "Reverse engineering: breaking down a winning ad and recreating it even better",
          "Clients and pricing: how to find clients, work with them and set your price",
          "AI influencers: creating a consistent virtual influencer, growing the account and monetising it",
          "Meta ads: making ad images and videos for your own product or for a client",
          "Final project: a full product campaign (images, video and edit) with feedback, a personal guide and a certificate",
          "AI website creation: a professional website in just 10 to 15 minutes"
        ],
        "duration": "9:10"
      },
      {
        "title": "Module 1 Assignment: AI Creator Starter Brief",
        "kind": "assignment",
        "intro": "Time to put Module 1 into practice. In this assignment you will choose the product you will work on for the whole course, set up your free AI tools, test them with a real ad prompt, break down a winning ad, and plan your next 14 days.",
        "points": []
      }
    ]
  },
  {
    "number": 2,
    "slug": "best-ai-tools",
    "title": "Best AI Tools",
    "subtitle": "(Tested Side by Side)",
    "cover": "/classroom/module-02.webp",
    "lessons": [
      {
        "title": "2.1 Best AI Video Tools, Tested",
        "kind": "video",
        "intro": "Ten AI video tools, one prompt, one winner for your ads.",
        "points": [
          "The 10 video tools worth knowing: Google Flow (Gemini Omni and Veo), PixVerse, Kling, Wan, Seedance, Grok Imagine, Sora, Runway, Hailuo and Pika",
          "What the two blind-vote leaderboards (Arena and Artificial Analysis) say, and why they disagree",
          "All-in-one platforms (Higgsfield, OpenArt, Krea, Magnific) and when buying direct is cheaper",
          "Six things to check before you pay: free credits, watermarks, short clips, built-in sound, expiring credits and commercial use"
        ],
        "duration": "28:42"
      },
      {
        "title": "2.2 Best AI Image Tools, Tested",
        "kind": "video",
        "intro": "Ten AI image tools, one product shot. Which one makes ads that look like real photos?",
        "points": [
          "The 10 image tools worth knowing: ChatGPT Images, Nano Banana (Gemini), Seedream, Grok Imagine, Microsoft MAI-Image, Ideogram, FLUX, Reve, Midjourney and Adobe Firefly",
          "What the leaderboards say: this time they agree, with OpenAI first, then Microsoft and Google",
          "Why you start with free tools (ChatGPT, Gemini, Copilot) and when a platform like Higgsfield or Krea is worth it",
          "Six checks for every image: the right size (1:1, 4:5, 9:16, 16:9), spelling of text and prices, same face and product with reference images, edit instead of restart, resolution for print, and rights for client work",
          "The chai dhaba stress-test prompt that shows which tool follows details best"
        ],
        "duration": "11:47"
      },
      {
        "title": "2.3 Best AI Voice Tools for Urdu Ads",
        "kind": "video",
        "intro": "Eight voice tools, one Urdu script. Find the most human voice for your ads.",
        "points": [
          "The 8 voice tools worth knowing: ElevenLabs, Higgsfield Audio, Fish Audio, Cartesia, Qwen TTS, MiniMax Audio, Gemini TTS and CapCut",
          "The Speech Arena: who sounds most human in blind votes, and what each costs per 1M characters (similar quality, up to 5x price difference)",
          "All-in-one options: ElevenLabs, OpenArt and Krea for voice, lip-sync, music and sound effects",
          "Our live test with one Roman Urdu perfume script, scored on sounds human, Urdu, emotion, cloning and value",
          "Six checks for every voice tool: test Urdu first, emotion and pauses, clone only with permission, how you pay, commercial rights, and exporting clean WAV or MP3"
        ],
        "duration": "11:36"
      },
      {
        "title": "2.4 Best AI Chat Tools, Tested",
        "kind": "video",
        "intro": "Eight chat tools, one ad task. Find the daily assistant that writes your ads best.",
        "points": [
          "The 8 chat tools worth knowing: ChatGPT, Claude, Gemini, Meta AI, Grok, DeepSeek, Perplexity and Microsoft Copilot",
          "Two ways to rank chat AI: blind votes on Arena vs hard-test scores on the Intelligence Index, and why they pick different winners",
          "Poe, OpenRouter and Arena: many models in one place, and why free plans side by side come first",
          "Our live test: 3 Roman Urdu Instagram hooks for a Lahore shoe brand, scored on writing, Roman Urdu, ideas, following the brief and value",
          "Six checks for every chat tool: free plan limits, live web search with sources, long files, Roman Urdu quality, memory and projects, and keeping client data safe"
        ],
        "duration": "11:41"
      },
      {
        "title": "Module 2 Assignment: The AI Tool Shootout",
        "kind": "assignment",
        "intro": "Time to run your own shootout. You will finish with 4 scorecards, 4 winning outputs for your product, and one AI Toolkit Card you will use for the rest of the course.",
        "points": []
      }
    ]
  },
  {
    "number": 3,
    "slug": "ai-chat-prompting",
    "title": "AI Chat & Prompting",
    "subtitle": "(In Plain Urdu)",
    "cover": "/classroom/module-03.webp",
    "lessons": [
      {
        "title": "3.1 What Is an LLM? How AI Chat Really Works",
        "kind": "video",
        "intro": "What ChatGPT, Claude and Gemini really are, and how they write an answer. Plain Urdu, no maths, no coding.",
        "points": [
          "LLM = Large Language Model: it read a huge library of text and learned the patterns. It does not copy and paste from the internet",
          "The core trick: it predicts the next word again and again (\"Chai ke saath ___\")",
          "Tokens: how AI reads text in small pieces, and why Urdu and long chats use up your limits faster",
          "Myth vs reality: it runs on maths, not a brain, and searches the web only when web search is on",
          "Why more context gives better answers (the chapli kebab caption example)",
          "Hallucination: why AI can be confidently wrong, and how to check numbers, names and sources",
          "Why very long chats forget the start, what an LLM does best for a creator, and five safety rules"
        ],
        "duration": "25:28"
      },
      {
        "title": "3.2 Make AI Work for You: Prompt & Research",
        "kind": "video",
        "intro": "Turn AI from a stranger into an assistant who knows you. Personalize it, prompt it properly, and research with it.",
        "points": [
          "Four ways to personalize AI: custom instructions, memory, projects and your own bot",
          "One project for every client in 4 steps: create it, add files, add instructions, chat inside it",
          "The tailor idea: weak vs strong prompts, and why specific prompts get specific results",
          "Fixing bad results with exact feedback instead of regenerating (and saving credits)",
          "The prompt-writer workflow: describe your idea in simple Urdu, and let AI write a detailed English prompt for image, video or voice tools",
          "NotebookLM: answers only from your own sources, with citations, plus Audio Overviews, mind maps, flashcards and slides",
          "Research tools (Deep Research, Perplexity, upload and analyse) and the 2-source fact-check rule"
        ],
        "duration": "18:27"
      },
      {
        "title": "Module 3 Assignment: Build Your AI Assistant",
        "kind": "assignment",
        "intro": "Time to put Module 3 into practice. You will prove you understand how AI thinks, catch it when it is confidently wrong, and set up a chat assistant that already knows your product, your buyer and your tone.",
        "points": []
      }
    ]
  },
  {
    "number": 4,
    "slug": "ads-fundamentals",
    "title": "Ads Fundamentals",
    "subtitle": "(Why People Stop, Watch & Buy)",
    "cover": "/classroom/module-04.webp",
    "lessons": [
      {
        "title": "4.1 Plan Your Ad with AI: Brief, Hooks & Script",
        "kind": "video",
        "intro": "From a product to a ready 40-second UGC script, with one real example all the way through: the Ronaq perfume ad.",
        "points": [
          "The four drivers every selling ad needs: problem, desire, proof and offer, and how all four appear in the Ronaq ad",
          "The 5-part prompt formula used in every ad prompt: role, context, task, format and avoid",
          "Prompt 1: break down any competitor ad from Meta Ad Library or TikTok Creative Center (learn why it works, never copy it)",
          "Eight hook formulas in Roman Urdu, and a weak vs strong opening side by side",
          "Prompt 3: get 20 hooks from AI in one go and keep the best 3",
          "How to write scripts for AI video: 5-second clips, 10 to 12 words each, fast with no pauses, speech from frame one, and the full 8-clip Ronaq script"
        ],
        "duration": "32:05"
      },
      {
        "title": "4.2 Build Your Prompt Pack: Every Prompt You Need",
        "kind": "video",
        "intro": "Every prompt your ad needs, in the right order. We walk through the full Ronaq prompt pack, step by step.",
        "points": [
          "The order of work: character sheet, product shots, room plate, scenes, then B-roll and editing",
          "C1 character sheet: writing Mahnoor once, in full, and the \"not a model\" line that keeps her looking real",
          "P1 product reference: shape, cap, label (spell the brand letter by letter), light and lens",
          "Three logo directions, and why the logo is always added in the editor, never by the video model",
          "L1 room plate: the empty set, made once and reused in every keyframe",
          "One scene = keyframes + a video prompt, and the six parts of a video prompt: frame, dialogue, delivery, action, audio and avoid",
          "B-roll cutaways that make the ad look premium, and five editing rules: J-cuts, colour grade, low music, Roman Urdu captions and logo placement"
        ],
        "duration": "43:04"
      },
      {
        "title": "Module 4 Assignment: Your Complete Prompt Pack",
        "kind": "assignment",
        "intro": "Time to plan a real ad, start to finish. You will build a complete prompt pack for a 40-second UGC ad for a real product, from competitor research to the last B-roll shot, exactly like the Ronaq pack.",
        "points": []
      }
    ]
  },
  {
    "number": 5,
    "slug": "ai-images",
    "title": "AI Images",
    "subtitle": "(That Look Like Real Photos)",
    "cover": "/classroom/module-05.webp",
    "lessons": [
      {
        "title": "5.1 Ultra-Realistic Portraits",
        "kind": "video",
        "intro": "Create people who look like real photos.",
        "points": [
          "Prompting for natural skin, light and expression",
          "Camera, lens and lighting words that help",
          "Fixing the plastic AI look"
        ],
        "practice": "Create three portraits of one person in different light."
      },
      {
        "title": "5.2 Character Consistency",
        "kind": "video",
        "intro": "Keep the exact same face in every scene.",
        "points": [
          "Making a clean reference image",
          "Using the reference in new scenes and outfits",
          "Fixing a face that starts to change"
        ],
        "practice": "Put one character in four different scenes."
      },
      {
        "title": "5.3 AI Product Photography",
        "kind": "video",
        "intro": "Studio-style product shots from your own room.",
        "points": [
          "Taking a clean phone photo of your product",
          "Perfume, skincare and fashion setups",
          "Keeping the label, shape and colour correct"
        ],
        "practice": "Create three product shots of one real product."
      },
      {
        "title": "5.4 Brand Kit & Static Ads",
        "kind": "video",
        "intro": "Make ads that look like one brand in every size.",
        "points": [
          "Choosing colours, fonts and style",
          "Designing a scroll-stopping static ad",
          "Sizes for feed, story and banner"
        ],
        "practice": "Make one static ad in three sizes."
      }
    ]
  },
  {
    "number": 6,
    "slug": "ai-video-generation",
    "title": "AI Video Generation",
    "subtitle": "(Full Production, Zero Crew)",
    "cover": "/classroom/module-06.webp",
    "lessons": [
      {
        "title": "6.1 Image-to-Video",
        "kind": "video",
        "intro": "Bring your product and model shots to life.",
        "points": [
          "Choosing the right start image",
          "Writing a simple motion prompt",
          "Picking the best take"
        ],
        "practice": "Turn two of your images into short clips."
      },
      {
        "title": "6.2 Camera Moves",
        "kind": "video",
        "intro": "Direct your shots like a film crew.",
        "points": [
          "Push-ins and pans",
          "Orbits and tracking shots",
          "Matching the move to the feeling of the scene"
        ],
        "practice": "Create one scene with three different camera moves."
      },
      {
        "title": "6.3 Realistic Faces, Hands, Cloth",
        "kind": "video",
        "intro": "Make movement look natural.",
        "points": [
          "Small, slow movement for faces",
          "Common hand problems and how to fix them",
          "Hair and fabric that move naturally"
        ],
        "practice": "Find one clip with a mistake and make a better version."
      },
      {
        "title": "6.4 Turn Storyboard Into Clips",
        "kind": "video",
        "intro": "Create every scene of your ad.",
        "points": [
          "Working scene by scene from your storyboard",
          "Keeping character, product and light the same",
          "Naming and saving clips for editing"
        ],
        "practice": "Generate all the clips for your Module 4 storyboard."
      }
    ]
  },
  {
    "number": 7,
    "slug": "ai-voice-music",
    "title": "AI Voice & Music",
    "subtitle": "(Studio Sound, No Mic Needed)",
    "cover": "/classroom/module-07.webp",
    "lessons": [
      {
        "title": "7.1 Natural Voiceovers",
        "kind": "video",
        "intro": "Voiceovers in English, Urdu and Roman Urdu.",
        "points": [
          "Choosing a voice that fits the brand",
          "Pauses, emotion and speed",
          "Fixing Urdu pronunciation"
        ],
        "practice": "Record your ad script in two different voices."
      },
      {
        "title": "7.2 Voice Cloning, the Right Way",
        "kind": "video",
        "intro": "Clone a voice safely and legally.",
        "points": [
          "Recording a clean voice sample",
          "Only clone your own voice, or one you have written permission for",
          "Where to use a cloned voice and where not to"
        ],
        "practice": "Make a clean 1-minute recording of your own voice."
      },
      {
        "title": "7.3 Lip-sync Any Character",
        "kind": "video",
        "intro": "Match lips to any script.",
        "points": [
          "Best face angle and image for lip-sync",
          "Matching the audio with the video",
          "Fixing lips that look off"
        ],
        "practice": "Make a 10-second talking clip of your character."
      },
      {
        "title": "7.4 UGC Ads With AI Presenters",
        "kind": "video",
        "intro": "Create friendly, real-looking talking ads.",
        "points": [
          "Writing a script that sounds like normal speech",
          "Choosing presenter, background and framing",
          "Staying honest: no fake reviews or fake customers"
        ],
        "practice": "Create one 20-second UGC-style ad."
      },
      {
        "title": "7.5 Music, Effects & Copyright",
        "kind": "video",
        "intro": "Use sound safely in client work.",
        "points": [
          "Choosing music that fits the mood",
          "Adding simple sound effects",
          "Licence rules to check before client work"
        ],
        "practice": "Add music and two sound effects to your ad, and save the licence details."
      }
    ]
  },
  {
    "number": 8,
    "slug": "ai-video-editing",
    "title": "AI Video Editing",
    "subtitle": "(Raw Clips to Ads That Sell)",
    "cover": "/classroom/module-08.webp",
    "lessons": [
      {
        "title": "8.1 AI Tools: Cut, Caption, B-roll",
        "kind": "video",
        "intro": "Let AI do the slow editing work.",
        "points": [
          "Auto-cutting silence and mistakes",
          "Automatic captions",
          "Adding b-roll that matches the words"
        ],
        "practice": "Edit one raw clip with an AI editing tool."
      },
      {
        "title": "8.2 Editing With Claude",
        "kind": "video",
        "intro": "Describe the video in words and let AI build it.",
        "points": [
          "Explaining your video clearly, scene by scene",
          "Asking for changes one at a time",
          "When to use this and when to edit by hand"
        ],
        "practice": "Build one short video from a written description."
      },
      {
        "title": "8.3 Pro Editing in CapCut",
        "kind": "video",
        "intro": "Edit with rhythm and style.",
        "points": [
          "Pacing and cutting on the beat",
          "Keyframes and transitions",
          "Colour that looks the same in every clip"
        ],
        "practice": "Edit a 15-second video with at least two keyframes."
      },
      {
        "title": "8.4 Captions, Sound & Export",
        "kind": "video",
        "intro": "Finish the video for every platform.",
        "points": [
          "Captions that are easy to read on a phone",
          "Balancing voice, music and effects",
          "Export settings for Reels, TikTok and YouTube"
        ],
        "practice": "Export one video in vertical and square sizes."
      },
      {
        "title": "8.5 Finish Your First AI Ad",
        "kind": "video",
        "intro": "Put everything together, start to finish.",
        "points": [
          "Joining your clips, voice and music",
          "A final check: hook, story, offer, captions",
          "Getting feedback and fixing the weak parts"
        ],
        "practice": "Post your first complete AI ad in Student Work."
      }
    ]
  },
  {
    "number": 9,
    "slug": "viral-video-breakdown",
    "title": "Viral Video Breakdown",
    "subtitle": "(Rebuild Any Style, Shot by Shot)",
    "cover": "/classroom/module-09.webp",
    "lessons": [
      {
        "title": "9.1 Break Down a Winning Video",
        "kind": "video",
        "intro": "Learn why a video works, shot by shot.",
        "points": [
          "Studying the hook",
          "Counting shots and timing",
          "Noting pacing and transitions"
        ],
        "practice": "Make a shot list for one viral video."
      },
      {
        "title": "9.2 Spot the AI Tools Used",
        "kind": "video",
        "intro": "Work out how a video was made.",
        "points": [
          "Clues in faces, motion and voice",
          "Matching a look with the tools you know",
          "Testing your guess"
        ],
        "practice": "Pick one AI video and write which tools you think were used."
      },
      {
        "title": "9.3 Rebuild a Style, Your Idea",
        "kind": "video",
        "intro": "Reference, prompt, output: make it your own.",
        "points": [
          "Taking the structure, not the content",
          "Writing prompts from a reference",
          "Changing product, story and character"
        ],
        "practice": "Remake one style with your own product and idea."
      },
      {
        "title": "9.4 Your Trend-Spotting System",
        "kind": "video",
        "intro": "Find trends early on TikTok, Reels and Shorts.",
        "points": [
          "Where to look every day",
          "Saving and sorting ideas",
          "Choosing which trends fit your niche"
        ],
        "practice": "Save ten trending videos and choose one to make this week."
      }
    ]
  },
  {
    "number": 10,
    "slug": "get-clients-get-paid",
    "title": "Get Clients, Get Paid",
    "subtitle": "(Fiverr, Upwork & Local Brands)",
    "cover": "/classroom/module-10.webp",
    "lessons": [
      {
        "title": "10.1 Build Your Portfolio",
        "kind": "video",
        "intro": "Turn your course projects into a service.",
        "points": [
          "Choosing one clear service to sell",
          "Picking your best three to five projects",
          "Showing the work simply and clearly"
        ],
        "practice": "Create your portfolio with at least three projects."
      },
      {
        "title": "10.2 Fiverr Gig & Upwork Profile",
        "kind": "video",
        "intro": "Set up profiles that sell your AI video service.",
        "points": [
          "Title, keywords and packages for a Fiverr gig",
          "A strong Upwork profile and first proposal",
          "Samples and images that get clicks"
        ],
        "practice": "Publish one gig or complete one profile."
      },
      {
        "title": "10.3 Find Local Brands",
        "kind": "video",
        "intro": "Outreach scripts and DMs that get replies.",
        "points": [
          "Making a list of brands that need better ads",
          "Writing a short, personal message",
          "Following up politely"
        ],
        "practice": "Send a personal message to five local brands."
      },
      {
        "title": "10.4 Pricing & Delivery",
        "kind": "video",
        "intro": "Price in dollars and deliver like a pro.",
        "points": [
          "Simple packages and what each one includes",
          "Agreeing on revisions and deadlines before you start",
          "Delivering files neatly and asking for a review"
        ],
        "practice": "Write your three packages with prices."
      },
      {
        "title": "10.5 Receive Payments",
        "kind": "video",
        "intro": "Get international payments safely in Pakistan.",
        "points": [
          "Common ways to receive money from abroad",
          "Fees and exchange rates to check first",
          "Avoiding payment scams"
        ],
        "practice": "Choose one payment method and complete the setup yourself."
      }
    ]
  },
  {
    "number": 11,
    "slug": "ai-influencers",
    "title": "AI Influencers",
    "subtitle": "(& Faceless Content)",
    "cover": "/classroom/module-11.webp",
    "lessons": [
      {
        "title": "11.1 Design Your AI Persona",
        "kind": "video",
        "intro": "Face, voice, wardrobe and niche.",
        "points": [
          "Choosing a niche people already follow",
          "Creating an original face and style",
          "Writing a simple persona sheet"
        ],
        "practice": "Create a one-page persona sheet with five images."
      },
      {
        "title": "11.2 Photos & Reels",
        "kind": "video",
        "intro": "Create content for your persona.",
        "points": [
          "Keeping the same face in photos",
          "Turning photos into reels",
          "Adding voice and captions"
        ],
        "practice": "Make three photos and one reel."
      },
      {
        "title": "11.3 Grow With a Content Plan",
        "kind": "video",
        "intro": "Build the account with a simple plan.",
        "points": [
          "Content types that repeat every week",
          "Making content in batches",
          "Reading basic numbers and improving"
        ],
        "practice": "Write a 7-day content plan."
      },
      {
        "title": "11.4 Earn From Your Account",
        "kind": "video",
        "intro": "Brand deals, UGC work and affiliate links.",
        "points": [
          "What brands look for",
          "Simple rates and a media kit",
          "Clearly labelling ads and AI-made content"
        ],
        "practice": "Write one brand pitch message."
      }
    ]
  },
  {
    "number": 12,
    "slug": "meta-ads-mastery",
    "title": "Meta Ads Mastery",
    "subtitle": "(Facebook & Instagram Ads)",
    "cover": "/classroom/module-12.webp",
    "lessons": [
      {
        "title": "12.1 Business Manager & Pixel",
        "kind": "video",
        "intro": "Set up everything before you spend.",
        "points": [
          "Business Manager and ad account setup",
          "Installing the Pixel and checking it works",
          "Keeping your ad account safe"
        ],
        "practice": "Complete your setup using the lesson checklist."
      },
      {
        "title": "12.2 Campaign, Ad Set & Ad",
        "kind": "video",
        "intro": "Understand the structure of every campaign.",
        "points": [
          "What you decide at each level",
          "Choosing the right objective",
          "Clear names for campaigns"
        ],
        "practice": "Build one draft campaign. Do not publish it yet."
      },
      {
        "title": "12.3 Targeting, Budget, Testing",
        "kind": "video",
        "intro": "Reach the right people and test creatives.",
        "points": [
          "Broad and interest targeting",
          "Setting a small test budget",
          "Testing one change at a time"
        ],
        "practice": "Plan a test with three different hooks."
      },
      {
        "title": "12.4 Read Results & Scale",
        "kind": "video",
        "intro": "Know what to stop and what to grow.",
        "points": [
          "CTR, CPC, CPA and ROAS in simple words",
          "When an ad has enough data",
          "Scaling slowly without breaking results"
        ],
        "practice": "Read one report and write what you would change."
      }
    ]
  },
  {
    "number": 13,
    "slug": "google-tiktok-ads",
    "title": "Google & TikTok Ads",
    "subtitle": "(Right Platform, Smart Budget)",
    "cover": "/classroom/module-13.webp",
    "lessons": [
      {
        "title": "13.1 Google Search & YouTube Ads",
        "kind": "video",
        "intro": "The basics of both ad types.",
        "points": [
          "How keywords and search intent work",
          "Writing a simple search ad",
          "YouTube ad formats and first seconds"
        ],
        "practice": "Write one search ad and ten keywords."
      },
      {
        "title": "13.2 TikTok Ads & Spark Ads",
        "kind": "video",
        "intro": "Run ads that feel like TikToks.",
        "points": [
          "A tour of TikTok Ads Manager",
          "What Spark Ads are and when to use them",
          "Creative that fits the platform"
        ],
        "practice": "Plan one Spark Ad from an existing video."
      },
      {
        "title": "13.3 Choose the Right Platform",
        "kind": "video",
        "intro": "Match the platform to the business.",
        "points": [
          "Search demand or impulse buying",
          "Where the customer spends time",
          "Testing one platform before adding another"
        ],
        "practice": "Pick a platform for three different businesses and explain why."
      },
      {
        "title": "13.4 Small Business Budgets",
        "kind": "video",
        "intro": "Budgets that small businesses can afford.",
        "points": [
          "Setting a daily test budget",
          "Splitting budget between testing and winners",
          "Knowing the break-even cost per order"
        ],
        "practice": "Calculate the break-even cost per order for one product."
      }
    ]
  },
  {
    "number": 14,
    "slug": "final-project",
    "title": "Final Project",
    "subtitle": "(Your Own Ad, Live)",
    "cover": "/classroom/module-14.webp",
    "lessons": [
      {
        "title": "14.1 Pick Product or Client",
        "kind": "video",
        "intro": "Choose a real product or client brief.",
        "points": [
          "Choosing a project you can finish",
          "Writing a short, clear brief",
          "Setting your goal and deadline"
        ],
        "practice": "Post your brief in Student Work."
      },
      {
        "title": "14.2 Create Your Full AI Ad",
        "kind": "video",
        "intro": "Make the whole ad yourself.",
        "points": [
          "Script and storyboard",
          "Images, clips and voice",
          "Final edit and quality check"
        ],
        "practice": "Finish your ad and export it for your platform."
      },
      {
        "title": "14.3 Launch a Real Campaign",
        "kind": "video",
        "intro": "Put your ad live.",
        "points": [
          "Final checks before you publish",
          "Starting with a small budget",
          "What to watch in the first days"
        ],
        "practice": "Launch your campaign and save a screenshot of the results."
      },
      {
        "title": "14.4 Feedback & Certificate",
        "kind": "video",
        "intro": "Polish your project and complete the course.",
        "points": [
          "How to ask for useful feedback",
          "Improving your ad with that feedback",
          "Submitting your project for your certificate"
        ],
        "practice": "Submit your final ad and results in Student Work."
      }
    ]
  },
  {
    "number": 15,
    "slug": "ai-websites",
    "title": "AI Websites",
    "subtitle": "(No Coding)",
    "cover": "/classroom/module-15.webp",
    "lessons": [
      {
        "title": "15.1 Website Builders Compared",
        "kind": "video",
        "intro": "Find the right AI website builder.",
        "points": [
          "Ease of use, design and price",
          "Free plans and custom domains",
          "Which builder fits which job"
        ],
        "practice": "Try one builder and make a simple test page."
      },
      {
        "title": "15.2 Landing Pages",
        "kind": "video",
        "intro": "Pages that match your ads and gigs.",
        "points": [
          "The parts of a good landing page",
          "Matching the page with the ad",
          "Making it fast and clear on mobile"
        ],
        "practice": "Build one landing page for your product."
      },
      {
        "title": "15.3 A Simple Online Store",
        "kind": "video",
        "intro": "A store for Pakistani buyers.",
        "points": [
          "Product pages that answer questions",
          "Cash on delivery and order forms",
          "Delivery, returns and contact details"
        ],
        "practice": "Set up a test store with three products."
      },
      {
        "title": "15.4 Your Portfolio Site",
        "kind": "video",
        "intro": "A site that helps you win clients.",
        "points": [
          "What to show first",
          "Adding projects, services and contact",
          "Sharing it on your gigs and messages"
        ],
        "practice": "Publish your portfolio and share the link in Student Work."
      }
    ]
  },
  {
    "number": 16,
    "slug": "industry-ad-blueprints",
    "title": "Industry Ad Blueprints",
    "subtitle": "(Ready-Made Ads for Every Industry)",
    "cover": "/classroom/module-16.webp",
    "lessons": [
      {
        "title": "16.1 Perfume Ad Blueprint",
        "kind": "video",
        "intro": "A complete perfume ad build.",
        "points": [
          "Script and storyboard",
          "Image and video prompts",
          "Final edit and how to adapt it"
        ],
        "practice": "Adapt this blueprint for a different perfume brand."
      },
      {
        "title": "16.2 Shoes Ad Blueprint",
        "kind": "video",
        "intro": "A complete shoes ad build.",
        "points": [
          "Script and storyboard",
          "Image and video prompts",
          "Final edit and how to adapt it"
        ],
        "practice": "Adapt this blueprint for a local shoe brand."
      },
      {
        "title": "16.3 Clothing Ad Blueprint",
        "kind": "video",
        "intro": "A complete clothing ad build.",
        "points": [
          "Script and storyboard",
          "Image and video prompts",
          "Final edit and how to adapt it"
        ],
        "practice": "Adapt this blueprint for one outfit or collection."
      },
      {
        "title": "16.4 Skincare Ad Blueprint",
        "kind": "video",
        "intro": "A complete skincare ad build.",
        "points": [
          "Script and storyboard",
          "Image and video prompts",
          "Final edit and claims to avoid"
        ],
        "practice": "Adapt this blueprint for one skincare product, with honest claims only."
      },
      {
        "title": "16.5 Food Ad Blueprint",
        "kind": "video",
        "intro": "A complete food ad build.",
        "points": [
          "Script and storyboard",
          "Image and video prompts",
          "Final edit and how to adapt it"
        ],
        "practice": "Adapt this blueprint for a restaurant or food brand near you."
      }
    ]
  }
];
