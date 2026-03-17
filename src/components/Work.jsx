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
            link: '/case-study/nimbus-uno'
        },
        {
            id: 'mrm-vault',
            title: 'AI Tryouts - Interview Practice',
            company: 'NEWTON SCHOOL',
            year: '2023',
            image: '/mrm-vault.svg',
            imageBg: '#ea580c',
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

    return (
        <section id="work" className="work-section">
            <div className="work-outer-container reveal">

                <div className="work-header">
                    <div className="work-header-left">
                        <div className="icon-box">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                            </svg>
                        </div>
                        <div className="work-header-text">
                            <h2>Work</h2>
                            <p>A curated collection showcasing all my designs</p>
                        </div>
                    </div>
                </div>

                <div className="work-grid">
                    {projects.map((project, index) => {
                        const CardWrapper = project.link && project.link !== '#' ? Link : 'div';
                        const cardProps = project.link && project.link !== '#' ? { to: project.link } : {};

                        return (
                            <CardWrapper
                                key={project.id}
                                {...cardProps}
                                className={`work-card stagger-delay-${(index % 3) + 1}`}
                            >
                                <div className="work-card-image-wrapper">
                                    {project.imageBg ? (
                                        <div style={{
                                            width: '100%',
                                            height: '100%',
                                            backgroundColor: project.imageBg,
                                            borderRadius: '16px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                style={{ width: '50%', height: '50%', objectFit: 'contain' }}
                                            />
                                        </div>
                                    ) : (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="work-card-img"
                                        />
                                    )}
                                    <span className="work-year-tag">{project.year}</span>
                                </div>
                                <div className="work-card-content">
                                    <div className="work-card-sub">
                                        <span className="work-company">{project.company}</span>
                                        <svg className="work-card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <polyline points="12 16 16 12 12 8"></polyline>
                                            <line x1="8" y1="12" x2="16" y2="12"></line>
                                        </svg>
                                    </div>
                                    <h3 className="work-card-title">{project.title}</h3>
                                </div>
                            </CardWrapper>
                        );
                    })}
                </div>
            </div>

            <style>{`
                .work-section {
                    background-color: #0a0a0a;
                    padding: var(--section-padding) 0;
                    display: flex;
                    justify-content: center;
                }

                .work-outer-container {
                    max-width: 1400px;
                    width: 100%;
                    background: rgba(26, 26, 26, 0.4);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 40px;
                    padding: 3rem;
                }

                .work-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 3rem;
                }

                .work-header-left {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }

                .icon-box {
                    width: 56px;
                    height: 56px;
                    background: #1f1f1f;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #a3a3a3;
                    box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.5);
                }

                .work-header-text h2 {
                    font-size: 2.25rem; // Increased from 1.5rem
                    font-weight: 700;
                    color: #ffffff;
                    margin: 0 0 0.5rem 0;
                }

                .work-header-text p {
                    font-size: 0.95rem;
                    color: #a3a3a3;
                    margin: 0;
                }

                .work-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 2rem;
                }

                .work-card {
                    background: linear-gradient(165deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 40%), #151515;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-top-color: rgba(255, 255, 255, 0.1);
                    border-radius: 24px;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    text-decoration: none;
                    transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
                    overflow: hidden;
                    cursor: pointer;
                    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
                }

                .work-card:hover {
                    transform: translateY(-8px) scale(1.02);
                    border-color: rgba(255, 255, 255, 0.1);
                    border-top-color: rgba(255, 255, 255, 0.25);
                    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.5);
                    background: linear-gradient(165deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 50%), #181818;
                }

                .work-card-image-wrapper {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 4/3;
                    padding: 1rem;
                }

                .work-card-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 16px;
                }

                .work-year-tag {
                    position: absolute;
                    top: 1.5rem;
                    right: 1.5rem;
                    background: rgba(0, 0, 0, 0.4);
                    backdrop-filter: blur(8px);
                    color: rgba(255, 255, 255, 0.9);
                    padding: 0.25rem 0.75rem;
                    border-radius: 8px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    letter-spacing: 0.5px;
                }

                .work-card-content {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }

                .work-card-sub {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .work-company {
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #888;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                }

                .work-card-arrow {
                    color: #888;
                    transition: color 0.2s ease, transform 0.2s ease;
                }

                .work-card:hover .work-card-arrow {
                    color: #fff;
                    transform: translateX(2px);
                }

                .work-card-title {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin: 0;
                    line-height: 1.4;
                }

                @media (max-width: 768px) {
                    .work-header {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 1.5rem;
                    }
                    .work-outer-container {
                        padding: 1.5rem;
                        border-radius: 24px;
                    }
                }
            `}</style>
        </section>
    );
};

export default Work;
