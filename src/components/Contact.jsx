import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container reveal">
                <div className="contact-card">
                    <div className="contact-glow"></div>
                    <h2 className="contact-headline">Let's build something great</h2>
                    <p className="contact-subtext">
                        I'm currently available for new projects.<br />
                        Open to freelance work and collaborations.
                    </p>
                    <a href="mailto:contact@nileshkumar.me" className="contact-cta">
                        <span>Say Hello</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>

                <style>{`
                    .contact-section {
                        background-color: var(--bg-color);
                    }

                    .contact-card {
                        text-align: center;
                        padding: 6rem 2rem;
                        background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
                        border: 1px solid rgba(255, 255, 255, 0.05);
                        border-top: 1px solid rgba(255, 255, 255, 0.08);
                        border-radius: var(--radius-xl);
                        margin: 0 auto;
                        max-width: 1200px;
                        width: 100%;
                        position: relative;
                        overflow: hidden;
                        transition: all 0.4s ease;
                    }

                    body.light-theme .contact-card {
                        background: rgba(0, 0, 0, 0.02);
                        border-color: var(--card-border);
                    }

                    .contact-card:hover {
                        border-color: rgba(99, 102, 241, 0.12);
                        border-top-color: rgba(99, 102, 241, 0.2);
                    }

                    .contact-glow {
                        position: absolute;
                        width: 400px;
                        height: 400px;
                        top: -200px;
                        left: 50%;
                        transform: translateX(-50%);
                        background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%);
                        pointer-events: none;
                    }

                    .contact-headline {
                        font-family: var(--font-heading);
                        font-size: clamp(2.5rem, 5vw, 4rem);
                        margin-bottom: 1rem;
                        line-height: 1.1;
                        color: var(--header-text);
                        font-weight: 800;
                        letter-spacing: -0.02em;
                        position: relative;
                    }

                    .contact-subtext {
                        font-size: 1.15rem;
                        color: var(--text-muted);
                        margin-bottom: 3rem;
                        max-width: 500px;
                        margin-left: auto;
                        margin-right: auto;
                        line-height: 1.6;
                        position: relative;
                    }

                    .contact-cta {
                        display: inline-flex;
                        align-items: center;
                        gap: 0.75rem;
                        background: linear-gradient(135deg, #6366f1, #4f46e5);
                        color: #ffffff;
                        padding: 1.15rem 3rem;
                        border-radius: 100px;
                        font-size: 1.05rem;
                        font-weight: 700;
                        text-decoration: none;
                        transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
                        box-shadow: 0 6px 24px rgba(99, 102, 241, 0.25);
                        position: relative;
                        letter-spacing: 0.01em;
                    }

                    .contact-cta:hover {
                        transform: translateY(-3px);
                        box-shadow: 0 12px 40px rgba(99, 102, 241, 0.4);
                        color: #ffffff;
                    }

                    .contact-cta svg {
                        transition: transform 0.3s ease;
                    }

                    .contact-cta:hover svg {
                        transform: translateX(4px);
                    }

                    body.light-theme .contact-cta {
                        background: linear-gradient(135deg, #3730a3, #4f46e5);
                        color: #fff;
                    }
                    body.light-theme .contact-cta:hover {
                        color: #fff;
                    }

                    @media (max-width: 768px) {
                        .contact-card {
                            padding: 4rem 1.5rem;
                            border-radius: var(--radius-lg);
                        }
                        .contact-cta {
                            padding: 1rem 2.5rem;
                        }
                    }
                `}</style>
            </div>
        </section>
    );
};

export default Contact;
