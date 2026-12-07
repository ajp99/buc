// Public-site content (spec §2.6). Every visible text has English + Hindi.
// Values the owner must still supply are wrapped in P() so they read "[Placeholder] …" on the page.
export type Bilingual = { en: string; hi: string };

const P = (en: string, hi: string): Bilingual => ({ en: `[Placeholder] ${en}`, hi: `[प्लेसहोल्डर] ${hi}` });

export function pick(lang: string, text: Bilingual): string {
  return lang === "hi" ? text.hi : text.en;
}

export const STANDARDS = [5, 6, 7, 8, 9, 10] as const;
export type Standard = (typeof STANDARDS)[number];

export type AdmissionStatus = "open" | "few" | "closed";
export type NoticeTag = "admissions" | "holiday" | "event";
export type FaqTopic = "admission" | "classes" | "fees" | "app";
export type ResourceType = "worksheet" | "notes" | "sample";
export type Album = "classroom" | "events" | "celebrations";
export type ApproachIcon = "users" | "clipboard" | "message" | "phone" | "book" | "trophy";

const MATHS = { en: "Maths", hi: "गणित" };
const SCIENCE = { en: "Science", hi: "विज्ञान" };
const ENGLISH = { en: "English", hi: "अंग्रेज़ी" };
const HINDI = { en: "Hindi", hi: "हिंदी" };
const SST = { en: "Social Science", hi: "सामाजिक विज्ञान" };

