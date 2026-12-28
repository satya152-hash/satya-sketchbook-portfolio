/**
 * Studio Content Data — Satya Santosh's Skills Lab & Project Screens.
 *
 * Device shapes: 'tv' (wide CRT), 'monitor' (desktop), 'phone' (vertical).
 * TVs showcase the 4 main projects + 2 verified builds (BitForBite, SpendWise),
 * monitors showcase verified skills & learning areas,
 * and phones showcase verified profiles & live/repo links.
 */
import { LINKS } from '../../../../config/portfolio';

export const PLATFORM_CONFIG = {
    project: { color: '#0EA5E9', accentColor: '#0369a1', icon: '▶', label: 'Project', shape: 'tv' },
    skill: { color: '#16A34A', accentColor: '#15803d', icon: '◈', label: 'Skill / Focus', shape: 'monitor' },
    link: { color: '#F59E0B', accentColor: '#b45309', icon: '↗', label: 'Verified Link', shape: 'phone' },
};

const S = (name) => `/textures/studio/${name}.webp`;
const tv = (n) => ({ frontTexture: S(`tvfront_${n}`), paintedFrontTexture: S(`tvfront_${n}_painted`) });
const mon = (i) => ({ frontTexture: S(`monitorfront_skill${i}`), paintedFrontTexture: S(`monitorfront_skill${i}_painted`) });
const ph = (i) => ({ frontTexture: S(`phonefront_link${i}`), paintedFrontTexture: S(`phonefront_link${i}_painted`) });

const RAW_CONTENT_DATA = [
    // ============ 4 Main Projects (TVs) ============
    {
        id: 'pr-erenai',
        platform: 'project',
        title: 'Eren AI',
        date: 'Main Project',
        ...tv('erenai'),
        description: 'Android AI voice assistant focused on voice interaction, conversational assistance, and phone automation concepts. Proposed stack (Kotlin, Jetpack Compose, Python, FastAPI, Room) is not yet verified as implemented.',
        url: '',
    },
    {
        id: 'pr-smartbuyer',
        platform: 'project',
        title: 'SmartBuyer',
        date: 'Main Project',
        ...tv('smartbuyer'),
        description: 'Multi-platform product discovery and comparison project covering product search using text and images across shopping platforms. Actual implementation stack needs verification.',
        url: '',
    },
    {
        id: 'pr-raboard',
        platform: 'project',
        title: 'RaBoard',
        date: 'Main Project',
        ...tv('raboard'),
        description: 'Roman Telugu keyboard — an Android keyboard project. Actual implementation stack and completed features need verification.',
        url: '',
    },
    {
        id: 'pr-lociai',
        platform: 'project',
        title: 'Loci AI',
        date: 'Main Project',
        ...tv('lociai'),
        description: 'Private, offline AI assistant with local AI model integration as part of the project description. Actual model and implementation stack need verification.',
        url: '',
    },

    // ============ Additional Verified Builds (TVs) ============
    {
        id: 'pr-bitforbite',
        platform: 'project',
        title: 'BitForBite',
        date: 'Verified Live',
        ...tv('bitforbite'),
        description: 'Coding and learning platform inspired by LeetCode and CodeChef. Live web demo hosted on Render.',
        url: 'https://bitforbite.onrender.com',
    },
    {
        id: 'pr-spendwise',
        platform: 'project',
        title: 'SpendWise',
        date: 'Verified Repo',
        ...tv('spendwise'),
        description: 'Django expense tracker verified on GitHub: add/delete validated expenses, 8 categories, month filter, monthly stats, category breakdown, and 6-month trend report using SQLite.',
        url: 'https://github.com/satya152-hash/Django-projects',
    },

    // ============ Skills & Learning Areas (Monitors) ============
    {
        id: 'sk-0',
        platform: 'skill',
        title: 'Python Development',
        date: 'Verified Tech',
        ...mon(0),
        description: 'Core programming language used in Django web apps and utility scripts (see python-program on GitHub).',
        url: 'https://github.com/satya152-hash/python-program',
    },
    {
        id: 'sk-1',
        platform: 'skill',
        title: 'Django & Web Backend',
        date: 'Verified Tech',
        ...mon(1),
        description: 'Models, Views, Forms, Templates, SQLite storage, monthly aggregations, and category reports in SpendWise.',
        url: 'https://github.com/satya152-hash/Django-projects',
    },
    {
        id: 'sk-2',
        platform: 'skill',
        title: 'HTML, CSS & JavaScript',
        date: 'Verified Tech',
        ...mon(2),
        description: 'Frontend building blocks for responsive web applications and interactive user interfaces.',
        url: '',
    },
    {
        id: 'sk-3',
        platform: 'skill',
        title: 'Cybersecurity Learning',
        date: 'Academic Major',
        ...mon(3),
        description: 'B.Tech Computer Science and Engineering (Cyber Security) at RGM College, affiliated with JNTUA.',
        url: '',
    },
    {
        id: 'sk-4',
        platform: 'skill',
        title: 'Artificial Intelligence',
        date: 'Focus Area',
        ...mon(4),
        description: 'Exploring voice/conversational AI assistants (Eren AI) and private offline AI workflows (Loci AI).',
        url: '',
    },
    {
        id: 'sk-5',
        platform: 'skill',
        title: 'Android & UI/UX Design',
        date: 'Interest Area',
        ...mon(5),
        description: 'Designing approachable interfaces and exploring Android application development (Eren AI, RaBoard).',
        url: '',
    },

    // ============ Verified Links & Repos (Phones) ============
    {
        id: 'lk-0',
        platform: 'link',
        title: 'GitHub (@satya152-hash)',
        date: 'Verified Profile',
        ...ph(0),
        description: 'Browse public Python and Django repositories maintained by Satya Santosh.',
        url: LINKS.github,
    },
    {
        id: 'lk-1',
        platform: 'link',
        title: 'BitForBite Live Demo',
        date: 'Live Deployment',
        ...ph(1),
        description: 'Open BitForBite — coding and learning platform inspired by LeetCode and CodeChef.',
        url: 'https://bitforbite.onrender.com',
    },
    {
        id: 'lk-2',
        platform: 'link',
        title: 'SpendWise Repository',
        date: 'Source Code',
        ...ph(2),
        description: 'Inspect the Django expense tracker source code (models, views, forms, templates).',
        url: 'https://github.com/satya152-hash/Django-projects',
    },
    {
        id: 'lk-3',
        platform: 'link',
        title: 'Python Programs Repo',
        date: 'Source Code',
        ...ph(3),
        description: 'Public repository containing Python scripts and utility practice programs.',
        url: 'https://github.com/satya152-hash/python-program',
    },
];

export const CONTENT_DATA = RAW_CONTENT_DATA;

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter((item) => item.platform === platform);
};

export const getLatestContent = () => CONTENT_DATA[0];
