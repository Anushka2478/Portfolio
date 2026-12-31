// Facts used across the site. Source of truth: Anushka's resume (public/Anushka-Srivastava-Resume.pdf).
// Keep these in sync with the resume — recruiters compare the two.

export const PROFILE = {
  name: 'Anushka Srivastava',
  title: 'UI/UX Designer',
  designation: 'Deputy Team Lead – UX Engineering',
  company: 'HABOT CONNECT',
  experience: '3+ years',
  location: 'Lucknow, India',
  positioning: 'Designing intuitive digital experiences and scalable enterprise products through UX architecture, interaction design and design systems.',
};

export const SITE_NAME = 'Anushka Srivastava — UI/UX Designer Portfolio';
/** Titles people search for. The headline stays UI/UX Designer; the rest are honest synonyms of the same work. */
export const RELATED_TITLES = ['Product Designer', 'User Experience Designer', 'User Interface Designer'];
/** From the resume's Core Skills (plus Design Thinking, which Anushka listed herself). */
export const SKILLS = ['Figma', 'UX research', 'Wireframing', 'Prototyping', 'Design systems', 'Design tokens', 'Figma Variables', 'Dashboard design', 'Responsive design', 'Information architecture', 'Interaction design', 'Accessibility (WCAG)', 'Design thinking', 'AI-assisted design', 'Developer handoff'];
/**
 * Google Search Console: paste the content value of the "HTML tag" verification method here
 * (only the token, e.g. 'AbC123…'), rebuild and push. Leave empty until you have it.
 */
export const GOOGLE_SITE_VERIFICATION = '';

export const EMAIL = 'anushkasrivastava.2478@gmail.com';
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from your portfolio')}`;
export const LINKEDIN = 'https://www.linkedin.com/in/anushka-srivastava-010a69297/';
export const RESUME = 'Anushka-Srivastava-Resume.pdf';
export const RESUME_NAME = 'Anushka-Srivastava-UI-UX-Designer-Resume.pdf';
/** Public profiles that are definitely Anushka's (used for schema.org sameAs). Add Dribbble/Behance here when you have them. */
export const PROFILES = [LINKEDIN];

/** Global navigation. Hrefs are relative to the site base. */
export const NAV = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'design-systems', label: 'Design systems', href: '#design-systems' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/** Reading order for case studies: professional work first, then concepts by relevance. */
export const WORK_ORDER = [
  { slug: 'habot-connect', name: 'HABOT CONNECT', kind: 'Professional' as const, type: 'Enterprise HRMS & team workspace' },
  { slug: 'kosh', name: 'Kosh', kind: 'Concept' as const, type: 'Mobile app · Fintech' },
  { slug: 'relay', name: 'Relay', kind: 'Concept' as const, type: 'Web app · AI workflows' },
  { slug: 'pulsewise', name: 'Pulsewise', kind: 'Concept' as const, type: 'Health · App + console' },
  { slug: 'hyra', name: 'Hyra', kind: 'Concept' as const, type: 'Web app · HR dashboard' },
  { slug: 'promptjuice', name: 'Promptjuice', kind: 'Concept' as const, type: 'Website · Learning' },
];
/** Concepts kept online but taken out of the selected work, the sitemap and search (noindex). Empty: every concept is shown. */
export const ARCHIVED: string[] = [];
export const neighbours = (slug: string) => {
  const i = WORK_ORDER.findIndex((w) => w.slug === slug);
  const n = WORK_ORDER.length;
  if (i < 0) return { prev: WORK_ORDER[n - 1], next: WORK_ORDER[0] };
  return { prev: WORK_ORDER[(i - 1 + n) % n], next: WORK_ORDER[(i + 1) % n] };
};

export const EXPERIENCE = [
  {
    role: 'Deputy Team Lead – UX Engineering', org: 'HABOT CONNECT', when: '2025 – present', current: true,
    points: [
      'Lead UI/UX design for the HRMS Portal and internal workflow tools, from requirements and user research to wireframes, high-fidelity UI and developer handoff.',
      'Redesigned internal workflows to replace manual steps with automated ones, for HR and operations users.',
      'Introduced AI-assisted tools (Figma AI, Gemini, ChatGPT) into the team’s design process and documented the workflow; designs were delivered 30% faster.',
      'Design and maintain Figma design systems, and work with developers to ship them as reusable, consistent UI components.',
      'Plan and review the team’s design work, manage timelines and communicate design decisions to stakeholders.',
    ],
  },
  {
    role: 'Subtrack Owner & Team Manager', org: 'HABOT CONNECT', when: '2024 – 2025',
    points: ['Owned a product sub-track end to end and managed its team: priorities, planning and tracking against deadlines.', 'Coordinated design and development to deliver features on time and improve team processes.'],
  },
  {
    role: 'Freelance UI/UX Designer', org: 'Self-employed', when: '2022 – 2024',
    points: ['Designed websites, mobile apps and dashboards for clients, from discovery and wireframes to final UI.', 'Built and launched client websites in Framer and WordPress; managed scope, communication and timelines.'],
  },
  { role: 'UI/UX Design Intern', org: 'Two internships', when: '', points: ['Supported user research, wireframing and UI design alongside senior designers.'] },
];

export const EDUCATION = [
  ['Bachelor of Commerce (B.Com), Accounts & Mathematics', 'University of Lucknow'],
];

/** How Anushka structures a design system — the six layers shown on the home page
 *  and used as the chapters of the design-systems page. Every line is backed by
 *  material already on the site (HABOT CONNECT files, this site's tokens, concept studies). */
export const DS_LAYERS: { id: string; name: string; what: string; source: string }[] = [
  { id: 'foundations', name: 'Foundations', what: 'A colour ramp, status colours that pair a tint, an icon and a text colour, and one type scale.', source: 'HABOT CONNECT' },
  { id: 'tokens', name: 'Tokens', what: 'Named values that screens use instead of raw hex codes, so a change happens in one place.', source: 'This site · concept systems' },
  { id: 'components', name: 'Components & states', what: 'Shared masters with variants, and every state designed: default, focused, error, loading, empty.', source: 'HABOT CONNECT' },
  { id: 'accessibility', name: 'Accessibility', what: 'Contrast measured for every text pair, status never shown by colour alone, large touch targets.', source: 'HABOT CONNECT · this site' },
  { id: 'applications', name: 'Applications', what: 'One set of masters used across two products: the HRMS portal and the UDF Team module.', source: 'HABOT CONNECT' },
  { id: 'handoff', name: 'Handoff', what: 'A checklist for states, breakpoints, assets, grid, touch targets and token version before developers build.', source: 'HABOT CONNECT' },
];
