import type { VideoItem } from "@/types";

// Isolated mock data used until the videos backend API is available (Section 14).
// youtubeId values are placeholders — replace with the company's real video ids.
export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: "v1",
    title: {
      en: "Welcome to Aaradhana Bachat",
      hi: "आराधना बचत में आपका स्वागत है",
      gu: "આરાધના બચતમાં આપનું સ્વાગત છે",
    },
    youtubeId: "aqz-KE-bpKQ",
  },
  {
    id: "v2",
    title: {
      en: "How Our Savings Plans Work",
      hi: "हमारी बचत योजनाएँ कैसे काम करती हैं",
      gu: "અમારી બચત યોજનાઓ કેવી રીતે કામ કરે છે",
    },
    youtubeId: "ScMzIvxBSi4",
  },
  {
    id: "v3",
    title: {
      en: "Member Success Stories",
      hi: "सदस्य सफलता की कहानियाँ",
      gu: "સભ્ય સફળતાની વાર્તાઓ",
    },
    youtubeId: "hFZFjoX2cGg",
  },
  {
    id: "v4",
    title: {
      en: "Financial Literacy Basics",
      hi: "वित्तीय साक्षरता की मूल बातें",
      gu: "નાણાકીય સાક્ષરતાની મૂળભૂત બાબતો",
    },
    youtubeId: "e-ORhEE9VVg",
  },
];
