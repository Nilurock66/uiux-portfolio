import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MoreProjects = ({ currentProject }) => {
    const scrollRef = useRef(null);

    const allProjects = [
        {
            id: 'nimbus-uno',
            title: 'Improving Platform Navigation',
            company: 'NEWTON SCHOOL',
            year: '2023',
            image: '/nimbus.svg',
            imageBg: '#e8eef6',
            imageObjectFit: 'contain',
            link: '/case-study/nimbus-uno'
        },
        {
            id: 'mrm-vault',
            title: 'AI Tryouts - Interview Practice',
            company: 'NEWTON SCHOOL',
            year: '2023',
            image: '/mrm-vault.svg',
            imageBg: '#6366f1',
            imageObjectFit: 'contain',
            link: '/case-study/mrm-vault'
        },
        {
            id: 'stage-ott',
            title: 'Conversion Rate Optimization',
            company: 'STAGE OTT',
            year: '2023',
            image: '/stage.svg',
            imageBg: '#fee2e2',
            imageObjectFit: 'contain',
            link: '#'
        },
        {
            id: 'pocketful',
            title: 'Mobile Stock Research App',
            company: 'POCKETFUL',
            year: '2024',
            image: 'https://placehold.co/800x600/ffffff/111111?text=Pocketful',
            imageObjectFit: 'cover',
            link: '/case-study/pocketful'
        }
    ];

    // Filter out the current project
    const otherProjects = allProjects.filter(p => p.id !== currentProject);

    // Enable mouse wheel horizontal scrolling
    useEffect(() => {
        const el = scrollRef.current;
        if (el) {
            const onWheel = (e) => {
                if (e.deltaY === 0) return;
                const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
                const isAtStart = el.scrollLeft <= 0;
                if ((e.deltaY > 0 && isAtEnd) || (e.deltaY < 0 && isAtStart)) return;

                e.preventDefault();
                el.scrollLeft += e.deltaY * 1.5;
            };
            el.addEventListener('wheel', onWheel);
            return () => el.removeEventListener('wheel', onWheel);
        }
    }, []);

    return (
        <section className="more-projects-section reveal">
            <h2 className="more-projects-title">More Projects</h2>
            <div ref={scrollRef} className="more-projects-scroll-container hide-scrollbar">
                {otherProjects.map((project, index) => {
                    const CardWrapper = project.link && project.link !== '#' ? Link : 'div';
                    const cardProps = project.link && project.link !== '#' ? { to: project.link } : {};

                    return (
                        <CardWrapper
                            key={project.id}
                            {...cardProps}
                            className={`more-work-card stagger-delay-${(index % 3) + 1}`}
                        >
                            <div className="more-work-card-image-wrapper">
                                <img src={project.image} alt={project.title} className="more-work-card-img" />
                                <span className="more-work-year-tag">{project.year}</span>
                            </div>
                            <div className="more-work-card-content">
                                <div className="more-work-card-sub">
                                    <span className="more-work-company">{project.company}</span>
                                    <svg className="more-work-card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <polyline points="12 16 16 12 12 8"></polyline>
                                        <line x1="8" y1="12" x2="16" y2="12"></line>
                                    </svg>
                                </div>
                                <h3 className="more-work-card-title">{project.title}</h3>
                            </div>
                        </CardWrapper>
                    );
                })}
                <div style={{ minWidth: '5%' }}></div>
            </div>

            <style>{`
                .more-projects-section {
                    padding: 80px 0;
                    border-top: 1px solid var(--glass-border);
                    overflow: hidden;
                }

                .more-projects-title {
                    font-family: var(--font-heading);
                    font-size: 2.2rem;
                    margin-bottom: 3rem;
                    color: var(--header-text);
                    text-align: center;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                }

                .more-projects-scroll-container {
                    display: flex;
                    gap: 2rem;
                    overflow-x: auto;
                    padding: 0 5%;
                    scrollbar-width: none;
                    -ms-overflow-style: none;
                    cursor: grab;
                }

                .more-projects-scroll-container::-webkit-scrollbar {
                    display: none;
                }

                .more-work-card {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
                    border: 1px solid var(--glass-border);
                    border-top: 1px solid var(--glass-border-hover);
                    border-radius: var(--radius-xl);
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    text-decoration: none;
                    transition: all 0.5s var(--transition-fluid);
                    overflow: hidden;
                    cursor: pointer;
                    min-width: 440px;
                    max-width: 440px;
                    flex-shrink: 0;
                }

                body.light-theme .more-work-card {
                    background: var(--card-bg);
                }

                .more-work-card:hover {
                    transform: translateY(-6px);
                    border-color: rgba(99, 102, 241, 0.15);
                    border-top-color: rgba(99, 102, 241, 0.3);
                    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
                }

                .more-work-card-image-wrapper {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 4/3;
                    padding: 1rem;
                }

                .more-work-card-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: calc(var(--radius-xl) - 8px);
                }

                .more-work-year-tag {
                    position: absolute;
                    top: 1.5rem;
                    right: 1.5rem;
                    background: rgba(10, 10, 10, 0.6);
                    backdrop-filter: blur(12px);
                    color: rgba(255, 255, 255, 0.95);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 0.25rem 0.75rem;
                    border-radius: 8px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    letter-spacing: 0.5px;
                }

                .more-work-card-content {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }

                .more-work-card-sub {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .more-work-company {
                    font-family: var(--font-main);
                    font-size: 0.75rem;
                    font-weight: 700;
                    color: var(--text-muted);
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                .more-work-card-arrow {
                    color: var(--text-muted);
                    transition: all 0.3s var(--transition-fluid);
                }

                .more-work-card:hover .more-work-card-arrow {
                    color: var(--accent-color);
                    transform: translateX(4px);
                }

                .more-work-card-title {
                    font-family: var(--font-heading);
                    font-size: 1.35rem;
                    font-weight: 600;
                    color: var(--header-text);
                    margin: 0;
                    line-height: 1.4;
                }

                .hide-scrollbar:active {
                    cursor: grabbing;
                }

                @media (max-width: 640px) {
                    .more-work-card {
                        min-width: 300px;
                        max-width: 300px;
                    }
                }
            `}</style>
        </section>
    );
};

export default MoreProjects;
