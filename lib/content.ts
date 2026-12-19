// Business facts. Source: אפיון/brand.md and content-*.md, approved by Netanel. Never add a number that is not here.
export const SITE = {
  name: "עוגן פיננסי",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.invalid", // [domain not decided yet]
  owner: "נתנאל אלוש",
  phone: "050-214-3837",
  whatsapp: "050-808-7417",
  email: "alushfin@gmail.com",
  hours: "א עד ה, 09:00 עד 17:00",
  address: "ההסתדרות 96, באר שבע",
  since: 2012,
  googleRating: "5.0",
  googleReviews: 10,
  reply: "תוך 24 שעות. בימי העבודה, לרוב כבר בתוך שעה",
  article: {
    outlet: "מגזין המומלצים",
    date: "דצמבר 2026",
    title: "נתנאל אלוש, עוגן פיננסי: ההצלחה נמדדת בבית של הלקוח, לא רק בדוח רווח והפסד",
    url: "https://bestoneonline.co.il/economy/natanel-alush-ogen-finansi/",
  },
} as const;

export const NAV = [
  { href: "/business", label: "עסקים וחברות" },
  { href: "/families", label: "משפחות" },
  { href: "/mortgage", label: "משכנתא ומימון" },
  { href: "/approach", label: "הגישה שלנו" },
  { href: "/about", label: "נתנאל" },
  { href: "/lectures", label: "הרצאות" },
] as const;

export const CONSENT = "קראתי את מדיניות הפרטיות ומסכים/ה שיחזרו אליי";
