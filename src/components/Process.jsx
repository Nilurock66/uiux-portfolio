import React from 'react';

const Process = () => {
    const steps = [
        {
            number: '1',
            title: 'Product Research Deck',
            desc: 'Before diving into design, I dig into the "why" understanding business goals, audience needs, and competitor insights. It sets the foundation for meaningful design decisions.'
        },
        {
            number: '2',
            title: 'Research',
            desc: 'I gather insights using user interviews, AI tools, and analytics platforms like Amplitude turning data into patterns and opportunities. Mood boards help visualize early direction.'
        },
        {
            number: '3',
            title: 'Time Estimation',
            desc: 'I map out scope, userflows, and effort to create a realistic timeline. Each phase is structured in a Gantt chart to align the entire team on deliverables and expectations.'
        },
        {
            number: '4',
            title: 'Userflow',
            desc: 'I chart the complete user journey including edge cases and alternate paths. AI tools and team reviews help uncover blind spots and ensure a frictionless experience.'
        },
        {
            number: '5',
            title: 'UX Wireframes',
            desc: 'Ideas take shape through grayscale wireframes that validate hierarchy, flow, and usability. This phase keeps the focus on experience before aesthetics.'
        },
        {
            number: '6',
            title: 'UI & Prototype',
            desc: 'I bring designs to life with high-fidelity visuals and prototypes. Using design systems ensures consistency, efficiency, and smooth developer collaboration.'
        },
        {
            number: '7',
            title: 'Design QA Testing',
            desc: 'I closely test builds against designs checking spacing, visuals, and interactions. The goal: deliver a polished, pixel-perfect experience across all devices.'
        },
        {
            number: '8',
            title: 'Audit/Performance track',
            desc: 'Post-launch, I analyze product performance using analytics and feedback loops. Continuous improvement keeps design aligned with user behavior.'
        }
    ];

    const styles = {
        section: {
            display: 'flex',
            justifyContent: 'center',
            backgroundColor: '#0a0a0a',
        },
        container: {
            maxWidth: '1400px',
            width: '100%',
            background: 'rgba(26, 26, 26, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '40px',
            padding: '4rem 3rem',
            margin: '0 auto',
        },
        header: {
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            marginBottom: '4rem',
        },
        iconBox: {
            width: '56px',
            height: '56px',
            background: '#1f1f1f',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#a3a3a3',
            boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.5)',
        },
        headerText: {
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
        },
        title: {
            fontSize: '2.25rem', // Increased from 1.5rem
            fontWeight: 700,
            color: '#fff',
            margin: 0,
        },
        subtitle: {
            fontSize: '0.95rem',
            color: '#a3a3a3',
            margin: 0,
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)', // Default mobile
            gap: '1.5rem',
        },
        card: {
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            padding: '2.5rem',
            borderRadius: '24px',
            position: 'relative',
            display: 'flex',
            gap: '2rem',
            alignItems: 'flex-start',
            transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        },
        stepNumber: {
            fontSize: '4.5rem',
            fontWeight: 800,
            color: 'rgba(255, 255, 255, 0.15)',
            lineHeight: 0.8,
            flexShrink: 0,
            fontFamily: 'var(--font-main)',
            marginTop: '0.2rem',
        },
        cardContent: {
            position: 'relative',
            zIndex: 1,
        },
        cardTitle: {
            fontSize: '1.25rem',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '1rem',
        },
        cardDesc: {
            fontSize: '0.95rem',
            lineHeight: '1.6',
            color: '#a3a3a3',
        }
    };

    return (
        <section id="process" className="section" style={styles.section}>
            <div className="reveal" style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.iconBox}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                        </svg>
                    </div>
                    <div style={styles.headerText}>
                        <h2 style={styles.title}>So, what does my process look like?</h2>
                        <p style={styles.subtitle}>A systematic approach to solving complex design problems</p>
                    </div>
                </div>

                <div style={styles.grid} className="grid-container">
                    {steps.map((step, index) => (
                        <div key={index} style={styles.card} className="process-card stagger-delay-1">
                            <span style={styles.stepNumber} className="number-label">{step.number}</span>
                            <div style={styles.cardContent}>
                                <h3 style={styles.cardTitle}>{step.title}</h3>
                                <p style={styles.cardDesc}>{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @media (min-width: 992px) {
                    #process .grid-container {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 768px) {
                    #process > div {
                        padding: 2.5rem 1.5rem !important;
                        border-radius: 20px !important;
                    }
                    #process h2 { font-size: 1.75rem !important; }
                    .process-card {
                        flex-direction: column !important;
                        gap: 1rem !important;
                        padding: 1.5rem !important;
                    }
                    .number-label {
                        font-size: 3rem !important;
                        margin-bottom: -1rem !important;
                    }
                }
                .process-card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(255, 255, 255, 0.15);
                    border-top-color: rgba(255, 255, 255, 0.3);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
                }
                .process-card:hover .number-label {
                    color: rgba(255, 255, 255, 0.3);
                    transform: scale(1.05);
                }
                .number-label {
                    transition: all 0.4s ease;
                }
            `}</style>
        </section>
    );
};

export default Process;
