// All site copy and data in one place. Add links to projects by filling `url`.

export const contact = {
  email: 'krishjain2911@gmail.com',
  phone: '+91 70217 86016',
  phoneHref: 'tel:+917021786016',
  linkedin: 'https://linkedin.com/in/thekrishjain',
  github: 'https://github.com/TheKrishJain/',
  resume: '/assets/Krish_Jain_Resume.pdf',
}

export const sheets = [
  { id: 'top', name: 'Assembly' },
  { id: 'spec', name: 'Specification' },
  { id: 'build', name: 'Build' },
  { id: 'inspection', name: 'Inspection' },
  { id: 'floor', name: 'On the floor' },
  { id: 'record', name: 'Track record' },
  { id: 'certificates', name: 'Certificates' },
  { id: 'contact', name: 'Sign-off' },
]

export const spec = [
  ['University rank', '32nd of 11,238 B.Sc. IT examinees, Mumbai University 2025'],
  ['CGPA', '9.87 / 10, Vidyalankar School of Information Technology'],
  ['College rank', '6th of 284 in the 2022–25 batch, top 2%'],
  ['Semester results', 'First in division in Semesters II, III and IV'],
  ['Grades', 'Top grade O in 55 of 60 subjects'],
  ['English', 'IELTS band 7.5'],
  ['Scholarship', 'Merit-based non-resident tuition waiver, CSU Monterey Bay'],
  ['Certified', 'AWS Cloud Practitioner, OutSystems AI Specialist, Six Sigma White Belt, Google Cloud Business Professional'],
  ['Programs', 'Aspire Leaders Program graduate'],
]

export const sonakshi = {
  name: 'Sonakshi',
  summary:
    'A voice-to-voice retail assistant. A shopper talks, Sonakshi listens, understands, recommends from a catalogue of 10,000+ products and answers out loud. I built it end to end and took it from prototype to a deployment-ready build for a retail client.',
  stack: ['Next.js', 'Node.js', 'Postgres', 'AWS'],
  steps: [
    { label: 'Shopper speaks' },
    { label: 'Speech to text' },
    { label: 'LLM dialogue' },
    { label: 'Recommends from 10,000+ products' },
    { label: 'Text to speech' },
    { label: 'Sonakshi answers' },
  ],
}

export const parts = [
  {
    no: 'P-02',
    name: 'E2Q automation portal',
    does: 'Turns manufacturers’ customer enquiries into quotations faster',
    stack: 'Client work at RHSP',
    year: '2026',
    status: 'Prototype',
    url: '',
  },
  {
    no: 'P-03',
    name: 'Round Hole Square Peg website',
    does: 'Fast, SEO-optimised company site with 90+ Lighthouse scores',
    stack: 'Astro',
    year: '2026',
    status: 'Shipped',
    url: '',
  },
  {
    no: 'P-04',
    name: 'VIDYA',
    does: 'Admissions chatbot that automated 50+ queries and cut admin workload by 40%',
    stack: 'Dialogflow, Django',
    year: '2024',
    status: 'Final-year project',
    url: '',
  },
  {
    no: 'P-05',
    name: 'WatchMyWealth',
    does: 'Income and expense tracker with live charts and Excel export',
    stack: 'Java, MySQL, JFreeChart',
    year: '2023',
    status: 'Personal build',
    url: '',
  },
  {
    no: 'P-06',
    name: 'Soffee',
    does: 'Responsive coffee product site, brand assets designed in Photoshop',
    stack: 'HTML, CSS, JavaScript',
    year: '2022',
    status: 'Personal build',
    url: '',
  },
]

export const inspection = {
  context:
    'Enterprise smart-contract lifecycle management platform for a housing finance client, built with an outsourced development team.',
  checks: [
    'Logged and drove to closure 100+ functional and UI defects before release',
    'Cut post-launch client issues by 80%',
    'Wrote the user stories, test cases and training documentation',
    'Worked daily with developers, stakeholders and the client to clarify requirements',
    'Coordinated change requests through Agile delivery, from requirements to deployment',
  ],
}

