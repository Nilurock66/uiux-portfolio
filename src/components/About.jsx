import React from 'react';

const About = () => {
    const skills = [
        {
            title: 'Product Design',
            desc: 'End-to-end product thinking from concept to shipping.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                </svg>
            )
        },
        {
            title: 'UX Research',
            desc: 'User interviews, usability testing, and data analysis.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            )
        },
        {
            title: 'Design Systems',
            desc: 'Scalable component libraries and style guides.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
            )
        },
        {
            title: 'Prototyping',
            desc: 'High-fidelity interactive mockups using Framer/ProtoPie.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
            )
        },
        {
            title: 'Design Thinking',
            desc: 'Solving complex problems through empathy and iterative prototyping.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
            )
        },
        {
            title: 'Cross-functional Collaboration',
            desc: 'Bridging the gap between design, engineering, and product teams.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            )
        }
    ];

    const tools = ['Figma', 'Notion', 'Adobe CC', 'Webflow', 'Linear', 'Framer'];

    return (
        <section id="about" className="section about-section">
            <div className="reveal about-grid">
                <div className="about-left">
                    <h2 className="about-title">About<br />Me</h2>
                </div>

                <div className="about-content">
                    <p className="about-bio">
                        I'm a <span className="about-highlight">Senior UI/UX Designer</span> specializing in complex enterprise platforms, with experience designing governance, compliance, and analytics products such as Model Risk Management and AML systems. I focus on simplifying complex workflows into intuitive, scalable interfaces that improve efficiency and decision-making.
                    </p>

                    <h3 className="about-sub-title">My specialisation</h3>
                    <div className="about-skills-grid">
                        {skills.map((skill, index) => (
                            <div key={index} className="about-skill-card">
                                <div className="about-skill-icon">{skill.icon}</div>
                                <h3 className="about-skill-title">{skill.title}</h3>
                                <p className="about-skill-desc">{skill.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="about-tools-section">
                        <h3 className="about-sub-title">Tools I Use</h3>
                        <div className="about-tools-row">
                            {tools.map((tool, index) => (
                                <div key={index} className="about-tool-tag">
                                    {tool}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .about-section {
                    background-color: var(--bg-color);
                }

                .about-grid {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 0 2rem;
                    display: grid;
                    grid-template-columns: minmax(280px, 1fr) 2fr;
                    gap: 4rem;
                    align-items: start;
                }

                .about-left {
                    position: sticky;
                    top: 120px;
                    height: fit-content;
                }

                .about-title {
                    font-family: var(--font-heading);
                    font-size: 4.5rem;
                    color: var(--header-text);
                    line-height: 1.05;
                    font-weight: 800;
                    margin: 0;
                    letter-spacing: -0.03em;
                }

                .about-bio {
                    font-size: 1.5rem;
                    color: var(--text-muted);
                    line-height: 1.65;
                    margin-bottom: 4rem;
                    max-width: 95%;
                }

                .about-highlight {
                    color: var(--accent-color);
                    font-weight: 600;
                }

                .about-sub-title {
                    font-family: var(--font-main);
                    font-size: 0.8rem;
                    color: var(--text-muted);
                    text-transform: uppercase;
                    letter-spacing: 0.12em;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                }

                .about-skills-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 4rem;
                }

                .about-skill-card {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 2rem;
                    border-radius: var(--radius-lg);
                    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                    cursor: default;
                }

                body.light-theme .about-skill-card {
                    background: rgba(0, 0, 0, 0.02);
                    border-color: var(--card-border);
                }

                .about-skill-card:hover {
                    transform: translateY(-4px);
                    border-color: rgba(99, 102, 241, 0.2);
                    border-top-color: rgba(99, 102, 241, 0.3);
                    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(99, 102, 241, 0.06);
                }

                .about-skill-icon {
                    color: var(--accent-color);
                    margin-bottom: 1rem;
                    opacity: 0.8;
                }

                .about-skill-card:hover .about-skill-icon {
                    opacity: 1;
                }

                .about-skill-title {
                    font-family: var(--font-heading);
                    font-size: 1.15rem;
                    font-weight: 700;
                    color: var(--header-text);
                    margin-bottom: 0.5rem;
                }

                .about-skill-desc {
                    font-size: 0.9rem;
                    color: var(--text-muted);
                    line-height: 1.6;
                    margin: 0;
                }

                .about-tools-section {
                    padding-top: 2rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.06);
                }

                body.light-theme .about-tools-section {
                    border-top-color: var(--card-border);
                }

                .about-tools-row {
                    display: flex;
                    gap: 0.75rem;
                    flex-wrap: wrap;
                }

                .about-tool-tag {
                    padding: 0.55rem 1.2rem;
                    border-radius: 100px;
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    color: var(--text-muted);
                    font-size: 0.85rem;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    cursor: default;
                }

                body.light-theme .about-tool-tag {
                    border-color: var(--card-border);
                }

                .about-tool-tag:hover {
                    border-color: rgba(99, 102, 241, 0.3);
                    color: var(--accent-color);
                    background: rgba(99, 102, 241, 0.06);
                }

                @media (max-width: 1024px) {
                    .about-grid {
                        grid-template-columns: 1fr !important;
                        display: flex !important;
                        flex-direction: column-reverse !important;
                        gap: 2rem !important;
                        padding: 0 1.5rem !important;
                    }
                }

                @media (max-width: 768px) {
                    .about-title { font-size: 3rem !important; }
                    .about-skill-card { padding: 1.5rem !important; }
                    .about-bio { font-size: 1.1rem !important; margin-bottom: 2rem !important; }
                }
            `}</style>
        </section>
    );
};

export default About;
