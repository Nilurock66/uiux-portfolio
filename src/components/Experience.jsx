import React from 'react';

const Experience = () => {
    const experiences = [
        {
            role: 'Senior UI/UX Designer',
            company: 'Solytics Partners',
            period: 'AUG 2024 - PRESENT',
            description: "In my role as a Senior UI/UX Designer at Solytics Partners, I'm responsible for end-to-end feature delivery following a comprehensive design process that includes product thinking, incorporating business perspectives, UI design, QA testing, and reviewing other designers' work to provide feedback. I also manage and maintain the design system.",
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
            ),
            isCurrent: true
        },
        {
            role: 'UIUX Designer',
            company: 'STAGE OTT',
            period: 'DEC 2022 - AUG 2023',
            description: "Spearheaded user experience initiatives for a regional dialect OTT platform. Led end-to-end UX research and design efforts focused on conversion rate optimization, successfully translating deep user feedback into highly intuitive, retention-driven interfaces.",
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
            )
        },
        {
            role: 'Associate UX Analyst',
            company: 'Netsolutions',
            period: 'AUG 2021 - DEC 2022',
            description: "Conducted comprehensive UX audits and heuristic evaluations across diverse mobile and desktop applications. Collaborated closely with cross-functional teams to identify usability friction points and deliver actionable design recommendations that elevated the overall user journey.",
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            )
        }
    ];

    return (
        <section id="experience" className="section exp-section">
            <div className="reveal exp-grid-layout">
                <div className="exp-left">
                    <h2 className="exp-title">Work<br />Experience</h2>
                </div>

                <div className="exp-timeline">
                    {experiences.map((exp, index) => (
                        <div key={index} className={`exp-item ${exp.isCurrent ? 'exp-current' : ''}`}>
                            {/* Timeline connector */}
                            <div className="exp-timeline-track">
                                <div className={`exp-dot ${exp.isCurrent ? 'exp-dot-active' : ''}`}></div>
                                {index < experiences.length - 1 && <div className="exp-line"></div>}
                            </div>

                            <div className="exp-item-content">
                                <div className="exp-item-header">
                                    <div className="exp-icon-box">{exp.icon}</div>
                                    <div className="exp-header-main">
                                        <div className="exp-role-text">
                                            <h3 className="exp-role">{exp.role}</h3>
                                            <p className="exp-company">{exp.company}</p>
                                        </div>
                                        <span className={`exp-period ${exp.isCurrent ? 'exp-period-active' : ''}`}>{exp.period}</span>
                                    </div>
                                </div>
                                <p className="exp-desc">{exp.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .exp-section {
                    background-color: var(--bg-color);
                }

                .exp-grid-layout {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 0 2rem;
                    display: grid;
                    grid-template-columns: minmax(280px, 1fr) 2fr;
                    gap: 4rem;
                }

                .exp-left {
                    position: sticky;
                    top: 120px;
                    height: fit-content;
                }

                .exp-title {
                    font-family: var(--font-heading);
                    font-size: 4.5rem;
                    color: var(--header-text);
                    line-height: 1.05;
                    font-weight: 800;
                    margin: 0;
                    letter-spacing: -0.03em;
                }

                .exp-timeline {
                    display: flex;
                    flex-direction: column;
                }

                .exp-item {
                    display: flex;
                    gap: 2rem;
                    padding-bottom: 3rem;
                }

                .exp-item:last-child {
                    padding-bottom: 0;
                }

                /* Timeline track */
                .exp-timeline-track {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding-top: 0.5rem;
                    flex-shrink: 0;
                    width: 20px;
                }

                .exp-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.15);
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    flex-shrink: 0;
                    transition: all 0.3s ease;
                }

                .exp-dot-active {
                    background: var(--accent-color);
                    border-color: var(--accent-color);
                    box-shadow: 0 0 12px var(--accent-glow);
                    animation: glow-pulse 2s ease-in-out infinite;
                }

                body.light-theme .exp-dot {
                    background: rgba(0, 0, 0, 0.1);
                    border-color: rgba(0, 0, 0, 0.15);
                }

                .exp-line {
                    width: 1.5px;
                    flex: 1;
                    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.03));
                    margin-top: 0.5rem;
                }

                body.light-theme .exp-line {
                    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.02));
                }

                .exp-item-content {
                    flex: 1;
                }

                .exp-item-header {
                    display: flex;
                    align-items: flex-start;
                    gap: 1.25rem;
                    margin-bottom: 1.25rem;
                }

                .exp-icon-box {
                    width: 48px;
                    height: 48px;
                    background: rgba(255, 255, 255, 0.03);
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--text-muted);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    flex-shrink: 0;
                    transition: all 0.3s ease;
                }

                body.light-theme .exp-icon-box {
                    background: rgba(0, 0, 0, 0.03);
                    border-color: rgba(0, 0, 0, 0.06);
                }

                .exp-item:hover .exp-icon-box {
                    color: var(--accent-color);
                    border-color: rgba(99, 102, 241, 0.2);
                    background: rgba(99, 102, 241, 0.06);
                }

                .exp-header-main {
                    flex: 1;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }

                .exp-role-text {
                    display: flex;
                    flex-direction: column;
                    gap: 0.15rem;
                }

                .exp-role {
                    font-family: var(--font-heading);
                    font-size: 1.3rem;
                    font-weight: 700;
                    color: var(--header-text);
                    margin: 0;
                }

                .exp-company {
                    font-size: 1rem;
                    color: var(--text-muted);
                    margin: 0;
                }

                .exp-period {
                    font-size: 0.8rem;
                    color: var(--text-muted);
                    font-weight: 600;
                    background: rgba(255, 255, 255, 0.03);
                    padding: 0.35rem 0.9rem;
                    border-radius: 100px;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    white-space: nowrap;
                    letter-spacing: 0.02em;
                }

                .exp-period-active {
                    background: rgba(99, 102, 241, 0.08);
                    border-color: rgba(99, 102, 241, 0.2);
                    color: var(--accent-color);
                }

                body.light-theme .exp-period {
                    background: rgba(0, 0, 0, 0.03);
                    border-color: rgba(0, 0, 0, 0.06);
                }

                .exp-desc {
                    font-size: 1rem;
                    color: var(--text-muted);
                    line-height: 1.7;
                    margin: 0;
                }

                @media (max-width: 1024px) {
                    .exp-grid-layout {
                        grid-template-columns: 1fr !important;
                        gap: 2rem !important;
                        padding: 0 1.5rem !important;
                    }
                }

                @media (max-width: 768px) {
                    .exp-title { font-size: 3rem !important; }
                    .exp-item-header {
                        flex-direction: column !important;
                        gap: 0.75rem !important;
                    }
                    .exp-header-main {
                        flex-direction: column !important;
                        align-items: flex-start !important;
                        gap: 0.5rem !important;
                    }
                    .exp-timeline-track {
                        display: none;
                    }
                    .exp-item {
                        gap: 0;
                        padding-bottom: 2.5rem;
                        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
                    }
                    .exp-item:last-child {
                        border-bottom: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default Experience;