export const floorShots = [
  { src: 'summit-point', alt: 'Krish on stage pointing to the Round Hole Square Peg logo on the summit backdrop', caption: 'Association partner: Round Hole Square Peg' },
  { src: 'summit-podium', alt: 'Krish speaking at the summit podium', caption: 'At the podium' },
  { src: 'summit-stage', alt: 'Krish standing on the summit stage in a black suit', caption: 'On stage' },
  { src: 'summit-podium-2', alt: 'Krish at the podium mid-sentence', caption: 'Talking bottlenecks' },
  { src: 'summit-gesture', alt: 'Krish on stage gesturing toward the backdrop', caption: 'Walking the floor' },
]

export const record = [
  {
    years: '2025–26',
    org: 'Stash21',
    role: 'Founder and operator',
    figure: '₹51,000',
    figureNote: 'revenue in 5 months',
    points: ['25+ products listed and sold on Amazon', 'Around 10% net profit margin', 'Sourcing, listings, inventory, fulfilment and customer queries, all handled myself'],
  },
  {
    years: '2022–24',
    org: 'Freelance digital growth',
    role: 'Content strategy for food and beverage brands',
    figure: '50,000+',
    figureNote: 'impressions for Onomatopizza',
    points: ['Onomatopizza: 50+ posts, Instagram grown from zero to 1,000+ followers', 'ChaosControlCafe: 30+ posts reaching 19,000+ accounts organically', 'Iterated formats from post analytics: test, measure, refine'],
  },
  {
    years: '2022–23',
    org: 'IEEE Young Professionals, Bombay Section',
    role: 'Full-stack developer intern',
    figure: '8',
    figureNote: 'developers led',
    points: ['Planned, coordinated and delivered project milestones on time', 'Owned frontend and UI/UX design, interfaces designed in Figma'],
  },
  {
    years: '2021–22',
    org: 'Akudo',
    role: 'Community management intern, 10 months',
    figure: '3,248+',
    figureNote: 'Discord members, from zero',
    points: ['Promoted to lead 50+ brand ambassadors across India', 'Ran community events at scale', 'Tested the app with the product team before releases'],
  },
]

export const certificates = [
  { group: 'Academic', items: [
    { slug: 'internal-rank', title: 'Internal academic rank', note: '6th of 284, VSIT 2022–25', tall: true },
    { slug: 'vsit-sem-2-cert', title: 'First in division', note: 'Semester II, 2022–23' },
    { slug: 'vsit-sem-3-cert', title: 'First in division', note: 'Semester III, 2023–24' },
    { slug: 'vsit-sem4-cert', title: 'First in division', note: 'Semester IV, 2023–24' },
    { slug: 'project-doc', title: 'Project certificate', note: 'AI chatbot for college website', tall: true },
    { slug: 'tantravihar', title: 'Tantravihar 2024–25', note: 'Intercollegiate project exhibition', tall: true },
  ]},
  { group: 'Recommendations', items: [
    { slug: 'vsit-lor2', title: 'Letter of recommendation', note: 'Dr. Asif Rampurawala, Head of IT and Data Science', tall: true },
    { slug: 'vsit-lor1', title: 'Letter of recommendation', note: 'Prof. Leena Jadhav, VSIT', tall: true },
    { slug: 'akudo-lor', title: 'Letter of recommendation', note: 'Sajal Khanna, CEO, Akudo', tall: true },
  ]},
  { group: 'Programs and internships', items: [
    { slug: 'aspire-grad-cert', title: 'Aspire Leaders Program', note: 'Graduate, both modules' },
    { slug: 'google', title: 'Google Cloud Platform', note: 'Business Professional accreditation, 2020' },
    { slug: 'akudo-internship', title: 'Akudo internship', note: '10 months, Sept to June' },
    { slug: 'akudo-cert-of-mentor', title: 'Mentor', note: 'Akudo Teen Influencer Programme' },
    { slug: 'akudo-cert', title: 'Teen Influencer Programme', note: 'Akudo, completion' },
  ]},
]
