/**
 * ============================================================
 *  PORTFOLIO CONTENT — Satya Santosh 3D Sketchbook Portfolio
 *  All personal content uses ONLY verified details.
 *  Empty strings ('') mark details/links waiting to be added.
 *  Images live in /public/textures — see PERSONALIZE.md.
 * ============================================================
 */

// ---------- Profile ----------
export const PROFILE = {
    firstName: 'SATYA',
    displayName: 'SATYA SANTOSH',
    fullName: 'Satya Santosh',
    role: 'Aspiring Software Developer',
    tagline: ['<', 'software', 'developer', '/>'],
    roleTag: '(CSE · Cyber Security · Python · AI)',
    motto: ['"Sketching ideas into', 'thoughtful software"'],
    location: 'India',
    education: 'B.Tech Computer Science and Engineering (Cyber Security), RGM College, JNTUA',
    summary:
        'Aspiring software developer and B.Tech CSE (Cyber Security) student at RGM College (JNTUA). Exploring Python, Django, web applications, artificial intelligence, cybersecurity, Android apps, and UI/UX design.',
    identities: [
        'Aspiring Software Developer',
        'CSE Cyber Security Student',
        'Python Developer',
        'AI Enthusiast',
        'Web Application Developer',
    ],
    interests: [
        'Artificial Intelligence',
        'Cybersecurity',
        'Python Development',
        'Full-stack Development',
        'Android Applications',
        'UI/UX Design',
        'Building innovative products',
    ],
};

// ---------- Verified Links ----------
// Only verified links are filled. Leave unavailable links as '' until provided.
export const LINKS = {
    email: 'satyasantosh0152@gmail.com',
    github: 'https://github.com/satya152-hash',
    linkedin: '',
    leetcode: '',
    codechef: '',
    gfg: '',
    hackerrank: '',
};

// ---------- Corridor doors, map menu and page titles ----------
// Room ids (gallery / studio / about / contact) are internal and fixed.
export const ROOM_NAMES = {
    gallery: { sign: 'PROJECTS', menu: 'Project Gallery', subtitle: 'Six illustrated project builds' },
    studio: { sign: 'SKILLS LAB', menu: 'Skills Lab', subtitle: 'Tech, learning areas & project screens' },
    about: { sign: 'ABOUT ME', menu: 'About & Journey', subtitle: 'Profile, interests, journey & skills' },
    contact: { sign: 'CONTACT', menu: 'Contact Studio', subtitle: 'Email & verified social links' },
};

// ---------- Projects room (cards on the clothesline) ----------
const g = (name) => `/textures/gallery/${name}.webp`;

