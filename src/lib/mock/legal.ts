import type { LegalDocument } from "@/types";

// Isolated mock data used until the legal-documents backend API is available (Section 14).
// All documents point to a shared placeholder PDF in /public/docs.
const SAMPLE = "/docs/sample-document.pdf";

export const MOCK_LEGAL_DOCS: LegalDocument[] = [
  {
    id: "l1",
    title: {
      en: "Society Registration Certificate",
      hi: "मंडली पंजीकरण प्रमाणपत्र",
      gu: "મંડળી નોંધણી પ્રમાણપત્ર",
    },
    category: { en: "Registration", hi: "पंजीकरण", gu: "નોંધણી" },
    fileUrl: SAMPLE,
    updatedAt: "2026-01-15",
  },
  {
    id: "l2",
    title: { en: "Rules & Bye-laws", hi: "नियम एवं उपनियम", gu: "નિયમો અને પેટા-નિયમો" },
    category: { en: "Governance", hi: "प्रशासन", gu: "શાસન" },
    fileUrl: SAMPLE,
    updatedAt: "2025-11-02",
  },
  {
    id: "l3",
    title: {
      en: "Member Terms & Conditions",
      hi: "सदस्य नियम एवं शर्तें",
      gu: "સભ્ય નિયમો અને શરતો",
    },
    category: { en: "Member Documents", hi: "सदस्य दस्तावेज़", gu: "સભ્ય દસ્તાવેજો" },
    fileUrl: SAMPLE,
    updatedAt: "2026-03-20",
  },
  {
    id: "l4",
    title: {
      en: "Annual Audit Report 2025",
      hi: "वार्षिक लेखा परीक्षा रिपोर्ट 2025",
      gu: "વાર્ષિક ઑડિટ રિપોર્ટ 2025",
    },
    category: { en: "Compliance", hi: "अनुपालन", gu: "અનુપાલન" },
    fileUrl: SAMPLE,
    updatedAt: "2026-04-10",
  },
  {
    id: "l5",
    title: {
      en: "Privacy & Data Policy",
      hi: "गोपनीयता एवं डेटा नीति",
      gu: "ગોપનીયતા અને ડેટા નીતિ",
    },
    category: { en: "Governance", hi: "प्रशासन", gu: "શાસન" },
    fileUrl: SAMPLE,
    updatedAt: "2026-02-05",
  },
];
