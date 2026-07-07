import type { EventItem } from "@/types";

// Isolated mock data used until the events backend API is available (Section 14).
export const MOCK_EVENTS: EventItem[] = [
  {
    slug: "annual-general-meeting-2026",
    title: {
      en: "Annual General Meeting 2026",
      hi: "वार्षिक आम सभा 2026",
      gu: "વાર્ષિક સામાન્ય સભા 2026",
    },
    date: "2026-08-15",
    excerpt: {
      en: "Join our yearly gathering as we share progress, celebrate members, and outline the road ahead for the savings community.",
      hi: "हमारी वार्षिक सभा में शामिल हों जहाँ हम प्रगति साझा करते हैं, सदस्यों का सम्मान करते हैं और बचत समुदाय की आगे की राह बताते हैं।",
      gu: "અમારી વાર્ષિક સભામાં જોડાઓ જ્યાં અમે પ્રગતિ શેર કરીએ, સભ્યોનું સન્માન કરીએ અને બચત સમુદાયની આગળની દિશા રજૂ કરીએ.",
    },
    content: {
      en: [
        "Our Annual General Meeting brings the entire savings community together to reflect on the year gone by and look ahead to what's next.",
        "This year we will share highlights from member savings milestones, introduce enhancements to our plans, and open the floor for member questions and feedback.",
        "All members are warmly invited. Light refreshments will be served, and family members are welcome to attend.",
      ],
      hi: [
        "हमारी वार्षिक आम सभा पूरे बचत समुदाय को एक साथ लाती है ताकि बीते वर्ष पर विचार किया जा सके और आगे की योजना बनाई जा सके।",
        "इस वर्ष हम सदस्य बचत उपलब्धियों की झलकियाँ साझा करेंगे, योजनाओं में सुधार पेश करेंगे और सदस्यों के प्रश्नों व सुझावों के लिए मंच खोलेंगे।",
        "सभी सदस्यों का हार्दिक स्वागत है। हल्का जलपान परोसा जाएगा और परिवार के सदस्य भी आमंत्रित हैं।",
      ],
      gu: [
        "અમારી વાર્ષિક સામાન્ય સભા સમગ્ર બચત સમુદાયને એકસાથે લાવે છે જેથી ગયા વર્ષ પર વિચાર કરી શકાય અને આગળની યોજના ઘડી શકાય.",
        "આ વર્ષે અમે સભ્ય બચત સિદ્ધિઓની ઝલક શેર કરીશું, યોજનાઓમાં સુધારા રજૂ કરીશું અને સભ્યોના પ્રશ્નો અને પ્રતિભાવ માટે મંચ ખોલીશું.",
        "બધા સભ્યોનું હાર્દિક સ્વાગત છે. હળવો નાસ્તો પીરસવામાં આવશે અને પરિવારના સભ્યો પણ આમંત્રિત છે.",
      ],
    },
  },
  {
    slug: "financial-literacy-camp",
    title: {
      en: "Financial Literacy Camp",
      hi: "वित्तीय साक्षरता शिविर",
      gu: "નાણાકીય સાક્ષરતા શિબિર",
    },
    date: "2026-07-20",
    excerpt: {
      en: "A hands-on session helping families understand structured savings, planning, and building long-term financial confidence.",
      hi: "एक व्यावहारिक सत्र जो परिवारों को संरचित बचत, योजना और दीर्घकालिक वित्तीय आत्मविश्वास समझने में मदद करता है।",
      gu: "એક વ્યવહારુ સત્ર જે પરિવારોને સંરચિત બચત, આયોજન અને લાંબા ગાળાના નાણાકીય આત્મવિશ્વાસ સમજવામાં મદદ કરે છે.",
    },
    content: {
      en: [
        "The Financial Literacy Camp is a free, hands-on session designed for members and their families.",
        "Our team will walk through the basics of budgeting, disciplined saving, and how structured plans can help you reach long-term goals with confidence.",
        "No prior knowledge is required — just bring your questions and a willingness to learn.",
      ],
      hi: [
        "वित्तीय साक्षरता शिविर सदस्यों और उनके परिवारों के लिए एक निःशुल्क, व्यावहारिक सत्र है।",
        "हमारी टीम बजट बनाने, अनुशासित बचत, और संरचित योजनाएँ आपको दीर्घकालिक लक्ष्यों तक कैसे पहुँचाती हैं, इसकी मूल बातें समझाएगी।",
        "किसी पूर्व ज्ञान की आवश्यकता नहीं — बस अपने प्रश्न और सीखने की इच्छा लेकर आएँ।",
      ],
      gu: [
        "નાણાકીય સાક્ષરતા શિબિર સભ્યો અને તેમના પરિવારો માટે એક મફત, વ્યવહારુ સત્ર છે.",
        "અમારી ટીમ બજેટ, શિસ્તબદ્ધ બચત અને સંરચિત યોજનાઓ તમને લાંબા ગાળાના લક્ષ્યો સુધી કેવી રીતે પહોંચાડે છે તેની મૂળભૂત બાબતો સમજાવશે.",
        "કોઈ પૂર્વ જ્ઞાનની જરૂર નથી — ફક્ત તમારા પ્રશ્નો અને શીખવાની ઇચ્છા લઈને આવો.",
      ],
    },
  },
  {
    slug: "new-plan-launch",
    title: {
      en: "New Savings Plan Launch",
      hi: "नई बचत योजना का शुभारंभ",
      gu: "નવી બચત યોજનાનો પ્રારંભ",
    },
    date: "2026-07-05",
    excerpt: {
      en: "We are introducing a refreshed savings plan designed around member feedback and flexible contribution needs.",
      hi: "हम सदस्य प्रतिक्रिया और लचीली योगदान आवश्यकताओं के आधार पर एक नई बचत योजना पेश कर रहे हैं।",
      gu: "અમે સભ્ય પ્રતિભાવ અને લવચીક યોગદાન જરૂરિયાતોના આધારે એક નવી બચત યોજના રજૂ કરી રહ્યા છીએ.",
    },
    content: {
      en: [
        "Based on feedback from our members, we are excited to introduce a refreshed savings plan with more flexible contribution options.",
        "The new plan is designed to fit a wider range of saving habits while keeping the transparency and security our members rely on.",
        "Visit our plans page or contact our team to learn whether the new plan is right for your goals.",
      ],
      hi: [
        "अपने सदस्यों की प्रतिक्रिया के आधार पर, हम अधिक लचीले योगदान विकल्पों वाली एक नई बचत योजना पेश करते हुए उत्साहित हैं।",
        "नई योजना व्यापक बचत आदतों के अनुरूप बनाई गई है, साथ ही वह पारदर्शिता और सुरक्षा बनाए रखती है जिस पर हमारे सदस्य भरोसा करते हैं।",
        "यह जानने के लिए कि नई योजना आपके लक्ष्यों के लिए सही है या नहीं, हमारी योजनाएँ पृष्ठ देखें या हमारी टीम से संपर्क करें।",
      ],
      gu: [
        "અમારા સભ્યોના પ્રતિભાવના આધારે, અમે વધુ લવચીક યોગદાન વિકલ્પો સાથે એક નવી બચત યોજના રજૂ કરતાં આનંદ અનુભવીએ છીએ.",
        "નવી યોજના વ્યાપક બચત આદતોને અનુકૂળ બનાવાઈ છે, સાથે જ તે પારદર્શકતા અને સુરક્ષા જાળવે છે જેના પર અમારા સભ્યો આધાર રાખે છે.",
        "નવી યોજના તમારા લક્ષ્યો માટે યોગ્ય છે કે નહીં તે જાણવા અમારું યોજનાઓ પૃષ્ઠ જુઓ અથવા અમારી ટીમનો સંપર્ક કરો.",
      ],
    },
  },
];

export function getEventBySlug(slug: string): EventItem | undefined {
  return MOCK_EVENTS.find((event) => event.slug === slug);
}
