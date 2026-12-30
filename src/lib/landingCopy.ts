import type { AppLanguage } from '../types/driveease';

const en = {
  skip: 'Skip to main content',
  nav: { home: 'Home', services: 'Explore Services', how: 'How It Works', help: 'Help & Support', menu: 'Menu', enter: 'Enter Portal' },
  hero: {
    eyebrow: 'Driving licence services, redesigned around citizens',
    title: 'Your Driving Licence Journey, Made Simpler.',
    body: 'DriveEase makes driving licence services easier to understand, access and manage, from checking what you need to tracking your application.',
    explore: 'Explore Services',
    enter: 'Enter DriveEase',
    points: ['Plain-language guidance', 'Document checklist before you apply', 'English and Hindi'],
    photoAlt: 'Driving test track used for Indian driving licence tests',
  },
  services: {
    title: 'What would you like to do?',
    body: 'Choose a service to open its guided application.',
    start: 'Start application',
    all: 'Compare all services, fees and documents',
    unsure: 'Not sure which one you need? Use the Service Finder',
    items: {
      'new-ll': ['Learner’s Licence', 'Your first step to learning to drive legally on Indian roads.'],
      'new-dl': ['Permanent Driving Licence', 'Apply after holding a Learner’s Licence, then take the driving test.'],
      'dl-renewal': ['DL Renewal', 'Renew a licence that is expiring soon or has already expired.'],
      'duplicate-dl': ['Duplicate Driving Licence', 'Replace a licence that is lost, stolen or damaged.'],
      'address-change': ['Address Change', 'Update the address recorded on your driving licence.'],
      idp: ['International Driving Permit', 'Get a permit to drive abroad alongside your Indian licence.'],
    } as Record<string, [string, string]>,
  },
  how: {
    title: 'How DriveEase works',
  },
  walk: {
    intro: 'Seven steps from arriving here to getting help. Move through them at your own pace.',
    then: 'What happens next', back: 'Back', next: 'Next step', restart: 'Restart', open: 'Open this page', live: 'Take the live tour on the dashboard',
    steps: [
      ['Enter DriveEase', 'Choose demo login, or explore the demo dashboard without an account.', 'The dashboard opens with a clearly labelled sample workspace.'],
      ['Explore licence services', 'Open Explore Services, or use the Service Finder if you are unsure.', 'Pick a service to see what it involves.'],
      ['Check eligibility and requirements', 'Answer the Service Finder questions to see which service fits you.', 'You get a recommendation with what to prepare.'],
      ['Follow the document checklist', 'Open the Document Centre and see which documents are ready or need attention.', 'Fix anything flagged before you apply.'],
      ['Complete the application', 'Fill the guided form one section at a time.', 'Your draft is saved, so you can return to it.'],
      ['Track your application', 'Open My Applications to see each stage and pending action.', 'The status tells you what to do next, such as booking an appointment.'],
      ['Get help and support', 'Read the FAQs or ask the Help Assistant.', 'Return to your application with your question answered.'],
    ],
  },
  entry: {
    title: 'Enter DriveEase', sub: 'Sign in with the demo account, or look around without one.', back: 'Back to home',
    login: 'Demo login', id: 'Email or mobile number', password: 'Password', submit: 'Log in',
    note: 'This is a demonstration login, not secure authentication. Do not enter a real password.',
    creds: 'Demo account', fill: 'Fill demo details', error: 'Those details do not match the demo account. Use “Fill demo details”.',
    google: 'Sign in with Google (real account)', demoTitle: 'Explore demo dashboard', demoBody: 'For evaluators and visitors. No account needed. Opens the dashboard with sample applications, documents and appointments.', demo: 'Explore demo dashboard',
  },
  why: {
    title: 'Why DriveEase',
    body: 'Built to reduce repeat visits, rejected uploads and guesswork.',
    items: [
      ['Simpler applications', 'A step-by-step form in everyday language.'],
      ['Document readiness', 'Know which documents are ready and which need attention.'],
      ['Application tracking', 'See where your application stands and what happens next.'],
      ['Appointment preparation', 'A checklist for your RTO visit or driving test slot.'],
      ['Multilingual access', 'Switch between English and Hindi at any time.'],
      ['Citizen-friendly guidance', 'Simple Mode, larger text and a built-in Help Assistant.'],
    ],
  },
  help: {
    title: 'Need help before you begin?',
    body: 'Get answers about services, documents and next steps.',
    faq: 'Read FAQs and guidance',
    assistant: 'Ask the Help Assistant',
  },
  footer: {
    tagline: 'A citizen-first redesign concept for driving licence services.',
    links: 'Explore',
    important: 'Important',
    disclaimer: 'DriveEase is a prototype redesign. It is not an official government portal and is not affiliated with or operated by the Government of India. Do not rely on it for real applications or payments. Rules, fees and approvals are decided by your State Transport Department through Parivahan / Sarathi.',
    official: 'Visit the official Parivahan website',
  },
};

