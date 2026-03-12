import React from 'react';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            quote: "Nilesh is a visionary designer who perfectly balances aesthetics with usability. His dark mode designs are simply stunning.",
            author: "Sarah Jenkins",
            role: "Product Manager @ TechFlow"
        },
        {
            id: 2,
            quote: "Working with Nilesh was a breeze. He understood our brand identity immediately and elevated it to a new level.",
            author: "David Chen",
            role: "Founder @ StartUp Inc"
        },
        {
            id: 3,
            quote: "The attention to detail in the UI interactions is what sets Nilesh apart. Highly recommended for premium web projects.",
            author: "Elena Rodriguez",
            role: "Creative Director"
        }
    ];
    const styles = {
        section: {
            display: 'flex',
            justifyContent: 'center',
            backgroundColor: '#1a1a1a',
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
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#fff',
            margin: 0,
            textTransform: 'none',
        },
        subtitle: {
            fontSize: '0.95rem',
            color: '#a3a3a3',
            margin: 0,
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '2rem',
        },
        card: {
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            padding: '2.5rem',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        },
        quote: {
            fontSize: '1.1rem',
            color: 'var(--text-main)',
            marginBottom: '2rem',
            lineHeight: 1.6,
            fontStyle: 'italic',
            opacity: 0.9,
        },
        author: {
            marginTop: 'auto',
            borderTop: '1px solid var(--glass-border)',
            paddingTop: '1.5rem',
        },
        name: {
            color: 'var(--header-text)',
            fontWeight: '600',
            display: 'block',
            marginBottom: '0.2rem',
        },
        role: {
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
        },
        icon: {
            position: 'absolute',
            top: '1.5rem',
            right: '2rem',
            fontSize: '5rem',
            color: '#ffffff',
            fontFamily: 'var(--font-main)',
            opacity: 0.05,
            lineHeight: 1,
        }
    };

    return (
        <section id="testimonials" className="section" style={styles.section}>
            <div className="reveal" style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.iconBox}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </div>
                    <div style={styles.headerText}>
                        <h2 style={styles.title}>What People Say</h2>
                        <p style={styles.subtitle}>Kind words from colleagues and collaborators</p>
                    </div>
                </div>
                <div style={styles.grid}>
                    {testimonials.map((item, index) => (
                        <div key={item.id} style={styles.card} className={`testimonial-card glass-panel stagger-delay-${(index % 3) + 1}`}>
                            <div style={styles.icon}>”</div>
                            <p style={styles.quote}>"{item.quote}"</p>
                            <div style={styles.author}>
                                <span style={styles.name}>{item.author}</span>
                                <span style={styles.role}>{item.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                .testimonial-card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(255, 255, 255, 0.15);
                    border-top-color: rgba(255, 255, 255, 0.3);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
