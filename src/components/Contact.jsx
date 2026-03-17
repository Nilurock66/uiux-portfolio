import React from 'react';

const Contact = () => {
    const styles = {
        wrapper: {
            textAlign: 'center',
            padding: '6rem 2rem',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '40px',
            margin: '0 auto',
            maxWidth: '1200px',
            width: '100%',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.3)',
        },
        headline: {
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            marginBottom: '1rem',
            lineHeight: 1.1,
            color: 'var(--header-text)',
        },
        subtext: {
            fontSize: '1.2rem',
            color: 'var(--text-muted)',
            marginBottom: '3rem',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
        },
        emailBtn: {
            display: 'inline-block',
            backgroundColor: '#ffffff',
            color: '#000',
            padding: '1.2rem 3.5rem',
            borderRadius: '100px',
            fontSize: '1.1rem',
            fontWeight: 700,
            textDecoration: 'none',
            transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
            boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)',
        }
    };

    return (
        <section id="contact" className="section" style={{ backgroundColor: '#0a0a0a' }}>
            <div className="container reveal">
                <div style={styles.wrapper} className="contact-card">
                    <h2 style={styles.headline}>Let’s build something great</h2>
                    <p style={styles.subtext}>
                        I'm currently available for new projects. <br />
                        Open to freelance work and collaborations.
                    </p>
                    <a href="mailto:contact@nileshkumar.me" style={styles.emailBtn} className="email-btn">
                        Say Hello
                    </a>
                </div>
                <style>{`
                .email-btn:hover {
                    box-shadow: 0 20px 40px rgba(255, 255, 255, 0.1) !important;
                    transform: translateY(-5px);
                }
                .contact-card:hover {
                    border-color: rgba(255, 255, 255, 0.1);
                    border-top-color: rgba(255, 255, 255, 0.2);
                }
                @media (max-width: 768px) {
                    .contact-card {
                        padding: 4rem 1.5rem !important;
                        border-radius: 24px !important;
                    }
                    .email-btn {
                        padding: 1rem 2.5rem !important;
                    }
                }
            `}</style>
            </div>
        </section>
    );
};

export default Contact;
