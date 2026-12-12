import { Compass, GraduationCap, FileText, Plane, BookOpen, Globe } from 'lucide-react'

export const SERVICES = [
  {
    slug: 'study-visa',
    icon: BookOpen,
    title: 'Study Abroad',
    // Header photo: put the file in public/images/ and match the name and extension exactly.
    image: '/images/study-abroad.jpeg',
    desc: 'Clear, step-by-step study visa guidance: documents, applications and interview preparation for your destination.',
    longDesc:
      'Applying for a student visa can feel confusing, with different rules, documents and deadlines for every country. Our consultants explain the whole process in plain language and guide you through each requirement, based on the latest official information. A study visa is usually the final step after you receive an offer from a university, so we help you understand the documents involved, such as your offer letter, academic records and financial documents, and prepare a complete, well-organised application. The final decision always rests with the embassy or immigration authority.',
    points: [
      'Overview of study visa requirements by destination',
      'Personalised checklist for academic and financial documents, with a check before you submit',
      'Guidance on visa forms, appointments and online portals',
      'Interview preparation with practice questions and practical tips',
      'Advice on next steps after your visa decision, including pre-departure planning',
    ],
    provides: [
      {
        title: 'Visa Guidance',
        desc: 'We explain the visa process clearly, so you know what to do at every step.',
        items: [
          'Explanation of visa requirements for your destination',
          'Guidance on financial documents and proof of funds',
          'Help with visa forms, online portals and appointments',
          'Mock interview practice and confidence-building tips',
        ],
      },
      {
        title: 'Application Support',
        desc: 'We help you prepare a complete, accurate application before you submit.',
        items: [
          'Personalised document checklist for your country and university',
          'Help collecting, organising and checking your documents',
          'Support completing university and visa application forms',
          'Guidance on statements and supporting material',
          'Reminders for deadlines, intakes and next steps',
        ],
      },
    ],
    destinations: [
      { name: 'United Kingdom', note: 'Bachelor’s usually 3 years, taught Master’s usually 1 year. The visa needs an approved English test and proof of funds held in your account for a set period.' },
      { name: 'Germany', note: 'Many public universities offer programmes with low or no tuition fees, with a wide choice of English-taught Master’s. Proof of funds is commonly shown through a blocked account.' },
      { name: 'Cyprus', note: 'English-taught programmes at a range of universities in an international study environment. We guide you on admission and the documents needed for your visa after you receive an offer.' },
      { name: 'Hungary', note: 'Many English-taught programmes at public universities, plus the Stipendium Hungaricum scholarship route through HEC for eligible students.' },
      { name: 'Ireland', note: 'Main intake is September. A first tuition instalment is usually needed before you apply for the visa.' },
      { name: 'Romania', note: 'Bachelor’s after Intermediate / A-Levels and Master’s after a 4-year BS. A Letter of Acceptance from the Ministry of Education is needed before the visa.' },
      { name: 'Lithuania', note: 'English-taught programmes such as those at Klaipėda University. A tuition deposit is usually paid before the residence permit application.' },
      { name: 'Other European Countries', note: 'Options in countries such as Italy and more. Intakes, fees and visa rules differ by country, so we help you compare and choose.' },
    ],
    documents: [
      'Valid passport and Admission / offer letter from the university',
      'Academic documents (Matric, Intermediate, BS transcripts and degrees)',
      'English proof such as IELTS, where the university or country requires it',
      'Bank statements in your own or a parent’s / sponsor’s account',
      'Tuition deposit receipt, where applicable',
      'Health insurance and accommodation details, where required',
      'Medical or TB test, where required (for example, for the UK)',
      'Passport-size photographs',
    ],
    tips: [
      'Start early: visa processing can take from a few weeks to a couple of months depending on the country.',
      'Main intake is September; some universities also offer January / February.',
      'Keep copies of every document, both printed and digital.',
      'Keep records showing the source of any large bank deposits.',
      'Check the official requirements of your destination, since rules can change.',
      'Book your consultation before you apply, so your file is right the first time.',
      'Check your passport validity early and renew it if needed.',
      'Book your English test early so your result is ready before you apply.',
    ],
    steps: [
      { title: 'Initial consultation', text: 'We review your profile, goals and budget.' },
      { title: 'Choose destination and course', text: 'We help you compare options that suit you.' },
      { title: 'Apply to universities', text: 'We support your forms and documents.' },
      { title: 'Prepare your visa file', text: 'Document checks, forms and interview practice.' },
      { title: 'Plan your departure', text: 'We explain the next steps after your decision.' },
    ],
    faqs: [
      { q: 'What does MIR help with for a study visa?', a: 'We explain the visa process, prepare a personalised document checklist, help you complete forms and appointments, and offer interview practice. We also guide you on the next steps after your visa decision.' },
      { q: 'When should I apply for my study visa?', a: 'A study visa is usually applied for after you receive an offer or admission letter from a university. Processing time differs by country, so we suggest starting your document preparation early.' },
      { q: 'Which documents do I need?', a: 'Commonly you need a valid passport, your offer letter, academic documents, bank statements and, where required, an English test result and a tuition deposit receipt. Your exact checklist depends on the country and university, and we confirm it in your consultation.' },
      { q: 'Can you guarantee my visa?', a: 'No. Visa decisions are made only by the embassy or immigration authority of each country. Our role is to help you prepare a complete, well-organised application. Please be careful of anyone who promises a guaranteed visa.' },
      { q: 'Do I need IELTS or another English test?', a: 'It depends on the country, university and programme. The United Kingdom, for example, requires an approved English test for the visa. Tell us your destination and course and we will confirm what applies to you.' },
      { q: 'How much money do I need to show?', a: 'Proof of funds differs by country and sometimes by city and course length. We will explain the requirement for your destination, and how long the funds usually need to stay in your account.' },
      { q: 'Can my parents or a sponsor support my finances?', a: 'In many cases, yes. Bank statements can be from your own or a parent’s or sponsor’s account, but the rules vary by country. We will guide you on what proof to prepare.' },
      { q: 'Do you help with university admission too?', a: 'Yes. We can guide you through choosing a destination and course, and support your university application and documents before the visa stage.' },
      { q: 'Will you help me prepare for the visa interview?', a: 'Yes, where an interview is required. We offer mock interview practice and practical tips so you know what to expect.' },
      { q: 'How can I start if I don’t want to call?', a: 'You can send us a message on WhatsApp or fill in the inquiry form on our Contact page, and we will reply with the next steps. You can also visit our office in Gujrat.' },
    ],
  },
  {
    slug: 'visit-visa',
    icon: Globe,
    title: 'Visit Visa',
    image: '/images/visit-visa.jpeg',
    desc: 'Get guidance on visit and tourist visa requirements, documentation and application steps for your travel plans.',
    longDesc:
      'Visit visas cover travel for tourism, meeting family or short business trips. Each country has its own rules, so we help you understand the right category, the documents typically requested and how to present your application clearly. Final decisions are made by the embassy or immigration authority.',
    points: [
      'Help identifying the right visit visa category',
      'Checklist for travel, financial and personal documents',
      'Guidance on application forms and appointment steps',
    ],
  },
]