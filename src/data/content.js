// =====================================================================
// ALL SITE CONTENT LIVES HERE (taken from Shreyas_M_Resume.pdf).
// Anything marked PLACEHOLDER is invented so the layout can be judged.
// Images: put your files in /public/work/... and use paths like
// "/work/creatives/monsoon-post.jpg" instead of the picsum links.
// =====================================================================

const pic = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

import { MEDIA } from './media.js';
export { MEDIA };

export const PROFILE = {
  name: 'Shreyas M',
  role: 'Graphic designer, video editor and web developer',
  location: 'Bengaluru, India',
  email: 'shreyasalex2426@gmail.com',
  phone: '+91 78929 04339',
  whatsapp: 'https://wa.me/917892904339',
  resume: '/resume/Shreyas-M-Resume.pdf',
  // YOUR PHOTO: replace this file with your own portrait (vertical, ~1200×1500).
  photo: '/me/shreyas.jpg',
  // HERO PORTRAIT: a background-removed PNG of you (waist up, ~1400px tall).
  cutout: '/me/shreyas-cutout.png',
  college: 'Maharaja Institute of Technology, Mysore',
  cgpa: '7.78 / 10',
};

export const SOCIALS = [
  { label: 'LinkedIn', handle: 'in/shreyas-m', href: 'https://linkedin.com/in/shreyas-m' },
  { label: 'GitHub', handle: 'Shreyasalex', href: 'https://github.com/Shreyasalex' },
  { label: 'Instagram', handle: 'PLACEHOLDER', href: '#' },
  { label: 'Behance', handle: 'PLACEHOLDER', href: '#' },
  { label: 'X (Twitter)', handle: 'PLACEHOLDER', href: '#' },
  { label: 'WhatsApp', handle: PROFILE.phone, href: PROFILE.whatsapp },
];

// Full archives (from the résumé)
export const ARCHIVES = [
  { label: 'Posters and designs', href: 'https://drive.google.com/drive/folders/1LwAgOtmbOL-0cLdxsuFQ9_4WCAddH8UQ?usp=sharing' },
  { label: 'Video generation and edits', href: 'https://drive.google.com/drive/folders/1ttwsMDQ_O6ayMpTjGhzXCx29KBb_PR1j?usp=sharing' },
];

// The four options under "What do you need?". Each card uses its own format.
export const OFFERS = [
  { id: 'websites', label: 'Websites', note: 'Design and full-stack build', format: 'browser', img: pic('sm-offer-web', 1200, 760) },
  { id: 'creatives', label: 'Creatives', note: 'Social posts, banners, logos', format: 'portrait', img: MEDIA.statics[0].src },
  { id: 'video', label: 'Reels', note: 'Short-form edits that hold attention', format: 'story', img: MEDIA.edits.find((e) => e.h > e.w).poster },
  { id: 'video', label: 'AI Videos', note: 'Generated, directed and cut', format: 'wide', img: MEDIA.ai[0].poster, key: 'ai' },
];

// Work experience, shown as ID cards that drop in on lanyards.
// `tone` picks the card colour: 'accent' | 'ink' | 'paper'.
export const EXPERIENCE = [
  { org: 'OPSLAVVY', role: 'Graphic Designer', years: '2026 to now', tone: 'accent', mono: 'OP',
    text: 'Social handles, festive campaigns, reels and store banners for multiple B2C brands.' },
  { org: 'Hnaya Skills', role: 'Content Creator Expert', years: 'Feb to Jun 2026', tone: 'paper', mono: 'HS',
    text: 'Educational and marketing content, visual assets and campaigns for digital platforms.' },
  { org: 'Stack Forge, MIT Mysore', role: 'Lead Editor in Chief and Technical Head', years: '2024 to 2026', tone: 'hot', mono: 'SF',
    text: 'Led creative and technical work for the coding club: websites, branding and flagship events.' },
  { org: 'Independent', role: 'Freelance designer and developer', years: 'Now', tone: 'accent', mono: 'SM',
    text: 'Creatives, banners, logos and Shopify work for ten brands across fashion, D2C and collectibles.' },
];

export const ABOUT =
  "I'm a final-year Computer Science student who works where design meets code. I build responsive web apps in React and Node, design brands and social creatives, and cut short-form video, using AI tools to move faster without cutting corners.";

