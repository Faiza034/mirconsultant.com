import { Compass, GraduationCap, FileText, Plane } from 'lucide-react'

export const SERVICES = [
  { slug: 'study-options', icon: Compass, title: 'Study Options',
    desc: 'Explore suitable study destinations, universities and academic programs according to your educational background and goals.',
    longDesc: 'Choosing where and what to study is the first big decision. We look at your academic background, interests and goals, then walk you through suitable destinations, universities and programs so you can compare your options clearly.',
    points: ['Review of your academic background and interests', 'Overview of destinations and study levels', 'Help shortlisting programs that fit your goals'] },
  { slug: 'admission-guidance', icon: GraduationCap, title: 'Admission Guidance',
    desc: 'Get assistance in understanding admission requirements and selecting suitable academic opportunities.',
    longDesc: 'Admission requirements differ by university, program and country. We help you understand what each institution asks for, when applications open and how to match your profile to suitable opportunities.',
    points: ['Explanation of entry requirements', 'Guidance on intakes and timelines', 'Support in comparing options'] },
  { slug: 'application-support', icon: FileText, title: 'Application Support',
    desc: 'Receive guidance with application forms, documentation and university application procedures.',
    longDesc: 'A strong application is complete, accurate and on time. We guide you through application forms, document preparation and university procedures so you know what to submit and when.',
    points: ['Document checklists', 'Help completing application forms', 'Guidance on statements and supporting material'] },
  { slug: 'visa-guidance', icon: Plane, title: 'Visa Guidance',
    desc: 'Understand visa documentation requirements and receive guidance for preparing your visa application.',
    longDesc: 'Visa requirements are set by the authorities of each country and can change. We help you understand the documentation involved and prepare your application, while the final decision always rests with the authorities.',
    points: ['Overview of the visa process', 'Documentation preparation guidance', 'Information on next steps after admission'] },
]