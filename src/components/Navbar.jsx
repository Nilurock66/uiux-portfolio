import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ isDarkMode, toggleTheme }) => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    }, [isOpen]);

    const navLinks = [
        { name: 'Home', href: '/#home' },
        { name: 'Work', href: '/#work' },
        { name: 'About', href: '/#about' },
        { name: 'Experience', href: '/#experience' },
        { name: 'Contact', href: '/#contact' },
    ];

    return (
        <nav className={`navbar-glass ${scrolled ? 'navbar-scrolled' : ''}`}>
            <Link to="/" style={{ textDecoration: 'none' }}>
                <div className="nav-logo">
                    <span className="nav-logo-first">NILESH</span>
                    <span className="nav-logo-last">KUMAR</span>
                </div>
            </Link>

            <div className="nav-right">
                <div className="nav-links-row">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.href} className="nav-link-item">
                            {link.name}
                        </Link>
                    ))}
                </div>

                <button
                    onClick={toggleTheme}
                    className="theme-toggle"
                    aria-label="Toggle Theme"
                >
                    {isDarkMode ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="5"></circle>
                            <line x1="12" y1="1" x2="12" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="23"></line>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                            <line x1="1" y1="12" x2="3" y2="12"></line>
                            <line x1="21" y1="12" x2="23" y2="12"></line>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </svg>
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    )}
                </button>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    {isOpen ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-overlay ${isOpen ? 'mobile-open' : ''}`}>
                <div className="mobile-links">
                    {navLinks.map((link, i) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="mobile-link-item"
                            onClick={() => setIsOpen(false)}
                            style={{ transitionDelay: isOpen ? `${i * 80}ms` : '0ms' }}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>

            <style>{`
                .navbar-glass {
                    position: fixed;
                    top: 12px;
                    left: 16px;
                    right: 16px;
                    height: 60px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 2rem;
                    z-index: 1000;
                    border-radius: 16px;
                    background: transparent;
                    border: 1px solid transparent;
                    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .navbar-scrolled {
                    background: rgba(10, 10, 10, 0.65);
                    backdrop-filter: blur(24px);
                    -webkit-backdrop-filter: blur(24px);
                    border-color: rgba(255, 255, 255, 0.06);
                    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
                }

                body.light-theme .navbar-scrolled {
                    background: rgba(250, 250, 249, 0.7);
                    border-color: rgba(0, 0, 0, 0.06);
                    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
                }

                .nav-logo {
                    display: flex;
                    align-items: center;
                    gap: 0.4rem;
                    cursor: pointer;
                    font-family: var(--font-heading);
                    font-size: 1.55rem;
                }

                .nav-logo-first {
                    color: var(--header-text);
                    font-weight: 800;
                    letter-spacing: -0.01em;
                }

                .nav-logo-last {
                    color: rgba(255, 255, 255, 0.35);
                    font-weight: 400;
                }

                body.light-theme .nav-logo-last {
                    color: rgba(0, 0, 0, 0.35);
                }

                .nav-right {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .nav-links-row {
                    display: flex;
                    gap: 2.5rem;
                    margin-right: 1rem;
                }

                .nav-link-item {
                    font-size: 0.95rem;
                    color: rgba(255, 255, 255, 0.5);
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    text-decoration: none;
                    position: relative;
                    padding-bottom: 2px;
                }

                .nav-link-item::after {
                    content: '';
                    position: absolute;
                    bottom: -2px;
                    left: 0;
                    width: 0;
                    height: 1.5px;
                    background: var(--accent-color);
                    transition: width 0.3s ease;
                }

                .nav-link-item:hover {
                    color: #ffffff;
                }

                .nav-link-item:hover::after {
                    width: 100%;
                }

                body.light-theme .nav-link-item {
                    color: rgba(0, 0, 0, 0.5);
                }
                body.light-theme .nav-link-item:hover {
                    color: var(--header-text);
                }

                .theme-toggle {
                    background: none;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 8px;
                    cursor: pointer;
                    color: var(--header-text);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 10px;
                    transition: all 0.3s ease;
                    box-shadow: none;
                }

                .theme-toggle:hover {
                    background: rgba(255, 255, 255, 0.06);
                    border-color: rgba(255, 255, 255, 0.15);
                    transform: none;
                }

                body.light-theme .theme-toggle {
                    border-color: rgba(0, 0, 0, 0.08);
                }
                body.light-theme .theme-toggle:hover {
                    background: rgba(0, 0, 0, 0.04);
                    border-color: rgba(0, 0, 0, 0.15);
                }

                .mobile-menu-btn {
                    display: none;
                    background: none;
                    border: none;
                    color: var(--header-text);
                    cursor: pointer;
                    padding: 6px;
                    z-index: 1001;
                    box-shadow: none;
                }

                .mobile-menu-btn:hover {
                    transform: none;
                    box-shadow: none;
                }

                .mobile-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100vh;
                    background: rgba(10, 10, 10, 0.97);
                    backdrop-filter: blur(30px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    opacity: 0;
                    pointer-events: none;
                    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                    z-index: 999;
                }

                .mobile-open {
                    opacity: 1;
                    pointer-events: auto;
                }

                .mobile-links {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 2rem;
                }

                .mobile-link-item {
                    font-family: var(--font-heading);
                    font-size: 2rem;
                    color: rgba(255, 255, 255, 0.5);
                    text-decoration: none;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                    transition: all 0.3s ease;
                    opacity: 0;
                    transform: translateY(20px);
                }

                .mobile-open .mobile-link-item {
                    opacity: 1;
                    transform: translateY(0);
                }

                .mobile-link-item:hover {
                    color: var(--accent-color);
                }

                @media (max-width: 900px) {
                    .nav-links-row {
                        display: none;
                    }
                    .mobile-menu-btn {
                        display: flex;
                    }
                }

                @media (max-width: 480px) {
                    .navbar-glass {
                        left: 8px;
                        right: 8px;
                        padding: 0 1rem;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