// format: square | portrait | story | leaderboard | mpu | wide | browser
// link: optional live URL shown in the case study
export const WORK = [
  {
    id: 'websites',
    title: 'Websites',
    blurb: 'Sites I designed and developed, from studio sites to a technical-fest platform.',
    items: [
      {
        slug: 'eesha-art-studio', title: 'Eesha Art Studio', format: 'browser', year: 2025, link: 'https://eeshaartstudio.com',
        img: pic('sm-web-eesha', 1600, 1000), alt: pic('sm-web-eesha-2', 1600, 1000),
        brief: 'An art-teaching studio needed one site for its courses, workshops and gallery that works on every device.',
        role: 'Full-stack website: design and development', tools: ['HTML', 'CSS', 'JavaScript'],
        result: 'Live at eeshaartstudio.com, with courses, workshops and the gallery in one responsive site.',
        gallery: [pic('sm-web-eesha-g1', 1600, 1000), pic('sm-web-eesha-g2', 1600, 1000)],
      },
      {
        slug: 'innovotsava-2026', title: 'Innovotsava 2026', format: 'browser', year: 2026, link: 'https://innovatsava2026.vercel.app',
        img: pic('sm-web-innovotsava', 1600, 1000), alt: pic('sm-web-innovotsava-2', 1600, 1000),
        brief: 'The official website for a large-scale technical fest: promotion, schedule and registrations.',
        role: 'Design and development lead', tools: ['React.js', 'JavaScript', 'HTML', 'CSS'],
        result: 'An immersive, animated, responsive site, built with the organising team.',
        gallery: [pic('sm-web-innovotsava-g1', 1600, 1000)],
      },
      {
        slug: 'red-flame-shopify', title: 'Red Flame', format: 'browser', year: 2026,
        img: pic('sm-web-redflame', 1600, 1000), alt: pic('sm-web-redflame-2', 1600, 1000),
        brief: 'A menswear brand on Shopify wanted its store to match a minimal, bold-typography design language.',
        role: 'Shopify theme design and build', tools: ['Figma', 'Shopify Liquid', 'JavaScript'],
        result: 'PLACEHOLDER: add the outcome.', gallery: [pic('sm-web-redflame-g1', 1600, 1000)],
      },
      {
        slug: 'venzo', title: 'VENZO', format: 'browser', year: 2025,
        img: pic('sm-web-venzo', 1600, 1000), alt: pic('sm-web-venzo-2', 1600, 1000),
        brief: 'Smart India Hackathon problem SIH25073: one platform that lets many campuses book resources and order from canteens.',
        role: 'Web app design and front end', tools: ['Figma', 'React'],
        result: 'PLACEHOLDER: add the outcome.', gallery: [pic('sm-web-venzo-g1', 1600, 1000)],
      },
    ],
  },
  {
    id: 'creatives',
    title: 'Creatives',
    blurb: 'Social posts, carousels, stories, web banners and logos, each at the size it shipped.',
    items: [
      { slug: 'brummell-post', title: 'Brummell launch', format: 'square', year: 2026, img: pic('sm-cr-brummell', 1000, 1000), alt: pic('sm-cr-brummell-2', 1000, 1000), brief: 'Launch creative for a menswear drop.', role: 'Concept, design', tools: ['Photoshop', 'Illustrator'], result: 'PLACEHOLDER result.', gallery: [pic('sm-cr-brummell-g1', 1000, 1000)] },
      { slug: 'red-flame-carousel', title: 'Red Flame carousel', format: 'portrait', year: 2026, img: pic('sm-cr-redflame', 800, 1000), alt: pic('sm-cr-redflame-2', 800, 1000), brief: 'A multi-slide carousel for a menswear brand.', role: 'Design', tools: ['Photoshop', 'Canva'], result: 'PLACEHOLDER result.', gallery: [pic('sm-cr-redflame-g1', 800, 1000)] },
      { slug: 'rhino-cult-story', title: 'Rhino Cult story', format: 'story', year: 2026, img: pic('sm-cr-rhino', 720, 1280), alt: pic('sm-cr-rhino-2', 720, 1280), brief: 'Story set for a sale.', role: 'Design', tools: ['Photoshop'], result: 'PLACEHOLDER result.', gallery: [pic('sm-cr-rhino-g1', 720, 1280)] },
      { slug: 'toy-time-logo', title: 'Toy Time India', format: 'square', year: 2025, img: pic('sm-cr-toytime', 1000, 1000), alt: pic('sm-cr-toytime-2', 1000, 1000), brief: 'Identity work for a toy retailer.', role: 'Logo design', tools: ['Illustrator'], result: 'PLACEHOLDER result.', gallery: [pic('sm-cr-toytime-g1', 1000, 1000)] },
      { slug: 'cool-colors-leaderboard', title: 'Cool Colors banner', format: 'leaderboard', year: 2026, img: pic('sm-cr-coolcolors', 1456, 180), alt: pic('sm-cr-coolcolors-2', 1456, 180), brief: 'Store banners for a casual-wear brand.', role: 'Design', tools: ['Photoshop'], result: 'PLACEHOLDER result.', gallery: [pic('sm-cr-coolcolors-g1', 1456, 180)] },
      { slug: 'marca-bold-mpu', title: 'Marca Bold', format: 'mpu', year: 2026, img: pic('sm-cr-marca', 600, 500), alt: pic('sm-cr-marca-2', 600, 500), brief: 'Display banner, 300×250.', role: 'Design', tools: ['Photoshop', 'Illustrator'], result: 'PLACEHOLDER result.', gallery: [pic('sm-cr-marca-g1', 600, 500)] },
      { slug: 'stack-forge-poster', title: 'Stack Forge event', format: 'portrait', year: 2025, img: pic('sm-cr-stackforge', 800, 1000), alt: pic('sm-cr-stackforge-2', 800, 1000), brief: 'Poster for a flagship coding-club event.', role: 'Design', tools: ['Photoshop', 'Figma'], result: 'PLACEHOLDER result.', gallery: [pic('sm-cr-stackforge-g1', 800, 1000)] },
    ],
  },
  {
    id: 'video',
    title: 'Video',
    blurb: 'AI-generated films and reels, cut for the platform they run on.',
    items: [
      { slug: 'opslavvy-reel', title: 'OPSLAVVY festive reels', format: 'story', year: 2026, img: pic('sm-vd-opslavvy', 720, 1280), alt: pic('sm-vd-opslavvy-2', 720, 1280), brief: 'Multiple B2C brands needed festive content that felt on-brand without being salesy.', role: 'Edit, motion', tools: ['Premiere Pro', 'After Effects'], result: 'PLACEHOLDER result.', gallery: [pic('sm-vd-opslavvy-g1', 720, 1280)] },
      { slug: 'ai-film', title: 'AI short film', format: 'wide', year: 2026, img: pic('sm-vd-aifilm', 1600, 900), alt: pic('sm-vd-aifilm-2', 1600, 900), brief: 'A short film generated and edited with AI video tools.', role: 'Direction, generation, edit', tools: ['Google Flow', 'ElevenLabs', 'Premiere Pro'], result: 'PLACEHOLDER result.', gallery: [pic('sm-vd-aifilm-g1', 1600, 900)] },
      { slug: 'ai-product-film', title: 'AI product film', format: 'wide', year: 2026, img: pic('sm-vd-aiprod', 1600, 900), alt: pic('sm-vd-aiprod-2', 1600, 900), brief: 'A product launch film made with AI video generation.', role: 'Generation, edit, sound', tools: ['Google Flow', 'ElevenLabs', 'Premiere Pro'], result: 'PLACEHOLDER result.', gallery: [pic('sm-vd-aiprod-g1', 1600, 900)] },
      { slug: 'hnaya-reel', title: 'Hnaya Skills reel', format: 'story', year: 2026, img: pic('sm-vd-hnaya', 720, 1280), alt: pic('sm-vd-hnaya-2', 720, 1280), brief: 'Educational short-form content.', role: 'Edit', tools: ['Premiere Pro'], result: 'PLACEHOLDER result.', gallery: [pic('sm-vd-hnaya-g1', 720, 1280)] },
    ],
  },
];

