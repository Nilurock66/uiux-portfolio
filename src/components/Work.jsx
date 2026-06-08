import React from 'react';
import { Link } from 'react-router-dom';

const Work = () => {
    const projects = [
        {
            id: 'nimbus-uno',
            title: 'Improving Platform Navigation',
            company: 'NEWTON SCHOOL',
            year: '2023',
            image: '/nimbus.svg',
            imageBg: '#e8eef6',
            imageObjectFit: 'contain',
            link: '/case-study/nimbus-uno',
            desc: 'Redesigned the core navigation system to improve discoverability and reduce user friction across the learning platform.'
        },
        {
            id: 'mrm-vault',
            title: 'AI Tryouts - Interview Practice',
            company: 'NEWTON SCHOOL',
            year: '2023',
            image: '/mrm-vault.svg',
            imageBg: '#6366f1',
            imageObjectFit: 'contain',
            link: '/case-study/mrm-vault',
            desc: 'Designed an AI-powered mock interview experience that helps students practice and improve their interview skills.'
        },
        {
            id: 'stage-ott',
            title: 'Conversion Rate Optimization',
            company: 'STAGE OTT',
            year: '2023',
            image: '/stage.svg',
            imageBg: '#fee2e2',
            imageObjectFit: 'contain',
            link: '#',
            desc: 'Led UX research and design efforts focused on optimizing subscription conversion rates for a regional OTT platform.'
        },
        {
            id: 'pocketful',
            title: 'Mobile Stock Research App',
            company: 'POCKETFUL',
            year: '2024',
            image: 'https://placehold.co/800x600/ffffff/111111?text=Pocketful',
            imageObjectFit: 'cover',
            link: '/case-study/pocketful',
            desc: 'Designed a mobile-first stock research app focused on information and education for retail investors.'
        }
    ];

    return (
        <section id="work" className="work-section">
            <div className="work-container reveal">
                <div className="work-layout">
                    {/* Left Sticky Header */}
                    <div className="work-sidebar">
                        <div className="work-sidebar-content">
                            <div className="work-icon-box">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                                </svg>
                            </div>
                            <h2>Selected Works</h2>
                            <p>A curated collection of my most impactful digital experiences and design case studies.</p>
                        </div>
                    </div>

                    {/* Right Scrolling Projects */}
                    <div className="work-list">
                        {projects.map((project, index) => {
                            const isLink = project.link && project.link !== '#';
                            const CardWrapper = isLink ? Link : 'div';
                            const cardProps = isLink ? { to: project.link } : {};

                            return (
                                <div 
                                    key={project.id} 
                                    className={`work-item stagger-delay-${(index % 3) + 1}`}
                                    style={{ 
                                        top: `calc(var(--nav-height, 80px) + 2rem + ${index * 4}rem)`,
                                        zIndex: index + 1
                                    }}
                                >
                                    <div className="work-browser-header">
                                        <div className="browser-dots">
                                            <span></span><span></span><span></span>
                                        </div>
                                        
                                        <div className="browser-tab-container">
                                            <div className="browser-tab">
                                                <svg className="tab-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                                                    <line x1="8" y1="21" x2="16" y2="21"></line>
                                                    <line x1="12" y1="17" x2="12" y2="21"></line>
                                                </svg>
                                                <span className="browser-tab-title">{project.title}</span>
                                                <span className="browser-tab-close">×</span>
                                            </div>
                                            <div className="browser-tab-new">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="browser-actions">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <circle cx="12" cy="12" r="1"></circle>
                                                <circle cx="19" cy="12" r="1"></circle>
                                                <circle cx="5" cy="12" r="1"></circle>
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="work-item-content">
                                        <CardWrapper 
                                            {...cardProps} 
                                            className={isLink ? "work-card-link" : "work-card-link no-hover"} 
                                            aria-label={isLink ? `View ${project.title} case study` : project.title}
                                        >
                                            <div className="work-card-visual">
                                                {project.imageBg ? (
                                                    <div className="work-visual-bg" style={{ backgroundColor: project.imageBg }}>
                                                        <img src={project.image} alt="" className="work-visual-img logo-mode" loading="lazy" />
                                                    </div>
                                                ) : (
                                                    <div className="work-visual-bg">
                                                        <img src={project.image} alt="" className="work-visual-img cover-mode" loading="lazy" />
                                                    </div>
                                                )}
                                                
                                                {isLink && (
                                                    <div className="work-visual-overlay">
                                                        <span className="work-cta">
                                                            View Project
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                                                <polyline points="12 5 19 12 12 19"></polyline>
                                                            </svg>
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </CardWrapper>

                                        <div className="work-item-details">
                                            <div className="work-item-meta">
                                                <span className="work-company">{project.company}</span>
                                                <span className="work-year">{project.year}</span>
                                            </div>
                                            <h3 className="work-item-title">{project.title}</h3>
                                            <p className="work-item-desc">{project.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <style>{`
                .work-section {
                    background-color: var(--bg-color);
                    padding: var(--section-padding) 0;
                    position: relative;
                }

                .work-container {
                    max-width: var(--max-width, 1400px);
                    margin: 0 auto;
                    padding: 0 5%;
                }

                .work-layout {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 4rem;
                }

                @media (min-width: 1024px) {
                    .work-layout {
                        grid-template-columns: 4fr 8fr;
                        gap: 6rem;
                    }
                }

                /* Sidebar (Sticky on Desktop) */
                .work-sidebar {
                    position: relative;
                }

                @media (min-width: 1024px) {
                    .work-sidebar-content {
                        position: sticky;
                        top: calc(var(--nav-height, 80px) + 4rem);
                    }
                }

                .work-icon-box {
                    width: 56px;
                    height: 56px;
                    background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(99, 102, 241, 0.05) 100%);
                    border: 1px solid rgba(99, 102, 241, 0.2);
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--accent-color);
                    margin-bottom: 2rem;
                    box-shadow: 0 8px 32px var(--accent-subtle);
                }
                
                body.light-theme .work-icon-box {
                    background: linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(79, 70, 229, 0.02) 100%);
                    border: 1px solid rgba(79, 70, 229, 0.15);
                }

                .work-sidebar h2 {
                    font-size: clamp(2.5rem, 4vw, 4rem);
                    font-weight: 800;
                    line-height: 1.1;
                    letter-spacing: -0.03em;
                    color: var(--header-text);
                    margin-bottom: 1.5rem;
                }

                .work-sidebar p {
                    font-size: 1.1rem;
                    color: var(--text-muted);
                    max-width: 400px;
                    line-height: 1.7;
                }

                /* Project List */
                .work-list {
                    display: flex;
                    flex-direction: column;
                    gap: 6rem;
                    padding-bottom: 20vh; /* Allows the last card to stick briefly before scrolling out */
                }

                @media (max-width: 768px) {
                    .work-list {
                        gap: 4rem;
                        padding-bottom: 10vh;
                    }
                }

                /* Sticky Card Layout */
                .work-item {
                    display: flex;
                    flex-direction: column;
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-top-color: rgba(255, 255, 255, 0.08);
                    border-radius: 16px; /* Sharper Pro Max corners instead of --radius-xl */
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15), 0 -8px 32px rgba(0, 0, 0, 0.2);
                    transition: border-color 0.4s ease;
                    position: sticky;
                    overflow: hidden;
                    will-change: transform;
                }

                body.light-theme .work-item {
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08), 0 -8px 24px rgba(0, 0, 0, 0.08);
                    border-top-color: #ffffff;
                }

                .work-item:hover {
                    border-color: rgba(99, 102, 241, 0.3);
                }
                
                body.light-theme .work-item:hover {
                    border-color: rgba(79, 70, 229, 0.4);
                }

                /* UIUX Pro Max Browser Header */
                .work-browser-header {
                    display: flex;
                    align-items: center;
                    padding: 0 1rem;
                    height: 3.5rem;
                    background: #151515; /* Dark OS frame, stands out from card-bg */
                    border-bottom: 1px solid var(--card-border);
                    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
                    position: relative;
                }

                body.light-theme .work-browser-header {
                    background: #e2e8f0; /* Premium OS light frame */
                    border-bottom-color: #cbd5e1;
                    box-shadow: inset 0 1px 0 #ffffff;
                }
                
                .browser-dots {
                    display: flex;
                    gap: 8px;
                    margin-right: 1.5rem;
                }
                
                .browser-dots span {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2);
                }
                
                body.light-theme .browser-dots span {
                    box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.1);
                }
                
                /* Vibrant dots in BOTH light and dark mode, ignoring light-theme text color cascades */
                .browser-dots span:nth-child(1) { background-color: #ff5f56; }
                .browser-dots span:nth-child(2) { background-color: #ffbd2e; }
                .browser-dots span:nth-child(3) { background-color: #27c93f; }
                
                .browser-tab-container {
                    display: flex;
                    height: 100%;
                    align-items: flex-end;
                    flex-grow: 1;
                    gap: 0.25rem;
                }

                .browser-tab {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    height: 2.75rem;
                    padding: 0 1rem;
                    background: var(--card-bg);
                    border-radius: 8px 8px 0 0;
                    border: 1px solid var(--card-border);
                    border-bottom: none;
                    min-width: 160px;
                    max-width: 220px;
                    position: relative;
                }

                body.light-theme .browser-tab {
                    border-color: #cbd5e1;
                    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.02);
                }

                .browser-tab::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: var(--accent-color);
                    border-radius: 8px 8px 0 0;
                    opacity: 0.8;
                }
                
                body.light-theme .browser-tab::before {
                    opacity: 1;
                }

                .tab-icon {
                    color: var(--text-muted);
                }

                .browser-tab-title {
                    font-size: 0.75rem;
                    font-weight: 500;
                    color: var(--text-main);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    flex-grow: 1;
                }

                .browser-tab-close {
                    font-size: 1rem;
                    color: var(--text-muted);
                    line-height: 1;
                    opacity: 0.5;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .browser-tab-close:hover {
                    opacity: 1;
                    color: #ff5f56;
                }

                .browser-tab-new {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 28px;
                    height: 28px;
                    border-radius: 6px;
                    color: var(--text-muted);
                    margin-bottom: 0.25rem;
                    cursor: pointer;
                    transition: background 0.2s;
                }
                
                .browser-tab-new:hover {
                    background: rgba(255, 255, 255, 0.05);
                }

                body.light-theme .browser-tab-new:hover {
                    background: rgba(0, 0, 0, 0.05);
                }

                .browser-actions {
                    color: var(--text-muted);
                    margin-left: auto;
                    display: flex;
                    align-items: center;
                    opacity: 0.5;
                }

                .work-item-content {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                @media (min-width: 768px) {
                    .work-item-content {
                        padding: 1.5rem 2.5rem 2.5rem 2.5rem;
                        gap: 1.5rem;
                    }
                }

                .work-card-link {
                    display: block;
                    text-decoration: none;
                    border-radius: var(--radius-lg);
                    outline: none;
                    cursor: pointer;
                }
                
                .work-card-link.no-hover {
                    cursor: default;
                }

                .work-card-link:focus-visible {
                    box-shadow: 0 0 0 3px var(--bg-color), 0 0 0 6px var(--accent-color);
                }

                .work-card-visual {
                    position: relative;
                    width: 100%;
                    border-radius: var(--radius-lg);
                    overflow: hidden;
                    aspect-ratio: 21/9;
                    max-height: 420px;
                    background: var(--bg-elevated);
                    border: 1px solid var(--card-border);
                    transform: translateZ(0);
                    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
                }
                
                body.light-theme .work-card-visual {
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
                }

                @media (max-width: 768px) {
                    .work-card-visual {
                        aspect-ratio: 16/9;
                    }
                }

                .work-visual-bg {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .work-card-link:not(.no-hover):hover .work-visual-bg,
                .work-card-link:not(.no-hover):focus-visible .work-visual-bg {
                    transform: scale(1.05);
                }

                .work-visual-img {
                    transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .work-visual-img.logo-mode {
                    width: 45%;
                    height: 45%;
                    object-fit: contain;
                }

                .work-visual-img.cover-mode {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .work-card-link:not(.no-hover):hover .work-visual-img.logo-mode {
                    transform: scale(1.1);
                }

                .work-visual-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 60%);
                    opacity: 0;
                    display: flex;
                    align-items: flex-end;
                    padding: 2.5rem;
                    transition: opacity 0.4s ease;
                }

                .work-card-link:not(.no-hover):hover .work-visual-overlay,
                .work-card-link:not(.no-hover):focus-visible .work-visual-overlay {
                    opacity: 1;
                }

                .work-cta {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.75rem;
                    background: rgba(255, 255, 255, 0.15);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    padding: 0.8rem 1.6rem;
                    border-radius: 100px;
                    color: #fff;
                    font-weight: 600;
                    font-size: 0.95rem;
                    transform: translateY(20px);
                    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                }

                .work-card-link:not(.no-hover):hover .work-cta,
                .work-card-link:not(.no-hover):focus-visible .work-cta {
                    transform: translateY(0);
                    background: rgba(255, 255, 255, 0.25);
                }

                .work-item-details {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    padding: 0 0.5rem;
                }

                .work-item-meta {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .work-company {
                    font-size: 0.85rem;
                    font-weight: 700;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: var(--accent-color);
                }

                .work-year {
                    font-size: 0.8rem;
                    font-weight: 600;
                    color: var(--text-muted);
                    padding: 0.25rem 0.75rem;
                    border: 1px solid var(--glass-border);
                    border-radius: 6px;
                    background: var(--glass-bg);
                }

                .work-item-title {
                    font-family: var(--font-heading);
                    font-size: 2.2rem;
                    font-weight: 700;
                    color: var(--header-text);
                    margin: 0;
                    line-height: 1.2;
                    transition: color 0.3s ease;
                }
                
                @media (max-width: 768px) {
                    .work-item-title {
                        font-size: 1.8rem;
                    }
                }

                .work-card-link:not(.no-hover):hover + .work-item-details .work-item-title,
                .work-card-link:not(.no-hover):focus-visible + .work-item-details .work-item-title {
                    color: var(--accent-color);
                }

                .work-item-desc {
                    font-size: 1.1rem;
                    color: var(--text-muted);
                    max-width: 650px;
                    line-height: 1.6;
                    margin: 0;
                }
            `}</style>
        </section>
    );
};

export default Work;