export const site = {
  brand: {
    name: { en: "Bhaskar Unique Classes", hi: "भास्कर यूनिक क्लासेस" },
    monogram: "BU",
    // TODO(owner): put the logo in public/brand/ and set e.g. "/brand/logo.svg".
    logo: null as string | null,
    tagline: P("Strong basics and confident students, Std 5 to 10", "मज़बूत नींव और आत्मविश्वासी विद्यार्थी, कक्षा 5 से 10"),
  },

  contact: {
    phone: "9507839747",
    whatsapp: "9507839747",
    email: null as string | null,
    address: P("Building, street, area, city – PIN code", "भवन, गली, क्षेत्र, शहर – पिन कोड"),
    // Google Maps → Share → Embed a map → copy only the src="…" URL.
    mapEmbedUrl: null as string | null,
    mapLink: null as string | null,
    hours: [
      { days: P("Monday – Saturday", "सोमवार – शनिवार"), time: P("4:00 pm – 8:00 pm", "शाम 4:00 – रात 8:00") },
      { days: P("Sunday", "रविवार"), time: P("Closed", "बंद") },
    ],
    social: {
      instagram: null as string | null,
      facebook: null as string | null,
      youtube: null as string | null,
    },
  },

  whatsappMessages: {
    demo: {
      en: "Hi! I'd like to book a free demo class for my child (Std __) at Bhaskar Unique Classes.",
      hi: "नमस्ते! मैं भास्कर यूनिक क्लासेस में अपने बच्चे (कक्षा __) के लिए फ्री डेमो क्लास बुक करना चाहता/चाहती हूँ।",
    },
    general: {
      en: "Hi! I have a question about classes at Bhaskar Unique Classes.",
      hi: "नमस्ते! मेरा भास्कर यूनिक क्लासेस की क्लास के बारे में एक सवाल है।",
    },
    careers: {
      en: "Hi! I'd like to apply to teach at Bhaskar Unique Classes. Subjects I can teach: __",
      hi: "नमस्ते! मैं भास्कर यूनिक क्लासेस में पढ़ाने के लिए आवेदन करना चाहता/चाहती हूँ। मैं ये विषय पढ़ा सकता/सकती हूँ: __",
    },
  },

  hero: {
    title: { en: "Strong basics. Confident students.", hi: "मज़बूत नींव। आत्मविश्वासी विद्यार्थी।" },
    subtitle: {
      en: "Small-batch tuition for Std 5 to 10 with personal attention, regular tests and updates for parents.",
      hi: "कक्षा 5 से 10 के लिए छोटे बैच में ट्यूशन — व्यक्तिगत ध्यान, नियमित टेस्ट और अभिभावकों को अपडेट।",
    },
    // TODO(owner): a landscape classroom photo, e.g. "/site/hero.jpg". Falls back to the illustration.
    image: null as string | null,
  },

  stats: [
    { value: "00+", label: P("Years of teaching", "वर्षों का शिक्षण अनुभव") },
    { value: "000+", label: P("Students taught", "विद्यार्थियों को पढ़ाया") },
    { value: "00%", label: P("Students scoring 75%+", "75%+ अंक पाने वाले विद्यार्थी") },
  ],

  approach: [
    {
      icon: "users" as ApproachIcon,
      title: { en: "Small batches", hi: "छोटे बैच" },
      text: { en: "One batch per standard, so every child gets noticed and helped.", hi: "हर कक्षा का एक ही बैच, ताकि हर बच्चे पर ध्यान दिया जा सके।" },
    },
    {
      icon: "clipboard" as ApproachIcon,
      title: { en: "Weekly tests", hi: "साप्ताहिक टेस्ट" },
      text: { en: "Regular tests show what is learnt and what needs more practice.", hi: "नियमित टेस्ट से पता चलता है कि क्या सीखा और किसमें और अभ्यास चाहिए।" },
    },
    {
      icon: "message" as ApproachIcon,
      title: { en: "Doubt sessions", hi: "डाउट सेशन" },
      text: { en: "Students can ask anything, in class or through our student app.", hi: "विद्यार्थी क्लास में या हमारे स्टूडेंट ऐप से कुछ भी पूछ सकते हैं।" },
    },
    {
      icon: "phone" as ApproachIcon,
      title: { en: "Parent updates", hi: "अभिभावकों को अपडेट" },
      text: { en: "Parents stay informed about homework, results and fees.", hi: "अभिभावकों को होमवर्क, रिज़ल्ट और फीस की जानकारी मिलती रहती है।" },
    },
  ],

  about: {
    teacher: {
      name: P("Teacher's full name", "शिक्षक का पूरा नाम"),
      qualifications: P("Qualifications, e.g. M.Sc. Mathematics, B.Ed.", "योग्यता, जैसे एम.एससी. गणित, बी.एड."),
      experience: P("Years of teaching experience", "पढ़ाने का अनुभव (वर्ष)"),
      bio: P(
        "A short story about the teacher: how the classes started, the teaching style, and what makes the classes special. 80–150 words.",
        "शिक्षक के बारे में कुछ पंक्तियाँ: क्लास कैसे शुरू हुई, पढ़ाने का तरीका और क्लास को ख़ास क्या बनाता है। 80–150 शब्द।",
      ),
      // TODO(owner): portrait, e.g. "/site/teacher.jpg".
      photo: null as string | null,
    },
    values: [
      { title: P("Value one", "पहला मूल्य"), text: P("One line explaining it.", "इसे समझाने वाली एक पंक्ति।") },
      { title: P("Value two", "दूसरा मूल्य"), text: P("One line explaining it.", "इसे समझाने वाली एक पंक्ति।") },
      { title: P("Value three", "तीसरा मूल्य"), text: P("One line explaining it.", "इसे समझाने वाली एक पंक्ति।") },
    ],
    team: [
      { name: P("Team member name", "टीम सदस्य का नाम"), subject: P("Subject", "विषय"), photo: null as string | null },
      { name: P("Team member name", "टीम सदस्य का नाम"), subject: P("Subject", "विषय"), photo: null as string | null },
    ],
  },

  courses: {
    board: P("CBSE / State board", "सीबीएसई / राज्य बोर्ड"),
    // `placeholder: true` shows a "Placeholder" badge until the owner confirms subjects.
    standards: [
      { std: 5 as Standard, subjects: [MATHS, SCIENCE, ENGLISH, HINDI, SST], placeholder: true },
      { std: 6 as Standard, subjects: [MATHS, SCIENCE, ENGLISH, HINDI, SST], placeholder: true },
      { std: 7 as Standard, subjects: [MATHS, SCIENCE, ENGLISH, HINDI, SST], placeholder: true },
      { std: 8 as Standard, subjects: [MATHS, SCIENCE, ENGLISH, HINDI, SST], placeholder: true },
      { std: 9 as Standard, subjects: [MATHS, SCIENCE, ENGLISH], placeholder: true },
      { std: 10 as Standard, subjects: [MATHS, SCIENCE, ENGLISH], placeholder: true },
    ],
    whatStudentsGet: [
      { en: "Weekly tests with feedback", hi: "फीडबैक के साथ साप्ताहिक टेस्ट" },
      { en: "Online quizzes on our student app", hi: "स्टूडेंट ऐप पर ऑनलाइन क्विज़" },
      { en: "Homework and notes on the phone", hi: "फ़ोन पर होमवर्क और नोट्स" },
      { en: "A doubts forum to ask questions anytime", hi: "कभी भी सवाल पूछने के लिए डाउट फ़ोरम" },
      { en: "Regular updates for parents", hi: "अभिभावकों के लिए नियमित अपडेट" },
    ],
  },

  admissions: {
    year: "[Placeholder] 2027–28",
    status: [
      { std: 5 as Standard, status: "open" as AdmissionStatus },
      { std: 6 as Standard, status: "open" as AdmissionStatus },
      { std: 7 as Standard, status: "open" as AdmissionStatus },
      { std: 8 as Standard, status: "few" as AdmissionStatus },
      { std: 9 as Standard, status: "few" as AdmissionStatus },
      { std: 10 as Standard, status: "open" as AdmissionStatus },
    ],
    statusPlaceholder: true,
    steps: [
      { title: { en: "Enquire", hi: "पूछताछ करें" }, text: { en: "Call or WhatsApp us with your child's standard.", hi: "अपने बच्चे की कक्षा बताकर हमें कॉल या WhatsApp करें।" } },
      { title: { en: "Free demo class", hi: "फ्री डेमो क्लास" }, text: { en: "Your child attends one class for free.", hi: "आपका बच्चा एक क्लास मुफ़्त में अटेंड करता है।" } },
      { title: { en: "Meet the teacher", hi: "शिक्षक से मिलें" }, text: { en: "We discuss your child's needs and the batch timing.", hi: "हम बच्चे की ज़रूरतों और बैच के समय पर बात करते हैं।" } },
      { title: { en: "Enrol & get the app", hi: "दाखिला लें और ऐप पाएँ" }, text: { en: "Join the batch and receive the student app login.", hi: "बैच में शामिल हों और स्टूडेंट ऐप का लॉगिन पाएँ।" } },
    ],
    policies: [
      { title: P("Fee payment", "फीस भुगतान"), text: P("e.g. Fees are paid by the 10th of every month.", "जैसे, फीस हर महीने की 10 तारीख तक जमा करनी होती है।") },
      { title: P("Refunds", "रिफ़ंड"), text: P("e.g. Fees once paid for a month are not refunded.", "जैसे, किसी महीने की जमा फीस वापस नहीं होती।") },
    ],
  },

  testimonials: [
    { quote: P("A parent's words about their child's progress will appear here.", "बच्चे की प्रगति के बारे में किसी अभिभावक के शब्द यहाँ आएँगे।"), name: P("Parent name", "अभिभावक का नाम"), std: 6 as Standard, stars: 5 },
    { quote: P("A second parent review, two or three lines long.", "किसी दूसरे अभिभावक की समीक्षा, दो-तीन पंक्तियों में।"), name: P("Parent name", "अभिभावक का नाम"), std: 8 as Standard, stars: 5 },
    { quote: P("A third parent review about teaching and results.", "पढ़ाई और रिज़ल्ट पर किसी तीसरे अभिभावक की समीक्षा।"), name: P("Parent name", "अभिभावक का नाम"), std: 10 as Standard, stars: 5 },
  ],

  gallery: {
    albums: ["classroom", "events", "celebrations"] as Album[],
    // TODO(owner): photos in public/site/gallery/<album>/; set src like "/site/gallery/classroom/1.jpg".
    photos: [
      { album: "classroom" as Album, src: null as string | null, caption: P("Classroom photo", "कक्षा की फ़ोटो") },
      { album: "classroom" as Album, src: null as string | null, caption: P("Classroom photo", "कक्षा की फ़ोटो") },
      { album: "classroom" as Album, src: null as string | null, caption: P("Classroom photo", "कक्षा की फ़ोटो") },
      { album: "events" as Album, src: null as string | null, caption: P("Event photo", "कार्यक्रम की फ़ोटो") },
      { album: "events" as Album, src: null as string | null, caption: P("Event photo", "कार्यक्रम की फ़ोटो") },
      { album: "celebrations" as Album, src: null as string | null, caption: P("Celebration photo", "उत्सव की फ़ोटो") },
    ],
  },

  notices: [
    { date: "2026-12-01", tag: "admissions" as NoticeTag, pinned: true, title: P("Admissions open for the new session", "नए सत्र के लिए प्रवेश शुरू"), text: P("Short details of the notice, one to three lines.", "सूचना का छोटा विवरण, एक से तीन पंक्तियों में।") },
    { date: "2026-11-20", tag: "holiday" as NoticeTag, pinned: false, title: P("Holiday notice", "छुट्टी की सूचना"), text: P("Which day classes are closed and why.", "किस दिन क्लास बंद रहेगी और क्यों।") },
  ],

  faq: [
    { topic: "admission" as FaqTopic, q: { en: "How do I get admission?", hi: "प्रवेश कैसे मिलेगा?" }, a: { en: "Call or WhatsApp us, attend a free demo class, then meet the teacher to enrol.", hi: "हमें कॉल या WhatsApp करें, एक फ्री डेमो क्लास अटेंड करें, फिर दाखिले के लिए शिक्षक से मिलें।" } },
    { topic: "admission" as FaqTopic, q: { en: "Can my child join in the middle of the year?", hi: "क्या बच्चा साल के बीच में जुड़ सकता है?" }, a: P("Yes / No — and how catch-up works.", "हाँ / नहीं — और छूटी पढ़ाई कैसे पूरी होती है।") },
    { topic: "classes" as FaqTopic, q: { en: "How many students are in a batch?", hi: "एक बैच में कितने विद्यार्थी होते हैं?" }, a: P("Each batch has up to __ students.", "हर बैच में अधिकतम __ विद्यार्थी होते हैं।") },
    { topic: "classes" as FaqTopic, q: { en: "What are the class timings?", hi: "क्लास का समय क्या है?" }, a: P("Batch timings for each standard.", "हर कक्षा के बैच का समय।") },
    { topic: "classes" as FaqTopic, q: { en: "Do you take tests?", hi: "क्या आप टेस्ट लेते हैं?" }, a: { en: "Yes. There are weekly tests in class and online quizzes on our student app.", hi: "हाँ। क्लास में साप्ताहिक टेस्ट होते हैं और स्टूडेंट ऐप पर ऑनलाइन क्विज़ भी।" } },
    { topic: "fees" as FaqTopic, q: { en: "What are the fees?", hi: "फीस कितनी है?" }, a: P("Fees per standard, or 'please call us for fee details'.", "हर कक्षा की फीस, या 'फीस की जानकारी के लिए कॉल करें'।") },
    { topic: "fees" as FaqTopic, q: { en: "How can fees be paid?", hi: "फीस कैसे जमा कर सकते हैं?" }, a: P("Cash / UPI / bank transfer, by the __ of each month.", "नकद / UPI / बैंक ट्रांसफ़र, हर महीने की __ तारीख तक।") },
    { topic: "app" as FaqTopic, q: { en: "What is the student app?", hi: "स्टूडेंट ऐप क्या है?" }, a: { en: "Students and parents will see homework, quizzes, notes and fees on their phone. It is coming soon.", hi: "विद्यार्थी और अभिभावक अपने फ़ोन पर होमवर्क, क्विज़, नोट्स और फीस देख सकेंगे। यह जल्द आ रहा है।" } },
    { topic: "app" as FaqTopic, q: { en: "How do we log in?", hi: "लॉगिन कैसे करें?" }, a: { en: "After admission, we share a login with the student's phone number and a password.", hi: "दाखिले के बाद हम विद्यार्थी के फ़ोन नंबर और पासवर्ड से लॉगिन देंगे।" } },
  ],

  resources: [
    { title: P("Fractions worksheet", "भिन्न वर्कशीट"), std: 6 as Standard, subject: MATHS, type: "worksheet" as ResourceType, url: null as string | null },
    { title: P("Plant cell notes", "पादप कोशिका नोट्स"), std: 8 as Standard, subject: SCIENCE, type: "notes" as ResourceType, url: null as string | null },
    { title: P("Sample paper", "सैंपल पेपर"), std: 10 as Standard, subject: MATHS, type: "sample" as ResourceType, url: null as string | null },
  ],

  // TODO(owner): YouTube video ID (the part after v=). Section is hidden while null.
  video: { youtubeId: null as string | null },

  legal: {
    businessName: P("Registered name of the class", "क्लास का पंजीकृत नाम"),
    ownerName: P("Owner's name", "संचालक का नाम"),
    city: P("City, State", "शहर, राज्य"),
    updated: "2026-12-07",
  },
};
