import type { GalleryImage } from "@/types";
import type { Localized } from "@/lib/localize";

// Isolated mock data used until the gallery backend API is available (Section 14).
// Uses inline SVG data URIs so there are no external network dependencies.
function placeholder(label: string, hue: number): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
    <rect width='100%' height='100%' fill='hsl(${hue} 45% 88%)'/>
    <text x='50%' y='50%' font-family='sans-serif' font-size='36' fill='hsl(${hue} 40% 35%)'
      text-anchor='middle' dominant-baseline='middle'>${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const CAT: Record<string, Localized> = {
  events: { en: "Events", hi: "कार्यक्रम", gu: "કાર્યક્રમો" },
  community: { en: "Community", hi: "समुदाय", gu: "સમુદાય" },
  workshops: { en: "Workshops", hi: "कार्यशालाएँ", gu: "વર્કશોપ" },
  achievements: { en: "Achievements", hi: "उपलब्धियाँ", gu: "સિદ્ધિઓ" },
};

const DEFS: { title: Localized; cat: keyof typeof CAT; hue: number }[] = [
  {
    title: { en: "Annual Members Meet", hi: "वार्षिक सदस्य सभा", gu: "વાર્ષિક સભ્ય સભા" },
    cat: "events",
    hue: 210,
  },
  {
    title: {
      en: "Community Savings Drive",
      hi: "सामुदायिक बचत अभियान",
      gu: "સામુદાયિક બચત અભિયાન",
    },
    cat: "community",
    hue: 150,
  },
  {
    title: {
      en: "Financial Literacy Workshop",
      hi: "वित्तीय साक्षरता कार्यशाला",
      gu: "નાણાકીય સાક્ષરતા વર્કશોપ",
    },
    cat: "workshops",
    hue: 30,
  },
  {
    title: { en: "Award Recognition", hi: "पुरस्कार सम्मान", gu: "પુરસ્કાર સન્માન" },
    cat: "achievements",
    hue: 275,
  },
  {
    title: { en: "Team Volunteers Day", hi: "टीम स्वयंसेवक दिवस", gu: "ટીમ સ્વયંસેવક દિવસ" },
    cat: "community",
    hue: 190,
  },
  {
    title: { en: "Founders Address", hi: "संस्थापक संबोधन", gu: "સ્થાપક સંબોધન" },
    cat: "events",
    hue: 340,
  },
  {
    title: { en: "Members Training", hi: "सदस्य प्रशिक्षण", gu: "સભ્ય તાલીમ" },
    cat: "workshops",
    hue: 60,
  },
  {
    title: { en: "Milestone Celebration", hi: "मील का पत्थर उत्सव", gu: "સીમાચિહ્ન ઉજવણી" },
    cat: "achievements",
    hue: 300,
  },
  {
    title: { en: "Health Camp", hi: "स्वास्थ्य शिविर", gu: "આરોગ્ય શિબિર" },
    cat: "community",
    hue: 130,
  },
  {
    title: { en: "New Branch Opening", hi: "नई शाखा का उद्घाटन", gu: "નવી શાખાનું ઉદ્ઘાટન" },
    cat: "events",
    hue: 20,
  },
];

export const MOCK_GALLERY: GalleryImage[] = DEFS.map((def, i) => ({
  id: `g${i + 1}`,
  title: def.title,
  category: CAT[def.cat],
  src: placeholder((def.title as { en: string }).en, def.hue),
  width: 800,
  height: 600,
}));
