import type { Bilingual } from "./site";

// Plain-language drafts (spec §2.2). To be reviewed by a lawyer before being treated as final.
export type LegalSection = { heading: Bilingual; body: Bilingual[] };

export const privacy: LegalSection[] = [
  {
    heading: { en: "Who we are", hi: "हम कौन हैं" },
    body: [
      {
        en: "This website and the student app are run by the tuition class named at the bottom of this page. If you have any question about your data, contact us using the details on our Contact page.",
        hi: "यह वेबसाइट और स्टूडेंट ऐप इस पेज के नीचे लिखी ट्यूशन क्लास द्वारा चलाए जाते हैं। अपने डेटा से जुड़े किसी भी सवाल के लिए हमारे संपर्क पेज पर दी गई जानकारी से हमसे संपर्क करें।",
      },
    ],
  },
  {
    heading: { en: "What we collect", hi: "हम क्या जानकारी लेते हैं" },
    body: [
      {
        en: "Visitors: this public website does not ask you to fill any form and does not use analytics or advertising trackers. It stores one small cookie to remember your language choice.",
        hi: "विज़िटर: यह सार्वजनिक वेबसाइट कोई फ़ॉर्म नहीं भरवाती और कोई एनालिटिक्स या विज्ञापन ट्रैकर इस्तेमाल नहीं करती। यह आपकी भाषा याद रखने के लिए एक छोटी कुकी रखती है।",
      },
      {
        en: "Enrolled students and parents: name, phone numbers, standard, fee records, homework and quiz results, and questions asked in the student app.",
        hi: "दाखिला लिए विद्यार्थी और अभिभावक: नाम, फ़ोन नंबर, कक्षा, फीस रिकॉर्ड, होमवर्क और क्विज़ के परिणाम, और स्टूडेंट ऐप में पूछे गए सवाल।",
      },
    ],
  },
  {
    heading: { en: "Why we use it", hi: "हम इसका उपयोग क्यों करते हैं" },
    body: [
      {
        en: "Only to run the classes: to share homework and notes, run tests, keep fee records, give receipts and keep parents informed. We never sell or share your data for marketing.",
        hi: "केवल क्लास चलाने के लिए: होमवर्क और नोट्स देना, टेस्ट लेना, फीस का रिकॉर्ड रखना, रसीद देना और अभिभावकों को जानकारी देना। हम आपका डेटा कभी बेचते नहीं हैं और न ही मार्केटिंग के लिए किसी को देते हैं।",
      },
    ],
  },
  {
    heading: { en: "Who can see it", hi: "इसे कौन देख सकता है" },
    body: [
      {
        en: "The teacher and our co-teachers (only for the batches they teach). A student sees only their own fees and results. Classmates may see questions posted in their batch's doubts forum. Our data is stored with trusted hosting providers.",
        hi: "शिक्षक और हमारे सह-शिक्षक (केवल अपने बैच के लिए)। विद्यार्थी केवल अपनी फीस और परिणाम देखता है। सहपाठी अपने बैच के डाउट फ़ोरम में पूछे गए सवाल देख सकते हैं। हमारा डेटा भरोसेमंद होस्टिंग सेवाओं पर सुरक्षित रखा जाता है।",
      },
    ],
  },
  {
    heading: { en: "How long we keep it", hi: "हम इसे कितने समय तक रखते हैं" },
    body: [
      {
        en: "When a student leaves, their login is closed at once and their personal data and photos are permanently deleted after 90 days. Fee receipts are kept without the student's name for our accounts.",
        hi: "जब कोई विद्यार्थी क्लास छोड़ता है, उसका लॉगिन तुरंत बंद कर दिया जाता है और 90 दिनों के बाद उसकी निजी जानकारी और फ़ोटो हमेशा के लिए हटा दी जाती हैं। फीस की रसीदें हमारे हिसाब के लिए बिना नाम के रखी जाती हैं।",
      },
    ],
  },
  {
    heading: { en: "Children and parents", hi: "बच्चे और अभिभावक" },
    body: [
      {
        en: "Our students are children, so we collect their details from and with the consent of their parent or guardian. Parents can ask us at any time to see, correct or delete their child's data.",
        hi: "हमारे विद्यार्थी बच्चे हैं, इसलिए हम उनकी जानकारी उनके माता-पिता या अभिभावक से और उनकी सहमति से लेते हैं। अभिभावक कभी भी अपने बच्चे का डेटा देखने, सुधारने या हटाने के लिए कह सकते हैं।",
      },
    ],
  },
];

export const terms: LegalSection[] = [
  {
    heading: { en: "Joining the classes", hi: "क्लास में शामिल होना" },
    body: [
      {
        en: "Admission is confirmed after the demo class and a meeting with the teacher. A student joins the batch for their current standard.",
        hi: "डेमो क्लास और शिक्षक से मुलाक़ात के बाद प्रवेश पक्का होता है। विद्यार्थी अपनी वर्तमान कक्षा के बैच में शामिल होता है।",
      },
    ],
  },
  {
    heading: { en: "Fees and refunds", hi: "फीस और रिफ़ंड" },
    body: [
      {
        en: "[Placeholder] Monthly fees are due by the 10th of each month. Fees once paid for a month are not refunded. A receipt is given for every payment.",
        hi: "[प्लेसहोल्डर] मासिक फीस हर महीने की 10 तारीख तक जमा करनी होती है। किसी महीने की जमा फीस वापस नहीं होती। हर भुगतान की रसीद दी जाती है।",
      },
    ],
  },
  {
    heading: { en: "Conduct", hi: "आचरण" },
    body: [
      {
        en: "Students are expected to be on time, respectful to teachers and classmates, and to complete their homework. Posts in the student app must be about studies and polite; teachers may hide posts that are not.",
        hi: "विद्यार्थियों से अपेक्षा है कि वे समय पर आएँ, शिक्षकों और सहपाठियों का सम्मान करें और अपना होमवर्क पूरा करें। स्टूडेंट ऐप में पोस्ट पढ़ाई से जुड़ी और शालीन होनी चाहिए; ऐसा न होने पर शिक्षक उन्हें हटा सकते हैं।",
      },
    ],
  },
  {
    heading: { en: "Student app logins", hi: "स्टूडेंट ऐप लॉगिन" },
    body: [
      {
        en: "Each student gets one login, shared with their parent. Please keep the password private and tell us if you think someone else is using it.",
        hi: "हर विद्यार्थी को एक लॉगिन मिलता है, जो अभिभावक के साथ साझा होता है। कृपया पासवर्ड गोपनीय रखें और अगर लगे कि कोई और इसका उपयोग कर रहा है तो हमें बताएँ।",
      },
    ],
  },
  {
    heading: { en: "Changes", hi: "बदलाव" },
    body: [
      {
        en: "We may update these terms. The date at the top of this page shows when they last changed.",
        hi: "हम इन नियमों को अपडेट कर सकते हैं। इस पेज पर ऊपर लिखी तारीख बताती है कि इन्हें आख़िरी बार कब बदला गया।",
      },
    ],
  },
];
