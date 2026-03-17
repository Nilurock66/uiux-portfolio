import React from 'react';

const About = () => {
    const skills = [
        { title: 'Product Design', desc: 'End-to-end product thinking from concept to shipping.' },
        { title: 'UX Research', desc: 'User interviews, usability testing, and data analysis.' },
        { title: 'Design Systems', desc: 'Scalable component libraries and style guides.' },
        { title: 'Prototyping', desc: 'High-fidelity interactive mockups using Framer/ProtoPie.' },
        { title: 'Design Thinking', desc: 'Solving complex problems through empathy and iterative prototyping.' },
        { title: 'Cross-functional Collaboration', desc: 'Bridging the gap between design, engineering, and product teams.' }
    ];

    const tools = ['Figma', 'Notion', 'Adobe CC', 'Webflow', 'Linear', 'Framer'];

    const styles = {
        section: {
            backgroundColor: '#0a0a0a',
        },
        container: {
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 2rem',
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 1fr) 2fr',
            gap: '4rem',
            alignItems: 'start',
        },
        leftCol: {
            position: 'sticky',
            top: '120px',
            height: 'fit-content',
        },
        title: {
            fontSize: '4.5rem',
            fontFamily: 'var(--font-serif)',
            color: '#fff',
            lineHeight: 1.1,
            fontWeight: 700,
            margin: 0,
        },
        content: {
            display: 'flex',
            flexDirection: 'column',
        },
        bio: {
            fontSize: '1.6rem', // Increased from 1.4rem
            color: '#a3a3a3',
            lineHeight: 1.6,
            marginBottom: '4rem',
            maxWidth: '95%', // Slightly wider
        },
        highlight: {
            color: '#fff',
            fontWeight: 600,
        },
        skillsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', // Wider columns
            gap: '2rem', // Increased gap
            marginBottom: '4rem',
        },
        skillCard: {
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            padding: '2.5rem', // Increased padding
            borderRadius: '24px',
            transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        },
        skillIcon: {
            fontSize: '2.2rem', // Larger icons
            marginBottom: '1.2rem',
            display: 'block',
        },
        skillTitle: {
            fontSize: '1.4rem', // Increased from 1.2rem
            fontWeight: 700,
            color: '#fff',
            marginBottom: '0.75rem',
        },
        skillDesc: {
            fontSize: '1rem', // Increased from 0.95rem
            color: '#888',
            lineHeight: 1.6,
        },
        toolsSection: {
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        },
        subTitle: {
            fontSize: '0.85rem',
            color: '#717171',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontWeight: 700,
            marginBottom: '1.5rem',
        },
        toolsRow: {
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
        },
        toolTag: {
            padding: '0.6rem 1.2rem',
            borderRadius: '100px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#a3a3a3',
            fontSize: '0.9rem',
            transition: 'all 0.3s',
        }
    };

    return (
        <section id="about" className="section" style={styles.section}>
            <div className="reveal" style={styles.container}>
                <div style={styles.leftCol}>
                    <h2 style={styles.title}>About<br />Me</h2>
                </div>

                <div style={styles.content}>
                    <p style={styles.bio}>
                        I'm a <span style={styles.highlight}>Senior UI/UX Designer</span> specializing in complex enterprise platforms, with experience designing governance, compliance, and analytics products such as Model Risk Management and AML systems. I focus on simplifying complex workflows into intuitive, scalable interfaces that improve efficiency and decision-making.
                    </p>

                    <h3 style={styles.subTitle}>My specialisation</h3>
                    <div style={styles.skillsGrid}>
                        {skills.map((skill, index) => (
                            <div key={index} style={styles.skillCard} className="skill-card">
                                <h3 style={styles.skillTitle}>{skill.title}</h3>
                                <p style={styles.skillDesc}>{skill.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div style={styles.toolsSection}>
                        <h3 style={styles.subTitle}>Tools I Use</h3>
                        <div style={styles.toolsRow}>
                            {tools.map((tool, index) => (
                                <div key={index} style={styles.toolTag} className="tool-tag">
                                    {tool}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    #about div[style*="gridTemplateColumns"] {
                        grid-template-columns: 1fr !important;
                        display: flex !important;
                        flex-direction: column-reverse !important;
                        gap: 2rem !important;
                    }
                    #about .reveal {
                        padding: 0 1.5rem !important;
                    }
                }
                @media (max-width: 768px) {
                    #about h2 { font-size: 3rem !important; }
                    .skill-card { padding: 1.5rem !important; }
                    #about p { font-size: 1.1rem !important; margin-bottom: 2rem !important; }
                    .skill-card p { font-size: 0.9rem !important; margin-bottom: 0 !important; }
                }
                .skill-card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(255, 255, 255, 0.15);
                    border-top-color: rgba(255, 255, 255, 0.3);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
                }
                .tool-tag:hover {
                    border-color: rgba(255, 255, 255, 0.2);
                    color: #fff;
                    background: rgba(255, 255, 255, 0.05);
                }
            `}</style>
        </section>
    );
};

export default About;