export const PROJECTS = [
    {
        id: 'bitforbite',
        title: 'BITFORBITE',
        front: g('bitforbiteprzod'),
        painted: g('bitforbiteprzod_painted'),
        url: 'https://bitforbite.onrender.com',
        repoUrl: '',
        category: 'Coding & Learning Platform',
        description:
            'A coding and learning platform inspired by LeetCode and CodeChef, built for practicing programming problems and learning step by step.',
        features: [
            'Coding & problem-solving platform inspired by LeetCode and CodeChef',
            'Structured learning workflow for programming practice',
            'Live web deployment on Render',
        ],
        techStack: [], // Verified stack not provided yet (repository is private)
    },
    {
        id: 'erenai',
        title: 'EREN AI',
        front: g('erenprzod'),
        painted: g('erenprzod_painted'),
        url: '',
        repoUrl: '',
        category: 'Personal AI Assistant',
        description:
            'A personal AI assistant project focused on helpful conversational workflows and everyday productivity.',
        features: [
            'Personal AI assistant project concept',
            'Conversational chat-first interaction style',
        ],
        techStack: [], // Leave empty until verified repository/stack details are added
    },
    {
        id: 'spendwise',
        title: 'SPENDWISE',
        front: g('spendwiseprzod'),
        painted: g('spendwiseprzod_painted'),
        url: '',
        repoUrl: 'https://github.com/satya152-hash/Django-projects',
        category: 'Django Expense Tracker',
        description:
            'A Django expense tracker with monthly filtering, validated add/delete forms, 8 expense categories, monthly stats, category breakdowns, and 6-month spending reports.',
        features: [
            'Add and delete expenses with amount validation (min 0.01)',
            '8 categories: Food, Travel, Shopping, Education, Entertainment, Bills, Health, Other',
            'Month selector with monthly total, count, and average stats',
            'Category breakdown report and 6-month spending trend data',
        ],
        techStack: [g('pythonlogo'), g('djangologo'), g('htmllogo'), g('csslogo')],
    },
    {
        id: 'smartbuyer',
        title: 'SMARTBUYER',
        front: g('smartbuyerprzod'),
        painted: g('smartbuyerprzod_painted'),
        url: '',
        repoUrl: '',
        category: 'Product Discovery App',
        description:
            'A smart product discovery application designed to help users explore and evaluate options more thoughtfully.',
        features: [
            'Smart product discovery workflow',
            'Focused browsing and comparison experience',
        ],
        techStack: [], // Leave empty until verified repository/stack details are added
    },
    {
        id: 'raboard',
        title: 'RABOARD',
        front: g('raboardprzod'),
        painted: g('raboardprzod_painted'),
        url: '',
        repoUrl: '',
        category: 'Roman Telugu Keyboard',
        description:
            'A Roman Telugu keyboard project making it easier to type Telugu naturally using Roman letters.',
        features: [
            'Roman-letter input to Telugu script workflow',
            'Designed for everyday Telugu messaging',
        ],
        techStack: [], // Leave empty until verified repository/stack details are added
    },
    {
        id: 'lociai',
        title: 'LOCI AI',
        front: g('lociaiprzod'),
        painted: g('lociaiprzod_painted'),
        url: '',
        repoUrl: '',
        category: 'Private Offline AI',
        description:
            'A private offline AI project exploring local intelligence with a strong focus on privacy and zero cloud dependency.',
        features: [
            'Privacy-first offline AI project',
            'Local-first approach focused on user data control',
        ],
        techStack: [], // Leave empty until verified repository/stack details are added
    },
];

// Every logo referenced in PROJECTS must be listed here (file names in /public/textures/gallery, without .webp)
export const TECH_LOGOS = [
    'pythonlogo',
    'djangologo',
    'htmllogo',
    'csslogo',
];

// ---------- About room (Intro, Focus/Interests, Learning Journey, Skills) ----------
const a = (name) => `/textures/about/${name}.webp`;

export const ABOUT_SECTIONS = {
    intro: { title: PROFILE.firstName, subtitle: '< aspiring software developer />' },
    awards: { title: 'FOCUS', subtitle: 'Interests • Learning • Goals', heading: 'FOCUS' },
    journey: { title: 'JOURNEY', subtitle: 'B.Tech CSE (Cyber Security) @ RGM College · JNTUA', heading: 'JOURNEY' },
    skills: { title: 'SKILLS LAB', subtitle: 'Python • Django • HTML • CSS • JS • AI • Cyber Security', heading: 'SKILLS' },
};

// Three floating cards in the About sky flight. Adapted to verified interests, learning milestones, and goals.
export const AWARDS = {
    certs: {
        id: 'about-interests',
        cardLabel: 'FOCUS',
        layout: 'certificate_grid',
        title: 'Interests & Focus Areas',
        items: [
            { label: 'Artificial Intelligence', date: 'Core Interest', image: a('a4_focus0'), url: '' },
            { label: 'Cybersecurity', date: 'B.Tech Major', image: a('a4_focus1'), url: '' },
            { label: 'Python Development', date: 'Primary Language', image: a('a4_focus2'), url: '' },
            { label: 'Full-Stack Development', date: 'Web Builder Track', image: a('a4_focus3'), url: '' },
            { label: 'Android Applications', date: 'Mobile Interest', image: a('a4_focus4'), url: '' },
            { label: 'UI/UX Design', date: 'Design & Craft', image: a('a4_focus5'), url: '' },
        ],
        platformConfig: { label: 'INTERESTS', color: '#1a1a1a', icon: '✦' },
    },
    wins: {
        id: 'about-learning',
        cardLabel: 'LEARN',
        layout: 'certificate_grid',
        title: 'Learning Journey',
        items: [
            { label: 'RGM College · JNTUA', date: 'B.Tech CSE (Cyber Security)', image: a('a4_learn0'), url: '' },
            { label: 'Python Practice Repo', date: 'Public GitHub Scripts', image: a('a4_learn1'), url: 'https://github.com/satya152-hash/python-program' },
            { label: 'SpendWise (Django)', date: 'Verified Django Project', image: a('a4_learn2'), url: 'https://github.com/satya152-hash/Django-projects' },
            { label: 'BitForBite', date: 'Live Coding Platform', image: a('a4_learn3'), url: 'https://bitforbite.onrender.com' },
        ],
        platformConfig: { label: 'JOURNEY', color: '#1a1a1a', icon: '◈' },
    },
    code: {
        id: 'about-goals',
        cardLabel: 'GOALS',
        layout: 'certificate_grid',
        title: 'Future Goals',
        items: [
            { label: 'Build Innovative Products', date: 'Ideas -> Working Software', image: a('a4_goal0'), url: '' },
            { label: 'Security & Private AI', date: 'Cyber & Offline AI Focus', image: a('a4_goal1'), url: '' },
            { label: 'Collaborate & Share', date: 'Open Learning & GitHub', image: a('a4_goal2'), url: LINKS.github },
        ],
        platformConfig: { label: 'GOALS', color: '#1a1a1a', icon: '↗' },
    },
};

