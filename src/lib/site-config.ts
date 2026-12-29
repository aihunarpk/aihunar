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

/** Meta (Facebook) Pixel / dataset ID for aihunar.pk. */
export const META_PIXEL_ID = "1153988580603323";

export const SITE_CONFIG = {
  brandName: "AI Hunar",
  bootcampName: "AI Hunar Bootcamp",
  tagline: "AI Video Skills, Made for Pakistan",
  copyrightYear: 2026,

  // Students taught in the previous course (not enrollments in this bootcamp).
  // Always show it with the "previous course" label.
  previousStudents: "6,539",
  previousStudentsLabel: "students taught in our previous course",

  // Average student rating across all of the owner's courses, as given by the owner.
  studentRating: "4.8",
  studentRatingLabel: "student rating across all our courses",

  // Course length (shown everywhere on the site)
  courseDuration: "20+ Hours",
  moduleCount: 16,

  // Pricing
  pricePkr: 2800,
  pricePkrFormatted: "Rs. 2,800",
  pricePkrCode: "PKR 2,800",
  originalPricePkrFormatted: "Rs. 10,000",
  discountLabel: "72% OFF",
  nextPricePkrFormatted: "PKR 10,000",

  // Support & Community (replace with your live numbers & links)
  whatsappSupportNumber: "923446808763",
  whatsappVerifyPhone: "923446808763",
  whatsappDisplayPhone: "0344 6808763",
  phoneTel: "+923446808763",
  supportEmail: "aihunar.pk@gmail.com",
  mentorName: "AI Hunar Mentors",

  // YouTube Video IDs (replace with your own VSL / intro video IDs)
  heroYoutubeId: "CsMH32EaZqw",
  // Older 3-minute intro, still used on the /ai-videos-training page
  trainingYoutubeId: "TK2RdTudO2c",

  // Card checkout link from a payment gateway. While this is empty, the home page
  // join form shows EasyPaisa only; add a link and the Card option appears.
  cardCheckoutUrl: "",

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
