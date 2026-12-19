// All site copy and data in one place. Add project links by filling `url`.

export const contact = {
  email: 'krishjain2911@gmail.com',
  phone: '+91 70217 86016',
  phoneHref: 'tel:+917021786016',
  linkedin: 'https://linkedin.com/in/thekrishjain',
  github: 'https://github.com/TheKrishJain/',
  resume: '/assets/Krish_Jain_Resume.pdf',
}

// Roles that roll past like opening credits in the hero
export const roles = ['Full-stack builder', 'QA engineer', 'Business analyst', 'AI product builder']

// Paragraph that lights up word by word as you scroll
export const story =
  'Since graduating, I’ve built a voice AI that sells from a catalogue of 10,000+ products, caught 100+ bugs before users ever saw them, run my own store on Amazon and led a team of 50+ brand ambassadors. I like making things, and I like making sure they work.'

export const stats = [
  { value: '9.87', label: 'CGPA, 6th of 284 in my batch' },
  { value: '100+', label: 'defects caught before release' },
  { value: '₹51K', label: 'revenue from my own store' },
  { value: '3,248+', label: 'community members grown from zero' },
]

export const sonakshi = {
  name: 'Sonakshi',
  kicker: 'Voice AI for retail',
  summary:
    'A shopper talks, Sonakshi listens, understands, recommends from a catalogue of 10,000+ products and answers out loud. I built it end to end and took it from prototype to a deployment-ready build for a retail client.',
  stack: ['Next.js', 'Node.js', 'Postgres', 'AWS'],
  steps: ['Speech to text', 'LLM dialogue', 'Product match', 'Text to speech'],
}

export const work = [
  { name: 'E2Q', does: 'Enquiry-to-quotation portal that speeds up quoting for manufacturers', stack: 'Prototype', year: '2026', img: '', url: '' },
  { name: 'Company website', does: 'Fast, SEO-optimised site built on Astro with 90+ Lighthouse scores', stack: 'Astro', year: '2026', img: '', url: '' },
  { name: 'VIDYA', does: 'Admissions chatbot that automated 50+ queries and cut admin workload by 40%', stack: 'Dialogflow, Django', year: '2024', img: '', url: '' },
  { name: 'WatchMyWealth', does: 'Income and expense tracker with live charts and Excel export', stack: 'Java, MySQL', year: '2023', img: '/media/work/watchmywealth.webp', url: '' },
  { name: 'Soffee', does: 'Responsive coffee product site with brand assets made in Photoshop', stack: 'HTML, CSS, JS', year: '2022', img: '/media/work/soffee.webp', url: '' },
]

export const stage = {
  title: 'Manufacturing Leaders’ India Summit 2026',
  text: 'I represented my team at the summit, spoke with 10+ manufacturing leaders about what slows their operations down, and turned those conversations into follow-up meetings.',
  shots: [
    { src: 'summit-podium', alt: 'Krish speaking at the summit podium' },
    { src: 'summit-point', alt: 'Krish on stage pointing at the summit backdrop' },
    { src: 'summit-stage', alt: 'Krish standing on the summit stage in a black suit' },
    { src: 'summit-podium-2', alt: 'Krish at the podium mid-sentence' },
    { src: 'summit-gesture', alt: 'Krish on stage gesturing toward the backdrop' },
  ],
}

