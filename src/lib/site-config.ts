export interface PaymentMethod {
  id: string;
  label: string;
  /** Second line under the method name, e.g. bank name or "Mobile wallet". */
  subtitle: string;
  title: string;
  number: string;
  fieldLabel: string;
  extraLabel?: string;
  extraNumber?: string;
  hint: string;
}

export const SITE_CONFIG = {
  brandName: "AI Hunar",
  bootcampName: "AI Hunar Bootcamp",
  tagline: "Pakistan's Top AI Creative Training",
  copyrightYear: 2026,

  // Scarcity & Cohort Numbers
  slotsFilled: 6539,
  slotsTotal: 7000,

  // Pricing
  pricePkr: 2499,
  pricePkrFormatted: "Rs. 2,499",
  pricePkrCode: "PKR 2,499",
  originalPricePkrFormatted: "Rs. 7,999",
  discountLabel: "69% OFF",
  nextPricePkrFormatted: "PKR 9,000",
  priceUsdFormatted: "$10",

  // Support & Community (replace with your live numbers & links)
  whatsappSupportNumber: "923068187063",
  whatsappVerifyPhone: "923068187063",
  whatsappDisplayPhone: "0306 8187063",
  phoneTel: "+923068187063",
  supportEmail: "aihunar.pk@gmail.com",
  mentorName: "AI Hunar Mentors",

  // YouTube Video IDs (replace with your own VSL / intro video IDs)
  heroYoutubeId: "oxlf7CQxPP4",
  trainingYoutubeId: "7fAQ797b3ZM",

  // Manual Payment Accounts
  paymentMethods: [
    {
      id: "easypaisa",
      label: "EasyPaisa",
      subtitle: "Mobile wallet",
      title: "Haris Khan",
      number: "0344 6808763",
      fieldLabel: "Account Number",
      hint: "EasyPaisa mobile wallet transfer",
    },
    {
      id: "jazzcash",
      label: "JazzCash",
      subtitle: "Mobile wallet",
      title: "Haris Khan",
      number: "0306 8187063",
      fieldLabel: "Account Number",
      hint: "JazzCash mobile wallet transfer",
    },
    {
      id: "allied-bank",
      label: "Bank Transfer",
      subtitle: "Allied Bank Limited (ABL) · Branch code 0865",
      title: "Haris Khan",
      number: "PK39 ABPA 0010 0546 7732 0037",
      fieldLabel: "IBAN",
      extraLabel: "Account Number",
      extraNumber: "08650010054677320037",
      hint: "Bank transfer from any bank app using the IBAN or account number",
    },
  ] as readonly PaymentMethod[],
} as const;

export const SLOTS_REMAINING = SITE_CONFIG.slotsTotal - SITE_CONFIG.slotsFilled;
export const SLOTS_FILLED_TEXT = SITE_CONFIG.slotsFilled.toLocaleString("en-US");
export const SLOTS_TOTAL_TEXT = SITE_CONFIG.slotsTotal.toLocaleString("en-US");
export const SLOTS_PERCENT = Math.round(
  (SITE_CONFIG.slotsFilled / SITE_CONFIG.slotsTotal) * 100
);
