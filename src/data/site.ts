// All copy and links for the site live here.

export const site = {
  name: 'Sina Abdollahi',
  title: 'Sina Abdollahi · Senior Software Engineer',
  description:
    'Senior Software Engineer building fast, accessible interfaces for web and mobile with React, TypeScript, React Native and Django. Payment products for 18+ million people at Toman.',
  email: 'abf.sina@gmail.com',
  linkedin: 'https://linkedin.com/in/sina-abdollahi',
  github: 'https://github.com/sinabdollahi',
  // Set to a public CV path (e.g. '/sina-abdollahi-cv.pdf' in public/) to show the CV buttons.
  cv: '' as string,
};

// Hero centre statements. *word* = serif italic accent, | = line break.
export const statements = [
  'I build *fast, calm* interfaces | people trust and teams can build on.',
  'Design systems that *scale,* | from a single button to a hundred screens.',
  'Performance is a *feature,* | never an afterthought.',
  '*Accessible* by default. | Built for every user, not most of them.',
  'Fluent in *design* and code, | the bridge from Figma to production.',
  'Clean, *tested* code | the next engineer will thank me for.',
  'I own problems *end to end,* | from first sketch to production.',
];

export const glance = [
  { big: '4+ years', small: 'shipping React and TypeScript to production' },
  { big: 'Senior', small: 'leading the design system at Toman' },
  { big: 'Web + Mobile', small: 'React and React Native, backed by Django APIs' },
];

export const about = {
  statement:
    'I design and build fast, accessible interfaces for web and mobile, and the Django APIs behind them. Today that means a payment platform trusted by 18+ million people, a design system three teams build on, and a mobile app that almost never crashes.',
  highlight: ['Django', '18', 'million', 'three', 'never'],
  facts: ['Design systems', 'Performance', 'Accessibility (WCAG 2.1 AA)', 'Testing and TDD', 'Mentoring'],
};

export const work = [
  { title: 'Toman Pay', tags: 'React Native · iOS · Android', year: '2025–', c1: '#ff4d00', c2: '#0b0b0c', big: '99.6%', small: 'crash-free · 14 releases' },
  { title: 'UIKit', tags: 'Design system · Web and mobile', year: '2025–', c1: '#8b5cff', c2: '#0b0b0c', big: '3 teams', small: 'building on one design system' },
  { title: 'UI Datepicker', tags: 'Open source · React Native', year: '2024–', c1: '#b8bcc6', c2: '#0b0b0c', big: '163k/wk', small: 'weekly npm downloads · core contributor', href: 'https://github.com/farhoudshapouran/react-native-ui-datepicker' },
  { title: 'Exit Guard', tags: 'Rust · Tauri · macOS', year: '2026', c1: '#ff4d00', c2: '#3a1200', big: 'Rust', small: 'a menu-bar kill switch for macOS' },
  { title: 'Wortschatz', tags: 'SwiftUI · PWA · Python', year: '2026', c1: '#0a84ff', c2: '#0b0b0c', big: 'DE · EN · FA', small: 'offline German dictionary for iOS and web', href: 'https://github.com/sinabdollahi/wortschatz' },
];

export const experience = [
  {
    company: 'Toman',
    years: 'Feb 2025 — ',
    now: true,
    roles: [
      { title: 'Senior Software Engineer', dates: 'Sep 2026 – present' },
      { title: 'Senior React Native Engineer', dates: 'Jan 2026 – Sep 2026' },
      { title: 'Frontend Engineer', dates: 'Feb 2025 – Jan 2026' },
    ],
    result: 'Payment products for 18M+ users. Led the move to Vite and the design system.',
  },
  { company: 'Techsiro', years: '2024 — 2025', role: 'Frontend Engineer', result: 'Launched a Next.js platform serving 50k+ users a month.' },
  { company: 'Omega Do', years: '2023 — 2024', role: 'Frontend & Extensions', result: 'Built a Chrome extension used by 500+ YouTube creators. Remote, Vienna-based team.' },
  { company: 'Nabrika', years: '2022 — 2023', role: 'Frontend Developer', result: 'Cut render time by 45% on a catalog of 4M products.' },
];