export const experience = [
  {
    years: '2026 to now',
    org: 'Round Hole Square Peg',
    role: 'Junior full-stack builder',
    points: [
      'Built Sonakshi, a voice-to-voice retail assistant, from prototype to deployment-ready',
      'Led QA on an enterprise contract-management platform: 100+ defects fixed, 80% fewer post-launch issues',
      'Worked daily with outsourced developers, stakeholders and clients on requirements and change requests',
      'Prototyped an enquiry-to-quotation portal and built the company website',
    ],
  },
  {
    years: '2025–26',
    org: 'Stash21',
    role: 'Founder',
    points: ['₹51,000 in revenue in 5 months at around 10% net margin', '25+ DIY electronics products listed and sold on Amazon', 'Ran sourcing, listings, inventory, fulfilment and support myself'],
  },
  {
    years: '2022–24',
    org: 'Freelance',
    role: 'Content and digital growth',
    points: ['Onomatopizza: 50+ posts, 50,000+ impressions, Instagram grown from zero to 1,000+', 'ChaosControlCafe: 30+ posts reaching 19,000+ accounts organically'],
  },
  {
    years: '2022–23',
    org: 'IEEE Young Professionals, Bombay',
    role: 'Full-stack developer intern',
    points: ['Led a team of 8 developers and delivered milestones on time', 'Owned frontend and UI/UX design in Figma'],
  },
  {
    years: '2021–22',
    org: 'Akudo',
    role: 'Community management intern',
    points: ['Grew the Discord community from zero to 3,248+ members', 'Promoted to lead 50+ brand ambassadors across India'],
  },
]

export const education = [
  ['Mumbai University rank', '32nd of 11,238 (top 0.28%)'],
  ['CGPA', '9.87 / 10, Vidyalankar School of Information Technology, 2022–25'],
  ['College rank', '6th of 284, first in division in Semesters II, III and IV'],
  ['Certified', 'AWS Cloud Practitioner, OutSystems AI Specialist, Six Sigma White Belt'],
  ['Also', 'IELTS 7.5, Aspire Leaders Program, merit tuition waiver from CSU Monterey Bay'],
]

export const certificates = [
  { slug: 'internal-rank', title: 'Internal academic rank', note: '6th of 284, VSIT', tall: true },
  { slug: 'vsit-lor2', title: 'Letter of recommendation', note: 'Dr. Asif Rampurawala, VSIT', tall: true },
  { slug: 'vsit-lor1', title: 'Letter of recommendation', note: 'Prof. Leena Jadhav, VSIT', tall: true },
  { slug: 'akudo-lor', title: 'Letter of recommendation', note: 'Sajal Khanna, CEO, Akudo', tall: true },
  { slug: 'aspire-grad-cert', title: 'Aspire Leaders Program', note: 'Graduate' },
  { slug: 'google', title: 'Google Cloud Platform', note: 'Business Professional, 2020' },
  { slug: 'vsit-sem-2-cert', title: 'First in division', note: 'Semester II' },
  { slug: 'vsit-sem-3-cert', title: 'First in division', note: 'Semester III' },
  { slug: 'vsit-sem4-cert', title: 'First in division', note: 'Semester IV' },
  { slug: 'project-doc', title: 'Project certificate', note: 'AI chatbot, VIDYA', tall: true },
  { slug: 'tantravihar', title: 'Tantravihar 2024–25', note: 'Project exhibition', tall: true },
  { slug: 'akudo-internship', title: 'Akudo internship', note: '10 months' },
  { slug: 'akudo-cert-of-mentor', title: 'Mentor', note: 'Akudo Teen Influencer Programme' },
  { slug: 'akudo-cert', title: 'Teen Influencer Programme', note: 'Akudo' },
]

// Verbatim lines from recommendation letters (the full letters are on the board)
export const quotes = [
  {
    text: 'One of the most outstanding students I have mentored.',
    who: 'Prof. Leena Jadhav',
    role: 'Assistant Professor, VSIT',
    slug: 'vsit-lor1',
  },
  {
    text: 'His analytical mindset and calm demeanor allowed him to navigate challenges with maturity and patience.',
    who: 'Dr. Asif Rampurawala',
    role: 'Vice Principal and Head of IT and Data Science, VSIT',
    slug: 'vsit-lor2',
  },
  {
    text: 'Completed all tasks with perfection and also gave us valuable suggestions which helped us grow.',
    who: 'Sajal Khanna',
    role: 'CEO and Co-founder, Akudo',
    slug: 'akudo-lor',
  },
]
