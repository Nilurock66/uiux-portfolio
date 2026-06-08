import React from 'react';

const Process = () => {
    const steps = [
        { number: '01', title: 'Product Research Deck', desc: 'Before diving into design, I dig into the "why" — understanding business goals, audience needs, and competitor insights. It sets the foundation for meaningful design decisions.' },
        { number: '02', title: 'Research', desc: 'I gather insights using user interviews, AI tools, and analytics platforms like Amplitude — turning data into patterns and opportunities. Mood boards help visualize early direction.' },
        { number: '03', title: 'Time Estimation', desc: 'I map out scope, userflows, and effort to create a realistic timeline. Each phase is structured in a Gantt chart to align the entire team on deliverables and expectations.' },
        { number: '04', title: 'Userflow', desc: 'I chart the complete user journey including edge cases and alternate paths. AI tools and team reviews help uncover blind spots and ensure a frictionless experience.' },
        { number: '05', title: 'UX Wireframes', desc: 'Ideas take shape through grayscale wireframes that validate hierarchy, flow, and usability. This phase keeps the focus on experience before aesthetics.' },
        { number: '06', title: 'UI & Prototype', desc: 'I bring designs to life with high-fidelity visuals and prototypes. Using design systems ensures consistency, efficiency, and smooth developer collaboration.' },
        { number: '07', title: 'Design QA Testing', desc: 'I closely test builds against designs — checking spacing, visuals, and interactions. The goal: deliver a polished, pixel-perfect experience across all devices.' },
        { number: '08', title: 'Audit/Performance track', desc: 'Post-launch, I analyze product performance using analytics and feedback loops. Continuous improvement keeps design aligned with user behavior.' }
    ];

    return (
        <section id="process" className="section process-section">
            <div className="reveal process-container">
                <div className="process-header">
                    <div className="process-icon-box">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                        </svg>
                    </div>
                    <div className="process-header-text">
                        <h2>So, what does my process look like?</h2>
                        <p>A systematic approach to solving complex design problems</p>
                    </div>
                </div>

                <div className="process-grid">
                    {steps.map((step, index) => (
                        <div key={index} className="process-card">
                            <span className="process-number">{step.number}</span>
                            <div className="process-card-content">
                                <h3 className="process-card-title">{step.title}</h3>
                                <p className="process-card-desc">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .process-section {
                    display: flex;
                    justify-content: center;
                    background-color: var(--bg-color);
                }

                .process-container {
                    max-width: 1400px;
                    width: 100%;
                    background: rgba(26, 26, 26, 0.35);
                    border: 1px solid rgba(255, 255, 255, 0.04);
                    border-top: 1px solid rgba(255, 255, 255, 0.07);
                    border-radius: var(--radius-xl);
                    padding: 4rem 3rem;
                }

                body.light-theme .process-container {
                    background: rgba(0, 0, 0, 0.02);
                    border-color: rgba(0, 0, 0, 0.06);
                    border-top-color: rgba(0, 0, 0, 0.08);
                }

                .process-header {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    margin-bottom: 3.5rem;
                }

                .process-icon-box {
                    width: 52px;
                    height: 52px;
                    background: rgba(99, 102, 241, 0.08);
                    border: 1px solid rgba(99, 102, 241, 0.15);
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--accent-color);
                    flex-shrink: 0;
                }

                .process-header-text h2 {
                    font-family: var(--font-heading);
                    font-size: 2rem;
                    font-weight: 800;
                    color: var(--header-text);
                    margin: 0 0 0.3rem 0;
                }

                .process-header-text p {
                    font-size: 0.95rem;
                    color: var(--text-muted);
                    margin: 0;
                }

                .process-grid {
                    display: grid;
                    grid-template-columns: repeat(1, 1fr);
                    gap: 1.25rem;
                }

                @media (min-width: 992px) {
                    .process-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                .process-card {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 2.25rem;
                    border-radius: var(--radius-lg);
                    position: relative;
                    display: flex;
                    gap: 1.75rem;
                    align-items: flex-start;
                    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                    cursor: default;
                }

                body.light-theme .process-card {
                    background: rgba(0, 0, 0, 0.02);
                    border-color: var(--card-border);
                }

                .process-card:hover {
                    transform: translateY(-4px);
                    border-color: rgba(99, 102, 241, 0.15);
                    border-top-color: rgba(99, 102, 241, 0.25);
                    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
                }

                .process-number {
                    font-family: var(--font-heading);
                    font-size: 3.5rem;
                    font-weight: 900;
                    color: rgba(255, 255, 255, 0.06);
                    line-height: 0.85;
                    flex-shrink: 0;
                    transition: all 0.4s ease;
                    min-width: 60px;
                }

                body.light-theme .process-number {
                    color: rgba(0, 0, 0, 0.05);
                }

                .process-card:hover .process-number {
                    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    opacity: 0.6;
                }

                .process-card-content {
                    position: relative;
                    z-index: 1;
                }

                .process-card-title {
                    font-family: var(--font-heading);
                    font-size: 1.15rem;
                    font-weight: 700;
                    color: var(--header-text);
                    margin-bottom: 0.75rem;
                }

                .process-card-desc {
                    font-size: 0.9rem;
                    line-height: 1.65;
                    color: var(--text-muted);
                    margin: 0;
                }

                @media (max-width: 768px) {
                    .process-container {
                        padding: 2.5rem 1.5rem;
                        border-radius: 20px;
                    }
                    .process-header-text h2 { font-size: 1.5rem; }
                    .process-card {
                        flex-direction: column;
                        gap: 0.75rem;
                        padding: 1.5rem;
                    }
                    .process-number {
                        font-size: 2.5rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default Process;
