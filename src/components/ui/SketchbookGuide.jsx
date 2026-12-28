import { useState, useEffect, useRef } from 'react';
import { PROFILE, LINKS, PROJECTS, OTHER_VERIFIED_PROJECTS, ROOM_NAMES } from '../../config/portfolio';
import { useScene } from '../../context/SceneContext';
import '../../styles/SketchbookGuide.scss';

const ROOM_DIRECTORY = [
    { id: 'intro', label: 'Introduction', desc: 'Entrance, character, name & welcome corridor', target: null },
    { id: 'about', label: 'About Me', desc: 'Profile, education, interests & focus cards', target: 'about' },
    { id: 'studio', label: 'Skills Lab', desc: 'Verified tech, learning areas & rotating screens', target: 'studio' },
    { id: 'gallery', label: 'Project Gallery', desc: 'Four main project cards (Eren AI, SmartBuyer, RaBoard, Loci AI)', target: 'gallery' },
    { id: 'journey', label: 'Learning Journey', desc: 'RGM College & JNTUA floating islands sky flight', target: 'about' },
    { id: 'contact', label: 'Contact Studio', desc: 'Email, GitHub & message-in-a-bottle dock', target: 'contact' },
];

const SketchbookGuide = () => {
    const { hasEntered, isInRoom, currentRoom, teleportTo, requestExit } = useScene();
    const [isOpen, setIsOpen] = useState(false);
    const [tab, setTab] = useState('guide');
    const closeBtnRef = useRef(null);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape' && isOpen) setIsOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => closeBtnRef.current?.focus(), 60);
        }
    }, [isOpen]);

    const handleJump = (target) => {
        setIsOpen(false);
        if (target === null) {
            if (isInRoom) requestExit();
            return;
        }
        teleportTo(target);
    };

    return (
        <>
            <div className="sb-guide-trigger-wrap">
                <button
                    id="sketchbook-guide-btn"
                    type="button"
                    className={`sb-guide-btn ${isOpen ? 'active' : ''}`}
                    onClick={() => setIsOpen((v) => !v)}
                    aria-expanded={isOpen}
                    aria-controls="sketchbook-guide-dialog"
                    aria-label="Open Sketchbook Guide and accessible portfolio directory"
                >
                    <span className="sb-guide-icon" aria-hidden="true">✎</span>
                    <span>{hasEntered ? 'Guide' : 'Start / Guide'}</span>
                </button>
            </div>

            {isOpen && (
                <div
                    className="sb-guide-backdrop"
                    onClick={(e) => {
                        if (e.target.classList.contains('sb-guide-backdrop')) setIsOpen(false);
                    }}
                >
                    <section
                        id="sketchbook-guide-dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Satya Santosh Sketchbook Portfolio Guide"
                        className="sb-guide-paper"
                    >
                        <header className="sb-guide-header">
                            <div>
                                <p className="sb-guide-eyebrow">3D Sketchbook Index</p>
                                <h2>{PROFILE.fullName}</h2>
                                <p className="sb-guide-role">{PROFILE.role} · CSE (Cyber Security)</p>
                            </div>
                            <button
                                ref={closeBtnRef}
                                id="sketchbook-guide-close"
                                type="button"
                                className="sb-guide-close"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close sketchbook guide"
                            >
                                ✕
                            </button>
                        </header>

                        <nav className="sb-guide-tabs" aria-label="Guide sections">
                            {[
                                ['guide', 'Explore & Rooms'],
                                ['projects', 'Projects (4)'],
                                ['about', 'About & Contact'],
                            ].map(([id, label]) => (
                                <button
                                    key={id}
                                    id={`sb-tab-${id}`}
                                    type="button"
                                    className={`sb-guide-tab ${tab === id ? 'active' : ''}`}
                                    onClick={() => setTab(id)}
                                >
                                    {label}
                                </button>
                            ))}
                        </nav>

                        <div className="sb-guide-body">
                            {tab === 'guide' && (
                                <div className="sb-guide-section">
                                    <p className="sb-guide-intro">
                                        {PROFILE.summary}
                                    </p>

                                    <h3 className="sb-h3">Rooms (Fallback &amp; Direct Navigation)</h3>
                                    <div className="sb-room-grid">
                                        {ROOM_DIRECTORY.map((room, i) => (
                                            <button
                                                key={room.id}
                                                id={`sb-jump-${room.id}`}
                                                type="button"
                                                className={`sb-room-card ${currentRoom === room.target && isInRoom ? 'current' : ''}`}
                                                onClick={() => handleJump(room.target)}
                                            >
                                                <span className="sb-room-num">0{i + 1}</span>
                                                <span className="sb-room-title">{room.label}</span>
                                                <span className="sb-room-desc">{room.desc}</span>
                                            </button>
                                        ))}
                                    </div>

                                    <h3 className="sb-h3">Controls &amp; Tips</h3>
                                    <ul className="sb-tips">
                                        <li><strong>Desktop:</strong> Click doors to enter, scroll wheel to move through the corridor/sky, drag to spin the Skills Lab tower, click cards to flip.</li>
                                        <li><strong>Keyboard:</strong> Arrow Up/Down or Space to walk, Arrow Left/Right to glance, Tab &amp; Enter for controls, Escape to close panels.</li>
                                        <li><strong>Mobile / Touch:</strong> Swipe vertically to walk or fly, swipe horizontally in Gallery, tap doors, balloons, and screens to inspect.</li>
                                    </ul>
                                </div>
                            )}

                            {tab === 'projects' && (
                                <div className="sb-guide-section">
                                    <p className="sb-guide-intro">
                                        Four main project cards. Unverified tech stacks, repository links, live demos, and screenshots are intentionally left blank until verified from source code.
                                    </p>
                                    <div className="sb-projects-grid">
                                        {PROJECTS.map((p) => (
                                            <article key={p.id} className="sb-project-card">
                                                <div className="sb-project-head">
                                                    <h3>{p.title}</h3>
                                                    <span className="sb-project-cat">{p.category}</span>
                                                </div>
                                                <p className="sb-project-desc">{p.description}</p>
                                                {p.features?.length > 0 && (
                                                    <ul className="sb-project-features">
                                                        {p.features.map((f, idx) => (
                                                            <li key={idx}>{f}</li>
                                                        ))}
                                                    </ul>
                                                )}
                                                <div className="sb-project-links">
                                                    {p.url && (
                                                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="sb-link-btn primary">
                                                            Live Demo ↗
                                                        </a>
                                                    )}
                                                    {p.repoUrl && (
                                                        <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="sb-link-btn">
                                                            GitHub ↗
                                                        </a>
                                                    )}
                                                    {!p.url && !p.repoUrl && (
                                                        <span className="sb-link-note">{p.proposedStackNote || 'Links & stack pending verification'}</span>
                                                    )}
                                                </div>
                                            </article>
                                        ))}
                                    </div>

                                    {OTHER_VERIFIED_PROJECTS?.length > 0 && (
                                        <>
                                            <h3 className="sb-h3">Additional Verified Builds (Skills Lab)</h3>
                                            <div className="sb-projects-grid">
                                                {OTHER_VERIFIED_PROJECTS.map((p) => (
                                                    <article key={p.id} className="sb-project-card">
                                                        <div className="sb-project-head">
                                                            <h3>{p.title}</h3>
                                                            <span className="sb-project-cat">{p.category}</span>
                                                        </div>
                                                        <p className="sb-project-desc">{p.description}</p>
                                                        {p.techStack?.length > 0 && (
                                                            <div className="sb-tags">
                                                                {p.techStack.map((t) => (
                                                                    <span key={t} className="sb-tag">{t}</span>
                                                                ))}
                                                            </div>
                                                        )}
                                                        <div className="sb-project-links">
                                                            {p.url && (
                                                                <a href={p.url} target="_blank" rel="noopener noreferrer" className="sb-link-btn primary">
                                                                    Live Demo ↗
                                                                </a>
                                                            )}
                                                            {p.repoUrl && (
                                                                <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="sb-link-btn">
                                                                    GitHub ↗
                                                                </a>
                                                            )}
                                                        </div>
                                                    </article>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                            {tab === 'about' && (
                                <div className="sb-guide-section">
                                    <div className="sb-about-grid">
                                        <div className="sb-info-box">
                                            <h3>Education</h3>
                                            <p><strong>B.Tech Computer Science and Engineering (Cyber Security)</strong></p>
                                            <p>RGM College · Affiliated with JNTUA</p>
                                        </div>
                                        <div className="sb-info-box">
                                            <h3>Verified Technologies</h3>
                                            <p>Python · Django · HTML · CSS · JavaScript · SQLite (SpendWise)</p>
                                        </div>
                                    </div>

                                    <h3 className="sb-h3">Interests</h3>
                                    <div className="sb-tags">
                                        {PROFILE.interests.map((interest) => (
                                            <span key={interest} className="sb-tag">{interest}</span>
                                        ))}
                                    </div>

                                    <h3 className="sb-h3">Contact Studio</h3>
                                    <div className="sb-contact-row">
                                        {LINKS.email && (
                                            <a href={`mailto:${LINKS.email}`} className="sb-link-btn primary">
                                                Email: {LINKS.email}
                                            </a>
                                        )}
                                        {LINKS.github && (
                                            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="sb-link-btn">
                                                GitHub (@satya152-hash) ↗
                                            </a>
                                        )}
                                        {LINKS.linkedin && (
                                            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="sb-link-btn">
                                                LinkedIn ↗
                                            </a>
                                        )}
                                    </div>

                                    <p className="sb-credit">
                                        {ROOM_NAMES.studio.menu}: based on ITom&apos;s open-source 3D sketchbook engine (MIT License).
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            )}
        </>
    );
};

export default SketchbookGuide;