const hi: typeof en = {
  skip: 'मुख्य सामग्री पर जाएँ',
  nav: { home: 'होम', services: 'सेवाएँ देखें', how: 'यह कैसे काम करता है', help: 'सहायता', menu: 'मेनू', enter: 'पोर्टल खोलें' },
  hero: {
    eyebrow: 'नागरिकों को ध्यान में रखकर बनाई गई ड्राइविंग लाइसेंस सेवाएँ',
    title: 'आपकी ड्राइविंग लाइसेंस यात्रा, अब और आसान।',
    body: 'DriveEase ड्राइविंग लाइसेंस सेवाओं को समझना, उपयोग करना और संभालना आसान बनाता है, ज़रूरी जानकारी से लेकर आवेदन की स्थिति तक।',
    explore: 'सेवाएँ देखें',
    enter: 'DriveEase खोलें',
    points: ['सरल भाषा में मार्गदर्शन', 'आवेदन से पहले दस्तावेज़ सूची', 'हिंदी और अंग्रेज़ी'],
    photoAlt: 'भारतीय ड्राइविंग लाइसेंस परीक्षा का ट्रैक',
  },
  services: {
    title: 'आप क्या करना चाहते हैं?',
    body: 'मार्गदर्शित आवेदन खोलने के लिए एक सेवा चुनें।',
    start: 'आवेदन शुरू करें',
    all: 'सभी सेवाओं की फ़ीस और दस्तावेज़ देखें',
    unsure: 'तय नहीं कर पा रहे? सेवा खोजक का उपयोग करें',
    items: {
      'new-ll': ['लर्नर लाइसेंस', 'भारतीय सड़कों पर कानूनी रूप से गाड़ी सीखने का पहला कदम।'],
      'new-dl': ['स्थायी ड्राइविंग लाइसेंस', 'लर्नर लाइसेंस के बाद आवेदन करें और ड्राइविंग टेस्ट दें।'],
      'dl-renewal': ['लाइसेंस नवीनीकरण', 'समाप्त हो चुके या होने वाले लाइसेंस को नवीनीकृत करें।'],
      'duplicate-dl': ['डुप्लीकेट ड्राइविंग लाइसेंस', 'खोए, चोरी हुए या खराब लाइसेंस के बदले नया पाएँ।'],
      'address-change': ['पता परिवर्तन', 'ड्राइविंग लाइसेंस पर दर्ज पता बदलें।'],
      idp: ['अंतरराष्ट्रीय ड्राइविंग परमिट', 'भारतीय लाइसेंस के साथ विदेश में गाड़ी चलाने का परमिट।'],
    },
  },
  how: {
    title: 'DriveEase कैसे काम करता है',
  },
  walk: {
    intro: 'यहाँ पहुँचने से लेकर सहायता पाने तक के सात चरण। अपनी गति से आगे बढ़ें।',
    then: 'इसके बाद', back: 'पीछे', next: 'अगला चरण', restart: 'फिर से शुरू करें', open: 'यह पेज खोलें', live: 'डैशबोर्ड पर लाइव टूर लें',
    steps: [
      ['DriveEase में प्रवेश', 'डेमो लॉगिन चुनें, या बिना खाते के डेमो डैशबोर्ड देखें।', 'नमूना डेटा वाला डैशबोर्ड खुलता है।'],
      ['लाइसेंस सेवाएँ देखें', 'सेवाएँ पेज खोलें, या तय न हो तो सेवा खोजक का उपयोग करें।', 'किसी सेवा को चुनकर उसकी जानकारी देखें।'],
      ['पात्रता और ज़रूरतें जाँचें', 'सेवा खोजक के सवालों के जवाब दें।', 'आपको सही सेवा और तैयारी की जानकारी मिलती है।'],
      ['दस्तावेज़ सूची देखें', 'दस्तावेज़ केंद्र में देखें कि कौन से दस्तावेज़ तैयार हैं।', 'आवेदन से पहले कमियाँ ठीक करें।'],
      ['आवेदन पूरा करें', 'मार्गदर्शित फ़ॉर्म एक-एक भाग करके भरें।', 'आपका ड्राफ़्ट सहेजा जाता है।'],
      ['आवेदन की स्थिति देखें', 'मेरे आवेदन में हर चरण और लंबित काम देखें।', 'स्थिति बताती है कि आगे क्या करना है।'],
      ['सहायता पाएँ', 'सामान्य प्रश्न पढ़ें या सहायक से पूछें।', 'जवाब पाकर आवेदन पर लौटें।'],
    ],
  },
  entry: {
    title: 'DriveEase में प्रवेश करें', sub: 'डेमो खाते से लॉगिन करें, या बिना खाते के देखें।', back: 'होम पर लौटें',
    login: 'डेमो लॉगिन', id: 'ईमेल या मोबाइल नंबर', password: 'पासवर्ड', submit: 'लॉग इन',
    note: 'यह केवल प्रदर्शन लॉगिन है, सुरक्षित प्रमाणीकरण नहीं। असली पासवर्ड न डालें।',
    creds: 'डेमो खाता', fill: 'डेमो विवरण भरें', error: 'विवरण डेमो खाते से मेल नहीं खाते। “डेमो विवरण भरें” दबाएँ।',
    google: 'Google से साइन इन (असली खाता)', demoTitle: 'डेमो डैशबोर्ड देखें', demoBody: 'मूल्यांकनकर्ताओं और आगंतुकों के लिए। खाते की ज़रूरत नहीं। नमूना आवेदन और दस्तावेज़ों वाला डैशबोर्ड खुलता है।', demo: 'डेमो डैशबोर्ड देखें',
  },
  why: {
    title: 'DriveEase क्यों',
    body: 'बार-बार के चक्कर, अस्वीकृत अपलोड और अनिश्चितता कम करने के लिए।',
    items: [
      ['आसान आवेदन', 'रोज़मर्रा की भाषा में चरण-दर-चरण फ़ॉर्म।'],
      ['दस्तावेज़ तैयारी', 'जानें कौन से दस्तावेज़ तैयार हैं और किन पर ध्यान देना है।'],
      ['आवेदन ट्रैकिंग', 'आवेदन की स्थिति और अगला कदम देखें।'],
      ['अपॉइंटमेंट की तैयारी', 'RTO विज़िट या ड्राइविंग टेस्ट के लिए चेकलिस्ट।'],
      ['बहुभाषी सुविधा', 'कभी भी हिंदी और अंग्रेज़ी के बीच बदलें।'],
      ['नागरिक-अनुकूल मार्गदर्शन', 'सरल मोड, बड़ा टेक्स्ट और सहायता सहायक।'],
    ],
  },
  help: {
    title: 'शुरू करने से पहले मदद चाहिए?',
    body: 'सेवाओं, दस्तावेज़ों और अगले कदमों के बारे में उत्तर पाएँ।',
    faq: 'सामान्य प्रश्न और मार्गदर्शन',
    assistant: 'सहायता सहायक से पूछें',
  },
  footer: {
    tagline: 'ड्राइविंग लाइसेंस सेवाओं का नागरिक-केंद्रित रीडिज़ाइन प्रस्ताव।',
    links: 'लिंक',
    important: 'महत्वपूर्ण',
    disclaimer: 'DriveEase एक प्रोटोटाइप रीडिज़ाइन है। यह आधिकारिक सरकारी पोर्टल नहीं है और न ही भारत सरकार से संबद्ध या संचालित है। वास्तविक आवेदन या भुगतान के लिए इस पर निर्भर न रहें। नियम, शुल्क और स्वीकृति आपका राज्य परिवहन विभाग परिवहन / सारथी के माध्यम से तय करता है।',
    official: 'आधिकारिक परिवहन वेबसाइट पर जाएँ',
  },
};

export const LANDING_COPY: Record<AppLanguage, typeof en> = { en, hi };
