import { useScene } from '../../context/SceneContext';
import { useGalleryProjects, useStudioContent, useAwards } from '../../hooks/useSanityData';
import '../../styles/ScreenReaderOverlay.scss';
import { PROJECTS, AWARDS, LINKS, PROFILE, ROOM_NAMES } from '../../config/portfolio';
import { CONTENT_DATA } from '../canvas/rooms/Studio/contentData';

/**
 * ScreenReaderOverlay — Accessibility Layer
 *
 * Invisible HTML navigation providing full screen-reader and keyboard access
 * to every room, project, skill area, and contact link inside the 3D world.
 */
const ScreenReaderOverlay = () => {
    const { hasEntered, isInRoom, currentRoom, teleportTo, requestExit } = useScene();

    const projects = useGalleryProjects() || PROJECTS;
    const studio = useStudioContent() || CONTENT_DATA;
    const awards = useAwards() || { sotd: AWARDS.certs, sotm: AWARDS.wins, other: AWARDS.code };

    const activeRoomLabel =
        currentRoom && ROOM_NAMES[currentRoom] ? ROOM_NAMES[currentRoom].menu : currentRoom;

    return (
        <div className="sr-overlay" role="complementary" aria-label="Accessible navigation for Satya Santosh 3D portfolio">
            <a href="#sr-main-nav" className="sr-only sr-focusable">
                Skip to accessible navigation
            </a>

            <nav id="sr-main-nav" className="sr-only" aria-label="Portfolio rooms">
                <h1>{PROFILE.fullName} — {PROFILE.role} Portfolio</h1>
                <h2>Portfolio Navigation</h2>

                {!hasEntered && (
                    <p>
                        Welcome to {PROFILE.fullName}&apos;s interactive 3D sketchbook portfolio. Click or press Enter on the entrance doors to enter, or use the sketchbook guide button for non-3D navigation.
                    </p>
                )}

                {hasEntered && !isInRoom && (
                    <>
                        <p>You are in the Introduction corridor. Choose a room to explore:</p>
                        <ul>
                            <li>
                                <button onClick={() => teleportTo('about')} type="button">
                                    About &amp; Journey — Profile, interests, RGM College &amp; JNTUA journey, and skill balloons
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('gallery')} type="button">
                                    Project Gallery — Four main projects: Eren AI, SmartBuyer, RaBoard, and Loci AI
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('studio')} type="button">
                                    Skills Lab — Technologies, learning areas, and project screens
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('contact')} type="button">
                                    Contact Studio — Email and verified links
                                </button>
                            </li>
                        </ul>
                    </>
                )}

                {hasEntered && isInRoom && (
                    <>
                        <p>You are in {activeRoomLabel}.</p>
                        <button onClick={requestExit} type="button">
                            Go back to corridor
                        </button>

                        {currentRoom === 'about' && (
                            <div aria-label="About and learning journey content">
                                <h3>About {PROFILE.fullName}</h3>
                                <p>{PROFILE.summary}</p>
                                <p>Education: {PROFILE.education}</p>

                                {awards && (
                                    <section>
                                        <h4>Interests, Learning Journey &amp; Goals</h4>
                                        <ul>
                                            {['sotd', 'sotm', 'other'].map((k) =>
                                                awards[k]?.items?.map((item, i) => (
                                                    <li key={`${k}-${i}`}>
                                                        {item.label} — {item.date}{' '}
                                                        {item.url && <a href={item.url}>Open link</a>}
                                                    </li>
                                                ))
                                            )}
                                        </ul>
                                    </section>
                                )}
                            </div>
                        )}

                        {currentRoom === 'gallery' && (
                            <div aria-label="Project gallery content">
                                <h3>Project Gallery</h3>
                                <p>Browse four main project cards hanging on a clothesline. Click a card to flip it for verified details.</p>

                                <ul>
                                    {projects.map((p, i) => (
                                        <li key={i}>
                                            <h4>{p.title}</h4>
                                            <p>{p.description}</p>
                                            {p.url && <a href={p.url}>Live demo for {p.title}</a>}
                                            {p.repoUrl && <a href={p.repoUrl}>GitHub source for {p.title}</a>}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {currentRoom === 'studio' && (
                            <div aria-label="Skills Lab content">
                                <h3>Skills Lab</h3>
                                <p>Explore verified technologies, learning areas, and project screens arranged on rotating 3D monitors, TVs, and phones.</p>

                                <ul>
                                    {studio.map((s, i) => (
                                        <li key={i}>
                                            <h4>{s.title} ({s.platform})</h4>
                                            <p>{s.description}</p>
                                            {s.url && <a href={s.url}>View link</a>}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {currentRoom === 'contact' && (
                            <div aria-label="Contact studio content">
                                <h3>Contact Studio</h3>
                                <p>Reach {PROFILE.fullName} via email or verified profiles:</p>
                                <ul>
                                    {LINKS.email && <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>}
                                    {LINKS.github && <li><a href={LINKS.github}>GitHub</a></li>}
                                    {LINKS.linkedin && <li><a href={LINKS.linkedin}>LinkedIn</a></li>}
                                </ul>
                            </div>
                        )}

                        <h3>Quick Navigation</h3>
                        <ul>
                            {currentRoom !== 'about' && (
                                <li><button onClick={() => teleportTo('about')} type="button">Go to About &amp; Journey</button></li>
                            )}
                            {currentRoom !== 'gallery' && (
                                <li><button onClick={() => teleportTo('gallery')} type="button">Go to Project Gallery</button></li>
                            )}
                            {currentRoom !== 'studio' && (
                                <li><button onClick={() => teleportTo('studio')} type="button">Go to Skills Lab</button></li>
                            )}
                            {currentRoom !== 'contact' && (
                                <li><button onClick={() => teleportTo('contact')} type="button">Go to Contact Studio</button></li>
                            )}
                        </ul>
                    </>
                )}
            </nav>

            <div aria-live="polite" aria-atomic="true" className="sr-only">
                {isInRoom && `Entered ${activeRoomLabel}`}
            </div>
        </div>
    );
};

export default ScreenReaderOverlay;
