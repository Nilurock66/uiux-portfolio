import React, { useEffect, useRef } from 'react';

const Hero = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const children = section.querySelectorAll('.hero-animate');
        children.forEach((child, i) => {
            setTimeout(() => {
                child.style.opacity = '1';
                child.style.transform = 'translateY(0)';
            }, 300 + i * 150);
        });
    }, []);

    return (
        <section id="home" ref={sectionRef} className="hero-section">
            {/* Animated Background Orbs */}
            <div className="hero-orb orb-1"></div>
            <div className="hero-orb orb-2"></div>
            <div className="hero-orb orb-3"></div>

            <div className="hero-container">
                <span className="hero-animate hero-intro">HI, I'M NILESH</span>

                <h1 className="hero-animate hero-heading">
                    <span className="aurora-gradient-text">0 → 1</span> Senior UI UX designer
                </h1>

                <div className="hero-bio-container hero-animate">
                    <p className="hero-bio">
                        With a demonstrated impact in B2B enterprise, fintech, and compliance for 5 years
                    </p>
                    <p className="hero-bio">
                        Now designing intuitive governance and analytics platforms at Solytics Partners
                    </p>
                </div>

                <div className="hero-social-links hero-animate">
                    <a href="https://www.linkedin.com/in/nilesh-kumar06/" target="_blank" rel="noopener noreferrer" className="hero-social-link">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                            <rect x="2" y="9" width="4" height="12"></rect>
                            <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                        LinkedIn
                    </a>
                    <a href="https://www.instagram.com/november._.charlie" target="_blank" rel="noopener noreferrer" className="hero-social-link">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                        Instagram
                    </a>
                    <a href="https://wa.me/9209022511?text=Hi Nilesh, I just checked you portfolio!" target="_blank" rel="noopener noreferrer" className="hero-social-link">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 11.5a8.38 8.38 0 0 1-0.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-0.9L3 21l1.9-5.7a8.38 8.38 0 0 1-0.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-0.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                        WhatsApp
                    </a>
                </div>

                <div className="hero-animate" style={{ marginTop: '3rem' }}>
                    <a href="/resume.pdf" download className="hero-resume-btn">
                        Download Resume
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                    </a>
                </div>
            </div>

            <style>{`
                .hero-section {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background-color: var(--bg-color);
                    position: relative;
                    overflow: hidden;
                    text-align: center;
                    padding: 0 5%;
                }

                .hero-container {
                    max-width: 1400px;
                    margin: 0 auto;
                    position: relative;
                    z-index: 2;
                }

                .hero-animate {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }

                /* Animated Orbs */
                .hero-orb {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(100px);
                    z-index: 1;
                    pointer-events: none;
                }

                .orb-1 {
                    width: 500px;
                    height: 500px;
                    top: -120px;
                    right: -80px;
                    background: radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%);
                    animation: float 8s ease-in-out infinite;
                }

                .orb-2 {
                    width: 600px;
                    height: 600px;
                    bottom: -200px;
                    left: -150px;
                    background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%);
                    animation: float 10s ease-in-out infinite reverse;
                }

                .orb-3 {
                    width: 300px;
                    height: 300px;
                    top: 40%;
                    left: 60%;
                    background: radial-gradient(circle, rgba(255, 255, 255, 0.04) 0%, transparent 70%);
                    animation: float 12s ease-in-out infinite 2s;
                }

                .hero-intro {
                    font-family: var(--font-main);
                    font-size: 1.6rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.25em;
                    color: var(--text-muted);
                    margin-bottom: 2rem;
                    display: block;
                }

                .hero-heading {
                    font-family: var(--font-heading);
                    font-size: clamp(3rem, 7.5vw, 6.5rem);
                    font-weight: 800;
                    line-height: 1.05;
                    color: var(--header-text);
                    margin-bottom: 3.5rem;
                    letter-spacing: -0.03em;
                }

                .hero-bio-container {
                    max-width: 750px;
                    margin: 0 auto;
                }

                .hero-bio {
                    font-size: clamp(1.05rem, 1.6vw, 1.35rem);
                    color: var(--text-muted);
                    line-height: 1.7;
                    margin-bottom: 0.75rem;
                }

                .hero-social-links {
                    display: flex;
                    justify-content: center;
                    gap: 2.5rem;
                    margin-top: 3.5rem;
                    align-items: center;
                }

                .hero-social-link {
                    color: rgba(255, 255, 255, 0.4);
                    font-size: 0.85rem;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 0.15em;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    cursor: pointer;
                }

                .hero-social-link:hover {
                    color: var(--accent-color);
                }

                .hero-social-link svg {
                    transition: all 0.3s ease;
                }

                .hero-social-link:hover svg {
                    stroke: var(--accent-color);
                    transform: translateY(-2px);
                }

                .hero-resume-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 1.1rem 2.5rem;
                    background: linear-gradient(135deg, #6366f1, #4f46e5);
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 100px;
                    font-weight: 700;
                    font-size: 0.95rem;
                    letter-spacing: 0.02em;
                    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                    box-shadow: 0 4px 20px rgba(99, 102, 241, 0.25);
                }

                .hero-resume-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 8px 32px rgba(99, 102, 241, 0.4);
                    color: #ffffff;
                }

                body.light-theme .hero-social-link {
                    color: rgba(0, 0, 0, 0.4);
                }
                body.light-theme .hero-social-link:hover {
                    color: var(--accent-color);
                }
                body.light-theme .hero-resume-btn {
                    color: #fff;
                    background: linear-gradient(135deg, #3730a3, #4f46e5);
                }

                @media (max-width: 768px) {
                    .hero-heading { font-size: clamp(2.5rem, 10vw, 3.5rem) !important; }
                    .hero-social-links {
                        flex-direction: column;
                        gap: 1rem;
                        margin-top: 2rem;
                    }
                    .hero-resume-btn {
                        padding: 1rem 2rem;
                    }
                    .hero-intro {
                        font-size: 1.2rem;
                    }
                }

                @media (max-width: 480px) {
                    .hero-heading { font-size: 2.2rem !important; }
                    .hero-bio { font-size: 0.95rem !important; }
                }
            `}</style>
        </section>
    );
};

export default Hero;
