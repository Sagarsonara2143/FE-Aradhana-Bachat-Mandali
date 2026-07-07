import type { Plan } from "@/types";

// Plan catalog with real details sourced from aradhanabachat.com (RD & Term).
// Translatable fields carry { en, hi, gu }; numeric table rows are locale-neutral.
export const PLANS: Plan[] = [
  {
    slug: "rd-plan",
    name: "RD Plan",
    type: "RD",
    tagline: { en: "Recurring Deposit", hi: "आवर्ती जमा", gu: "રિકરિંગ ડિપોઝિટ" },
    shortDescription: {
      en: "Save a fixed amount every month and earn from 6% up to 16%, with tenures from 6 to 24 years.",
      hi: "हर महीने एक निश्चित राशि बचाएँ और 6 से 24 वर्ष की अवधि के साथ 6% से 16% तक कमाएँ।",
      gu: "દર મહિને નિશ્ચિત રકમ બચાવો અને 6 થી 24 વર્ષની મુદત સાથે 6% થી 16% સુધી કમાઓ.",
    },
    benefits: {
      en: [
        "Tenures from 6 to 24 years",
        "Interest rates from 6% up to 16%",
        "Fixed monthly deposits with an assured maturity",
      ],
      hi: [
        "6 से 24 वर्ष तक की अवधि",
        "6% से 16% तक ब्याज दरें",
        "निश्चित मासिक जमा के साथ सुनिश्चित मैच्योरिटी",
      ],
      gu: [
        "6 થી 24 વર્ષની મુદત",
        "6% થી 16% સુધી વ્યાજ દર",
        "નિશ્ચિત માસિક જમા સાથે ખાતરીપૂર્વકની પાકતી રકમ",
      ],
    },
    overview: {
      en: "The RD Plan lets you save a fixed amount every month over a tenure of your choice — from 6 to 24 years. Longer tenures earn higher interest rates, ranging from 6% up to 16%, helping your regular savings grow into a substantial maturity amount.",
      hi: "आरडी योजना आपको अपनी पसंद की अवधि — 6 से 24 वर्ष — में हर महीने एक निश्चित राशि बचाने देती है। लंबी अवधि पर 6% से 16% तक अधिक ब्याज दर मिलती है, जिससे आपकी नियमित बचत एक बड़ी मैच्योरिटी राशि में बढ़ती है।",
      gu: "આરડી યોજના તમને તમારી પસંદની મુદત — 6 થી 24 વર્ષ — માં દર મહિને નિશ્ચિત રકમ બચાવવા દે છે. લાંબી મુદત પર 6% થી 16% સુધી વધુ વ્યાજ દર મળે છે, જેથી તમારી નિયમિત બચત મોટી પાકતી રકમમાં વધે છે.",
    },
    eligibility: {
      en: [
        "Open to individual members and families",
        "Valid identity and address proof required",
        "Choose your monthly deposit and tenure at enrolment",
      ],
      hi: [
        "व्यक्तिगत सदस्यों और परिवारों के लिए उपलब्ध",
        "वैध पहचान और पता प्रमाण आवश्यक",
        "नामांकन के समय अपनी मासिक जमा और अवधि चुनें",
      ],
      gu: [
        "વ્યક્તિગત સભ્યો અને પરિવારો માટે ઉપલબ્ધ",
        "માન્ય ઓળખ અને સરનામાનો પુરાવો જરૂરી",
        "નોંધણી સમયે તમારી માસિક જમા અને મુદત પસંદ કરો",
      ],
    },
    notes: {
      en: [
        "Interest rate increases with longer tenure (6% at 6 years up to 16% at 24 years).",
        "Figures below are for a ₹1,000 monthly deposit; other amounts scale proportionally.",
      ],
      hi: [
        "लंबी अवधि के साथ ब्याज दर बढ़ती है (6 वर्ष पर 6% से 24 वर्ष पर 16% तक)।",
        "नीचे दिए आँकड़े ₹1,000 मासिक जमा के लिए हैं; अन्य राशियाँ आनुपातिक रूप से बढ़ती हैं।",
      ],
      gu: [
        "લાંબી મુદત સાથે વ્યાજ દર વધે છે (6 વર્ષે 6% થી 24 વર્ષે 16% સુધી).",
        "નીચેના આંકડા ₹1,000 માસિક જમા માટે છે; અન્ય રકમ પ્રમાણસર વધે છે.",
      ],
    },
    table: {
      title: {
        en: "Maturity by tenure — ₹1,000 / month",
        hi: "अवधि अनुसार मैच्योरिटी — ₹1,000 / माह",
        gu: "મુદત મુજબ પાકતી રકમ — ₹1,000 / માસ",
      },
      columns: {
        en: ["Tenure", "Interest Rate", "Total Deposit", "Maturity Amount"],
        hi: ["अवधि", "ब्याज दर", "कुल जमा", "मैच्योरिटी राशि"],
        gu: ["મુદત", "વ્યાજ દર", "કુલ જમા", "પાકતી રકમ"],
      },
      rows: [
        ["6 years", "6%", "₹72,000", "₹85,140"],
        ["8 years", "8%", "₹96,000", "₹1,27,040"],
        ["10 years", "10%", "₹1,20,000", "₹1,80,500"],
        ["12 years", "12%", "₹1,44,000", "₹2,48,500"],
        ["15 years", "13%", "₹1,80,000", "₹3,56,600"],
        ["18 years", "14%", "₹2,16,000", "₹4,89,540"],
        ["21 years", "15%", "₹2,52,000", "₹6,50,600"],
        ["24 years", "16%", "₹2,88,000", "₹8,43,020"],
      ],
      note: {
        en: "Illustrative for a ₹1,000 monthly deposit. Higher deposits scale proportionally. Please confirm current rates with our team.",
        hi: "₹1,000 मासिक जमा के लिए उदाहरणस्वरूप। अधिक जमा आनुपातिक रूप से बढ़ती है। कृपया वर्तमान दरों की पुष्टि हमारी टीम से करें।",
        gu: "₹1,000 માસિક જમા માટે ઉદાહરણરૂપ. વધુ જમા પ્રમાણસર વધે છે. કૃપા કરીને વર્તમાન દરોની પુષ્ટિ અમારી ટીમ સાથે કરો.",
      },
    },
  },
  {
    slug: "term-plan",
    name: "Term Plan",
    type: "Term",
    tagline: { en: "Protection + Savings", hi: "सुरक्षा + बचत", gu: "સુરક્ષા + બચત" },
    shortDescription: {
      en: "A single-premium plan combining fund growth, family protection, and optional monthly income.",
      hi: "एकल-प्रीमियम योजना जो फंड वृद्धि, पारिवारिक सुरक्षा और वैकल्पिक मासिक आय को जोड़ती है।",
      gu: "એક-પ્રીમિયમ યોજના જે ફંડ વૃદ્ધિ, પરિવાર સુરક્ષા અને વૈકલ્પિક માસિક આવકને જોડે છે.",
    },
    benefits: {
      en: [
        "Family protection cover",
        "Growing fund value with surrender value",
        "Optional monthly income at higher contributions",
      ],
      hi: [
        "पारिवारिक सुरक्षा कवर",
        "सरेंडर मूल्य के साथ बढ़ता फंड मूल्य",
        "अधिक योगदान पर वैकल्पिक मासिक आय",
      ],
      gu: [
        "પરિવાર સુરક્ષા કવર",
        "સરેન્ડર મૂલ્ય સાથે વધતું ફંડ મૂલ્ય",
        "વધુ યોગદાન પર વૈકલ્પિક માસિક આવક",
      ],
    },
    overview: {
      en: "The Term Plan is a single-premium plan that pairs savings with family protection. Your contribution builds a fund value (with surrender value), provides a family protection cover, and can generate a regular monthly income at higher contribution levels.",
      hi: "टर्म योजना एक एकल-प्रीमियम योजना है जो बचत को पारिवारिक सुरक्षा के साथ जोड़ती है। आपका योगदान एक फंड मूल्य (सरेंडर मूल्य के साथ) बनाता है, पारिवारिक सुरक्षा कवर देता है, और अधिक योगदान स्तर पर नियमित मासिक आय उत्पन्न कर सकता है।",
      gu: "ટર્મ યોજના એક એક-પ્રીમિયમ યોજના છે જે બચતને પરિવાર સુરક્ષા સાથે જોડે છે. તમારું યોગદાન ફંડ મૂલ્ય (સરેન્ડર મૂલ્ય સાથે) બનાવે છે, પરિવાર સુરક્ષા કવર આપે છે, અને વધુ યોગદાન સ્તરે નિયમિત માસિક આવક પેદા કરી શકે છે.",
    },
    eligibility: {
      en: [
        "Available to eligible members",
        "Nominee details required at enrolment",
        "Single premium selected at the start of the term",
      ],
      hi: [
        "पात्र सदस्यों के लिए उपलब्ध",
        "नामांकन के समय नामिती विवरण आवश्यक",
        "अवधि की शुरुआत में एकल प्रीमियम चुना जाता है",
      ],
      gu: [
        "પાત્ર સભ્યો માટે ઉપલબ્ધ",
        "નોંધણી સમયે નોમિની વિગતો જરૂરી",
        "મુદતની શરૂઆતમાં એક પ્રીમિયમ પસંદ કરાય છે",
      ],
    },
    notes: {
      en: [
        "Fund, surrender and protection values grow with the single premium.",
        "Monthly income applies from higher contribution levels onward.",
      ],
      hi: [
        "फंड, सरेंडर और सुरक्षा मूल्य एकल प्रीमियम के साथ बढ़ते हैं।",
        "मासिक आय अधिक योगदान स्तर से लागू होती है।",
      ],
      gu: [
        "ફંડ, સરેન્ડર અને સુરક્ષા મૂલ્ય એક પ્રીમિયમ સાથે વધે છે.",
        "માસિક આવક વધુ યોગદાન સ્તરથી લાગુ થાય છે.",
      ],
    },
    table: {
      title: {
        en: "Single premium, fund & protection (indicative)",
        hi: "एकल प्रीमियम, फंड और सुरक्षा (सांकेतिक)",
        gu: "એક પ્રીમિયમ, ફંડ અને સુરક્ષા (સાંકેતિક)",
      },
      columns: {
        en: [
          "Single Premium",
          "Fund Value",
          "Surrender Value",
          "Family Protection",
          "Monthly Income",
        ],
        hi: ["एकल प्रीमियम", "फंड मूल्य", "सरेंडर मूल्य", "पारिवारिक सुरक्षा", "मासिक आय"],
        gu: ["એક પ્રીમિયમ", "ફંડ મૂલ્ય", "સરેન્ડર મૂલ્ય", "પરિવાર સુરક્ષા", "માસિક આવક"],
      },
      rows: [
        ["₹21,000", "₹20,542", "₹18,488", "₹30,000", "—"],
        ["₹47,000", "₹62,726", "₹56,453", "₹1,00,000", "—"],
        ["₹66,000", "₹1,23,985", "₹1,11,586", "₹1,50,000", "₹1,032"],
        ["₹80,000", "₹2,12,943", "₹1,91,648", "₹2,50,000", "₹1,774"],
        ["₹90,000", "₹3,42,125", "₹3,07,912", "₹4,00,000", "₹2,850"],
        ["₹1,00,000", "₹6,09,496", "₹5,48,546", "₹7,00,000", "₹5,078"],
        ["₹1,04,000", "₹8,02,140", "₹7,21,926", "₹9,00,000", "₹6,684"],
        ["₹1,08,000", "₹11,97,740", "₹10,77,970", "₹12,00,000", "₹10,000"],
      ],
      note: {
        en: "A representative selection from the plan schedule. Please confirm current terms with our team.",
        hi: "योजना अनुसूची से एक प्रतिनिधि चयन। कृपया वर्तमान शर्तों की पुष्टि हमारी टीम से करें।",
        gu: "યોજના અનુસૂચિમાંથી પ્રતિનિધિ પસંદગી. કૃપા કરીને વર્તમાન શરતોની પુષ્ટિ અમારી ટીમ સાથે કરો.",
      },
    },
  },
];

// Official RD interest tiers (tenure in years → annual rate %), from aradhanabachat.com.
export const RD_TENURES = [
  { years: 6, rate: 6 },
  { years: 8, rate: 8 },
  { years: 10, rate: 10 },
  { years: 12, rate: 12 },
  { years: 15, rate: 13 },
  { years: 18, rate: 14 },
  { years: 21, rate: 15 },
  { years: 24, rate: 16 },
] as const;

export function getPlanBySlug(slug: string): Plan | undefined {
  return PLANS.find((plan) => plan.slug === slug);
}

// Lightweight list for nav/footer links.
export const PLAN_LINKS = PLANS.map(({ slug, name }) => ({ slug, name }));