// The phone feed in the video section. Add `video: '/work/video/file.mp4'`
// to any reel and it plays instead of the still image.
export const REELS = [
  { title: 'Festive drop, OPSLAVVY', views: '48.2K', img: pic('sm-feed-1', 720, 1280) },
  { title: 'Hnaya Skills explainer', views: '21.7K', img: pic('sm-feed-2', 720, 1280) },
  { title: 'Innovotsava 2026 promo', views: '35.9K', img: pic('sm-feed-3', 720, 1280) },
  { title: 'Rhino Cult sale reel', views: '12.4K', img: pic('sm-feed-4', 720, 1280) },
  { title: 'Stack Forge event recap', views: '9.8K', img: pic('sm-feed-5', 720, 1280) },
];
// PLACEHOLDER view counts above: replace with real numbers or remove them.

// Editing timeline (the video section). start/len in % of the 60s timeline.
export const REEL = {
  duration: 60,
  video: [
    { name: 'T-Base Dussehra', start: 0, len: 18, img: MEDIA.edits.find((e) => e.title.includes('Dussehra')).poster },
    { name: 'BTS Promo', start: 18, len: 20, img: MEDIA.edits.find((e) => e.title.includes('BTS')).poster },
    { name: 'Toy Time Jackpot', start: 38, len: 16, img: MEDIA.edits.find((e) => e.title.includes('Jackpot')).poster },
    { name: 'Innovotsava promo', start: 54, len: 22, img: MEDIA.ai[0].poster },
    { name: 'Black Friday', start: 76, len: 24, img: MEDIA.edits.find((e) => e.title.includes('Black Friday Funk')).poster },
  ],
  titles: [
    { name: 'Title in', start: 2, len: 8 },
    { name: 'Lower third', start: 24, len: 10 },
    { name: 'Kinetic type', start: 56, len: 12 },
    { name: 'End card', start: 88, len: 12 },
  ],
  music: [{ name: 'Score.wav', start: 0, len: 100 }],
  voice: [
    { name: 'VO 01', start: 6, len: 18 },
    { name: 'VO 02', start: 44, len: 20 },
    { name: 'VO 03', start: 76, len: 14 },
  ],
};