// Two floating journey islands (RGM & JNTUA 3D block letters baked into uowyspa / freelancewyspa).
export const JOURNEY = {
    subtitle: 'B.Tech CSE (Cyber Security) · RGM College · JNTUA',
    leftIsland: { texture: a('uowyspa'), plaque: 'RGM COLLEGE' },
    rightIsland: { texture: a('freelancewyspa'), plaque: 'JNTUA' },
};

export const SKILLS_SUBTITLE = 'Python • Django • HTML • CSS • JS • AI • Cyber';

// Skill balloons — verified technologies + clearly stated focus/learning areas
export const SKILL_BALLOONS = [
    // Large
    { texture: a('pythonduzybalon'), paintedTexture: a('pythonduzybalon_painted'), label: 'Python', size: 'large', x: -2.6, y: 2.0, z: 0.3, phase: 0 },
    { texture: a('djangoduzybalon'), paintedTexture: a('djangoduzybalon_painted'), label: 'Django', size: 'large', x: 2.6, y: 2.4, z: 0.2, phase: 1.5 },
    { texture: a('aiduzybalon'), paintedTexture: a('aiduzybalon_painted'), label: 'AI (Focus)', size: 'large', x: 0, y: 3.1, z: 0.5, phase: 3.0 },
    // Medium
    { texture: a('JSSREDNIBALON'), paintedTexture: a('JSSREDNIBALON_painted'), label: 'JavaScript', size: 'medium', x: -4.1, y: 1.0, z: -0.3, phase: 0.8 },
    { texture: a('csssrednibalon'), paintedTexture: a('csssrednibalon_painted'), label: 'CSS', size: 'medium', x: 4.1, y: 1.5, z: -0.2, phase: 2.2 },
    { texture: a('cybersrednibalon'), paintedTexture: a('cybersrednibalon_painted'), label: 'Cyber Security', size: 'medium', x: 0, y: 0.5, z: -0.4, phase: 4.0 },
    // Small
    { texture: a('htmlmalybalon'), paintedTexture: a('htmlmalybalon_painted'), label: 'HTML', size: 'small', x: -5.5, y: 2.5, z: -0.8, phase: 1.2 },
    { texture: a('sqlmalybalon'), paintedTexture: a('sqlmalybalon_painted'), label: 'SQLite / SQL', size: 'small', x: 5.5, y: 3.0, z: -0.7, phase: 2.8 },
    { texture: a('androidmalybalon'), paintedTexture: a('androidmalybalon_painted'), label: 'Android (Interest)', size: 'small', x: -3.0, y: 4.4, z: -0.5, phase: 3.5 },
    { texture: a('uiuxmalybalon'), paintedTexture: a('uiuxmalybalon_painted'), label: 'UI/UX (Interest)', size: 'small', x: 3.4, y: 4.1, z: -0.6, phase: 4.5 },
];

// ---------- Contact room barrels (empty URLs are automatically hidden) ----------
export const CONTACT_BARRELS = [
    { label: 'GITHUB', url: LINKS.github },
    { label: 'BITFORBITE', url: 'https://bitforbite.onrender.com' },
    { label: 'LINKEDIN', url: LINKS.linkedin },
    { label: 'LEETCODE', url: LINKS.leetcode },
].filter((b) => b.url);
