/**
 * ============================================================
 *  PORTFOLIO CONTENT — Satya Santosh 3D Sketchbook Portfolio
 *  Only verified personal details, projects, and links are filled.
 *  Unverified links, stacks, and screenshots are left empty ('').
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
    gallery: { sign: 'PROJECTS', menu: 'Project Gallery', subtitle: 'Four main project cards' },
    studio: { sign: 'SKILLS LAB', menu: 'Skills Lab', subtitle: 'Tech, learning areas & project screens' },
    about: { sign: 'ABOUT ME', menu: 'About & Journey', subtitle: 'Profile, interests, journey & skills' },
    contact: { sign: 'CONTACT', menu: 'Contact Studio', subtitle: 'Email & verified social links' },
};

// ---------- Main Project Gallery (4 cards on the clothesline) ----------
const g = (name) => `/textures/gallery/${name}.webp`;

export const PROJECTS = [
    {
        id: 'erenai',
        title: 'EREN AI',
        front: g('erenprzod'),
        painted: g('erenprzod_painted'),
        url: '',
        repoUrl: '',
        category: 'Android AI Voice Assistant',
        description:
            'Android AI voice assistant focused on voice interaction, conversational assistance, and phone automation concepts. Proposed stack (Kotlin, Jetpack Compose, Python, FastAPI, Room) is not yet verified as implemented.',
        features: [
            'Voice interaction and conversational assistance',
            'Phone automation concepts',
        ],
        proposedStackNote: 'Proposed (unverified): Kotlin, Jetpack Compose, Python, FastAPI, Room',
        techStack: [], // Actual implemented stack needs verification
    },
    {
        id: 'smartbuyer',
        title: 'SMARTBUYER',
        front: g('smartbuyerprzod'),
        painted: g('smartbuyerprzod_painted'),
        url: '',
        repoUrl: '',
        category: 'Multi-Platform Product Discovery',
        description:
            'Multi-platform product discovery and comparison project covering product search using text and images across shopping platforms. Actual implementation stack needs verification.',
        features: [
            'Product discovery across shopping platforms',
            'Product search using text and images',
            'Product comparison',
        ],
        proposedStackNote: 'Implementation stack needs verification',
        techStack: [], // Actual implemented stack needs verification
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
            'Roman Telugu keyboard — an Android keyboard project. Actual implementation stack and completed features need verification.',
        features: [
            'Roman Telugu keyboard for Android (completed features pending verification)',
        ],
        proposedStackNote: 'Implementation stack & features need verification',
        techStack: [], // Actual implemented stack needs verification
    },
    {
        id: 'lociai',
        title: 'LOCI AI',
        front: g('lociaiprzod'),
        painted: g('lociaiprzod_painted'),
        url: '',
        repoUrl: '',
        category: 'Private Offline AI Assistant',
        description:
            'Private, offline AI assistant with local AI model integration as part of the project description. Actual model and implementation stack need verification.',
        features: [
            'Private, offline AI assistant',
            'Local AI model integration (model & stack pending verification)',
        ],
        proposedStackNote: 'Actual model & implementation stack need verification',
        techStack: [], // Actual implemented stack needs verification
    },
];

// Additional verified builds (displayed in Skills Lab & Guide; not in the 4 main gallery cards)
export const OTHER_VERIFIED_PROJECTS = [
    {
        id: 'bitforbite',
        title: 'BITFORBITE',
        category: 'Coding & Learning Platform',
        description: 'Coding and learning platform inspired by LeetCode and CodeChef. Live web demo hosted on Render.',
        url: 'https://bitforbite.onrender.com',
        repoUrl: '',
        techStack: [],
    },
    {
        id: 'spendwise',
        title: 'SPENDWISE',
        category: 'Django Expense Tracker',
        description:
            'Verified Django expense tracker from GitHub: validated add/delete forms, 8 categories, month filter, monthly stats, category breakdown, and 6-month trend reports using SQLite.',
        url: '',
        repoUrl: 'https://github.com/satya152-hash/Django-projects',
        techStack: ['Python', 'Django', 'HTML', 'CSS', 'SQLite'],
    },
];

// Every logo referenced in PROJECTS must be listed here (file names in /public/textures/gallery, without .webp)
export const TECH_LOGOS = [];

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