export const AI_FILMS = [
  { title: 'AI short film', note: 'Google Flow, ElevenLabs, Premiere Pro', img: pic('sm-aifilm-1', 1600, 900) },
  { title: 'AI product film', note: 'Generated shots, cut to a voiceover', img: pic('sm-aifilm-2', 1600, 900) },
];

// Brand logos (public/logos). bg: 'white' puts the logo on a white tile
// (dark or coloured artwork); 'bare' shows white artwork straight on the dark scene.
// The first half sits on the left arc, the rest on the right.
export const BRANDS = [
  { name: 'First Layer', logo: '/logos/first-layer.png', bg: 'white' },
  { name: 'The Brummell', logo: '/logos/the-brummell.png', bg: 'white' },
  { name: 'Cool Colors', logo: '/logos/cool-colors.png', bg: 'bare' },
  { name: 'T-BASE', logo: '/logos/t-base.png', bg: 'white' },
  { name: 'Red Flame', logo: '/logos/red-flame.png', bg: 'white' },
  { name: 'Rhino Cult', logo: '/logos/rhino-cult.png', bg: 'bare' },
  { name: 'Eesha Art Studio', logo: '/logos/eesha-art-studio.png', bg: 'white' },
  { name: 'Toy Time India', logo: '/logos/toy-time-india.png', bg: 'white' },
];

// Skills, grouped as on the résumé. Video tools added from the work shown here.
export const SKILLS = [
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
  { group: 'Backend', items: ['Node.js', 'Python'] },
  { group: 'Database', items: ['MySQL', 'MongoDB'] },
  { group: 'UI / UX', items: ['UI design', 'UX design', 'Wireframing', 'Responsive design', 'Figma'] },
  { group: 'Design', items: ['Photoshop', 'Illustrator', 'InDesign', 'Canva', 'Figma'] },
  { group: 'Video', items: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'AI image and video generation'] },
  { group: 'AI', items: ['AI coding agents', 'Prompt engineering', 'Google Flow', 'ElevenLabs', 'Claude', 'ChatGPT'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Antigravity'] },
];

export const JOURNEY = [
  { year: 2023, title: 'Started B.E. CSE at MIT Mysore', text: 'Computer Science and Engineering at Maharaja Institute of Technology, Mysore. CGPA 7.78.' },
  { year: 2024, title: 'Stack Forge Coding Club', text: 'Lead Editor in Chief and Technical Head: websites, branding and technical execution for flagship events.' },
  { year: 2025, title: 'Building for real clients', text: 'Designed and built the Eesha Art Studio website, plus creatives and logos for brands. PLACEHOLDER: confirm the year.' },
  { year: 2026, title: 'OPSLAVVY, Hnaya Skills, Innovotsava', text: 'Graphic designer for B2C brands, content creator at Hnaya Skills, and lead on the Innovotsava 2026 fest website.' },
  { year: 2027, title: 'Graduating, open to roles', text: 'Looking for a team that needs design, video and web in one person.' },
];

export const CERTIFICATIONS = [
  { title: 'Artificial Intelligence Fundamentals', by: 'IBM SkillsBuild', mono: 'IBM' },
  { title: 'Developing Front-End Apps with React', by: 'IBM / Coursera', mono: 'IBM' },
  { title: 'AWS Cloud Essentials', by: 'IBM / Coursera', mono: 'AWS' },
];

export const ACHIEVEMENTS = [
  { place: 3, suffix: 'RD', event: 'Sparkverse 2026' },
  { place: 5, suffix: 'TH', event: 'Vibathon 2026' },
];

export const LANGUAGES = [
  { name: 'English', hello: 'Hello' },
  { name: 'Kannada', hello: 'ನಮಸ್ಕಾರ' },
  { name: 'Hindi', hello: 'नमस्ते' },
  { name: 'Telugu', hello: 'నమస్కారం' },
  { name: 'Tamil', hello: 'வணக்கம்' },
];

export const INTERESTS = [
  { name: 'Filmmaking and cinematography', img: pic('sm-int-film', 900, 700) },
  { name: 'Cricket', img: pic('sm-int-cricket', 900, 700) },
  { name: 'Fitness and physique training', img: pic('sm-int-fitness', 900, 700) },
  { name: 'Brand and visual design', img: pic('sm-int-design', 900, 700) },
];

export const BIRTHDAY = '7 May 2005';
