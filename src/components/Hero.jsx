import React from 'react';

const Hero = () => {
    const styles = {
        section: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0a0a0a',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
            padding: '0 5%',
        },
        container: {
            maxWidth: '1400px', // Increased from 1200px
            margin: '0 auto',
            position: 'relative',
            zIndex: 2,
        },
        heading: {
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(3rem, 7.5vw, 6.5rem)', // Slightly reduced max to prevent wrap
            fontWeight: 700,
            lineHeight: 1.1,
            color: '#fff',
            marginBottom: '4rem',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap', // Force single line for the first row
        },
        intro: {
            fontFamily: 'var(--font-main)',
            fontSize: '2rem', // Doubled from 1rem
            fontWeight: 800, // Increased from 600
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: '#a3a3a3',
            marginBottom: '2rem',
            display: 'block',
        },
        gradientText: {
            background: 'linear-gradient(90deg, #ff7e33 0%, #e65100 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block',
        },
        bioContainer: {
            maxWidth: '800px',
            margin: '0 auto',
        },
        bioLine1: {
            fontSize: 'clamp(1.1rem, 1.8vw, 1.5rem)',
            color: '#a3a3a3',
            lineHeight: 1.6,
            marginBottom: '1rem',
        },
        bioLine2: {
            fontSize: 'clamp(1.1rem, 1.8vw, 1.5rem)',
            color: '#a3a3a3',
            lineHeight: 1.6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
        },
        amazonLogo: {
            height: '24px',
            verticalAlign: 'middle',
            marginTop: '8px',
        }
    };

    return (
        <section id="home" style={styles.section}>
            {/* Subtle Background Elements */}
            <div className="hero-bg-graphic graphic-1"></div>
            <div className="hero-bg-graphic graphic-2"></div>
            
            <div className="container" style={styles.container}>
                <div className="reveal">
                    <span style={styles.intro}>Hi, I'M NILESH</span>
                    <h1 style={styles.heading}>
                        <span style={styles.gradientText}>0 → 1</span> product designer<br />
                        and design leader
                    </h1>

                    <div style={styles.bioContainer}>
                        <p style={styles.bioLine1}>
                            With a demonstrated impact in B2B enterprise, fintech, and compliance for 5 years
                        </p>
                        <p style={styles.bioLine2}>
                            Now designing intuitive governance and analytics platforms at Solytics Partners
                        </p>
                    </div>

                    {/* Simple social links below */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '4rem' }}>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hero-social-link">LinkedIn</a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hero-social-link">Twitter</a>
                    </div>

                    {/* Resume Download CTA */}
                    <div style={{ marginTop: '3rem' }}>
                        <a href="/resume.pdf" download className="resume-btn">
                            Download Resume
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '10px' }}>
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <style>{`
                .hero-social-link {
                    color: #666;
                    font-size: 0.9rem;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 0.15em;
                }
                .hero-social-link:hover {
                    color: #ff7e33;
                    letter-spacing: 0.2em;
                }

                .resume-btn {
                    display: inline-flex;
                    align-items: center;
                    padding: 1.2rem 2.5rem;
                    background: #fff;
                    color: #000;
                    text-decoration: none;
                    border-radius: 100px;
                    font-weight: 700;
                    font-size: 1rem;
                    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                    border: 1px solid #fff;
                }

                .resume-btn:hover {
                    background: transparent;
                    color: #fff;
                    transform: translateY(-4px);
                    box-shadow: 0 10px 30px rgba(255, 255, 255, 0.1);
                }
                
                /* Background Graphics */
                .hero-bg-graphic {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    z-index: 1;
                    opacity: 0.15;
                    pointer-events: none;
                }
                .graphic-1 {
                    width: 400px;
                    height: 400px;
                    top: -100px;
                    right: -100px;
                    background: radial-gradient(circle, #ff7e33 0%, transparent 70%);
                }
                .graphic-2 {
                    width: 500px;
                    height: 500px;
                    bottom: -150px;
                    left: -150px;
                    background: radial-gradient(circle, #6366f1 0%, transparent 70%);
                }

                @media (max-width: 768px) {
                    h1 { font-size: 3.5rem !important; }
                }
            `}</style>
        </section>
    );
};

export default Hero;
