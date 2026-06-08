import React from 'react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer-section">
            <div className="container footer-inner">
                <div className="footer-social-links">
                    <a href="https://www.linkedin.com/in/nilesh-kumar06/" target="_blank" rel="noopener noreferrer" className="footer-link">LINKEDIN</a>
                    <a href="https://www.instagram.com/november._.charlie" target="_blank" rel="noopener noreferrer" className="footer-link">INSTAGRAM</a>
                    <a href="https://wa.me/9209022511" target="_blank" rel="noopener noreferrer" className="footer-link">WHATSAPP</a>
                </div>

                <p className="footer-copy">&copy; {new Date().getFullYear()} NILESH KUMAR — PRODUCT DESIGNER</p>

                <button className="footer-top-btn" onClick={scrollToTop} aria-label="Back to top">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="19" x2="12" y2="5"></line>
                        <polyline points="5 12 12 5 19 12"></polyline>
                    </svg>
                </button>
            </div>

            <style>{`
                .footer-section {
                    padding: 3.5rem 0;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                    background-color: var(--bg-color);
                    color: var(--text-muted);
                }

                body.light-theme .footer-section {
                    border-top-color: var(--card-border);
                }

                .footer-inner {
                    text-align: center;
                    position: relative;
                }

                .footer-social-links {
                    display: flex;
                    justify-content: center;
                    gap: 2.5rem;
                    margin-bottom: 1.5rem;
                }

                .footer-link {
                    color: rgba(255, 255, 255, 0.35);
                    transition: all 0.3s ease;
                    text-decoration: none;
                    font-size: 0.8rem;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    cursor: pointer;
                }

                body.light-theme .footer-link {
                    color: rgba(0, 0, 0, 0.35);
                }

                .footer-link:hover {
                    color: var(--accent-color);
                }

                .footer-copy {
                    font-size: 0.75rem;
                    opacity: 0.4;
                    letter-spacing: 0.05em;
                }

                .footer-top-btn {
                    position: absolute;
                    right: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    background: rgba(255, 255, 255, 0.03);
                    color: var(--text-muted);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    padding: 0;
                    box-shadow: none;
                }

                body.light-theme .footer-top-btn {
                    border-color: rgba(0, 0, 0, 0.08);
                    background: rgba(0, 0, 0, 0.03);
                }

                .footer-top-btn:hover {
                    border-color: rgba(99, 102, 241, 0.3);
                    color: var(--accent-color);
                    background: rgba(99, 102, 241, 0.06);
                    transform: translateY(-55%);
                    box-shadow: none;
                }

                @media (max-width: 768px) {
                    .footer-social-links {
                        gap: 1.5rem;
                    }
                    .footer-top-btn {
                        position: static;
                        transform: none;
                        margin: 1.5rem auto 0;
                    }
                    .footer-top-btn:hover {
                        transform: translateY(-3px);
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
