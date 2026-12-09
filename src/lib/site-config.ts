export const SITE_CONFIG = {
  brandName: "AI Hunar",
  bootcampName: "AI Hunar Bootcamp",
  tagline: "Pakistan's Top AI Creative Training",
  copyrightYear: 2026,

  // Scarcity & Cohort Numbers
  slotsFilled: 6539,
  slotsTotal: 7000,

  // Pricing
  pricePkr: 2900,
  pricePkrFormatted: "Rs. 2,900",
  pricePkrCode: "PKR 2,900",
  originalPricePkrFormatted: "Rs. 7,999",
  discountLabel: "63% OFF",
  nextPricePkrFormatted: "PKR 9,000",
  priceUsdFormatted: "$10",

  // Support & Community (replace with your live numbers & links)
  whatsappSupportNumber: "+923000000000",
  whatsappVerifyPhone: "923000000000",
  whatsappDisplayPhone: "0300-0000000",
  supportEmail: "support@aipulse.com",
  mentorName: "AI Hunar Mentors",

  // YouTube Video IDs (replace with your own VSL / intro video IDs)
  heroYoutubeId: "oxlf7CQxPP4",
  trainingYoutubeId: "7fAQ797b3ZM",

  // Manual Payment Accounts (replace with your verified business accounts)
  paymentMethods: [
    {
      id: "easypaisa",
      label: "EasyPaisa",
      number: "0300-0000000",
      title: "AI Hunar Digital",
      hint: "EasyPaisa mobile account transfer",
      fieldLabel: "Account Number",
    },
    {
      id: "sadapay",
      label: "SadaPay",
      number: "PK00SADA0000000000000000",
      title: "AI Hunar Digital",
      hint: "SadaPay transfer (IBAN)",
      fieldLabel: "IBAN",
    },
  ],
} as const;

export const SLOTS_REMAINING = SITE_CONFIG.slotsTotal - SITE_CONFIG.slotsFilled;
export const SLOTS_FILLED_TEXT = SITE_CONFIG.slotsFilled.toLocaleString("en-US");
export const SLOTS_TOTAL_TEXT = SITE_CONFIG.slotsTotal.toLocaleString("en-US");
export const SLOTS_PERCENT = Math.round(
  (SITE_CONFIG.slotsFilled / SITE_CONFIG.slotsTotal) * 100
);
