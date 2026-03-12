import React from 'react';

const Experience = () => {
    const experiences = [
        {
            role: 'Senior UI/UX Designer',
            company: 'Solytics Partners',
            period: 'AUG 2024 - PRESENT',
            description: "In my role as a Senior UI/UX Designer at Solytics Partners, I'm responsible for end-to-end feature delivery following a comprehensive design process that includes product thinking, incorporating business perspectives, UI design, QA testing, and reviewing other designers' work to provide feedback. I also manage and maintain the design system.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
            )
        },
        {
            role: 'Freelance Product designer',
            company: 'Cumberlandlabs, Expand.network',
            period: 'JAN 2024 - AUG 2024',
            description: "In my role as a Product Designer at Cumberland Labs, I worked with incubated Web3 companies such as Expand.Network and Integraate Innovations. My responsibilities included end-to-end product design for features like Swap, Bridge, Add/Remove Liquidity, and Wallet, along with managing the design system.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
            )
        },
        {
            role: 'UI/UX Designer',
            company: 'Mudrex',
            period: 'OCT 2021 - DEC 2023',
            description: "At Mudrex, I started my journey as a Graphic Designer and later transitioned into a UI/UX Design role. During my first year, I focused on creating marketing posters and banners, as well as animated ads for social media one of which was featured on Hotstar. I also designed illustrations and visual assets for web and mobile applications.\nAs a UI/UX Designer, my role involved designing product marketing pages for various offerings such as Coin Sets, Vault, and Trading Coins.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            )
        }
    ];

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
        timeline: {
            display: 'flex',
            flexDirection: 'column',
        },
        item: {
            padding: '3rem 0',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        },
        itemHeader: {
            display: 'flex',
            alignItems: 'flex-start',
            gap: '1.5rem',
            marginBottom: '1.5rem',
        },
        iconBox: {
            width: '56px',
            height: '56px',
            background: '#151515',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#a3a3a3',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            flexShrink: 0,
        },
        headerMain: {
            flex: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
        },
        roleText: {
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem',
        },
        role: {
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#fff',
            margin: 0,
        },
        company: {
            fontSize: '1.1rem',
            color: '#a3a3a3',
            margin: 0,
        },
        period: {
            fontSize: '0.9rem',
            color: '#666',
            fontWeight: 500,
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '0.4rem 1rem',
            borderRadius: '100px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
        },
        desc: {
            fontSize: '1.1rem', // Increased from 0.95rem
            color: '#999',
            lineHeight: 1.7,
            margin: 0,
            maxWidth: '100%',
            whiteSpace: 'pre-line',
        }
    };

    return (
        <section id="experience" className="section" style={styles.section}>
            <div className="reveal" style={styles.container}>
                <div style={styles.leftCol}>
                    <h2 style={styles.title}>Work<br />Experience</h2>
                </div>
                
                <div style={styles.timeline}>
                    {experiences.map((exp, index) => (
                        <div key={index} style={styles.item} className="experience-item">
                            <div style={styles.itemHeader}>
                                <div style={styles.iconBox}>
                                    {exp.icon}
                                </div>
                                <div style={styles.headerMain}>
                                    <div style={styles.roleText}>
                                        <h3 style={styles.role}>{exp.role}</h3>
                                        <p style={styles.company}>{exp.company}</p>
                                    </div>
                                    <span style={styles.period}>{exp.period}</span>
                                </div>
                            </div>
                            <p style={styles.desc}>
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            
            <style>{`
                @media (max-width: 1024px) {
                    #experience div {
                        grid-template-columns: 1fr !important;
                        gap: 2rem !important;
                    }
                    #experience .reveal {
                        padding: 0 1.5rem !important;
                    }
                    #experience p {
                        max-width: 100% !important;
                    }
                }
                .experience-item:last-child {
                    border-bottom: none !important;
                }
            `}</style>
        </section>
    );
};

export default Experience;

