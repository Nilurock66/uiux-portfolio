import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isDarkMode, toggleTheme }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navStyles = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '72px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 5%',
        zIndex: 1000,
        backgroundColor: scrolled ? 'rgba(26, 26, 26, 0.7)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
    };

    const logoStyles = {
        fontSize: '1.4rem', // Increased from 1.2rem
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color: 'var(--header-text)',
        fontFamily: 'var(--font-main)',
        textTransform: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        cursor: 'pointer',
    };

    const linkStyles = {
        fontSize: '0.9rem', // Increased from 0.8rem
        color: 'rgba(255, 255, 255, 0.6)',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.12em', // Slightly increased for readability
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        textDecoration: 'none',
    };

    const navLinks = [
        { name: 'Home', href: '/#home' },
        { name: 'Work', href: '/#work' },
        { name: 'About', href: '/#about' },
        { name: 'Experience', href: '/#experience' },
        { name: 'Contact', href: '/#contact' },
    ];

    const toggleBtnStyles = {
        background: 'none',
        border: 'none',
        padding: '8px',
        cursor: 'pointer',
        color: 'var(--header-text)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        transition: 'background-color 0.3s ease',
        marginLeft: '1.5rem',
        boxShadow: 'none',
    };

    return (
        <nav style={navStyles} className="navbar-full">
            <Link to="/" style={{ textDecoration: 'none' }}>
                <div style={logoStyles}>
                    <span style={{ color: '#ffffff', fontWeight: 800 }}>NILESH</span>
                    <span style={{ color: 'rgba(255, 255, 255, 0.4)', fontWeight: 400 }}>KUMAR</span>
                </div>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center' }}>
                <div className="nav-links-container" style={{ display: 'flex', gap: '3rem' }}>
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.href} style={linkStyles} className="nav-item">
                            {link.name}
                        </Link>
                    ))}
                </div>

                <button
                    onClick={toggleTheme}
                    style={toggleBtnStyles}
                    className="theme-toggle-btn"
                    aria-label="Toggle Theme"
                >
                    {isDarkMode ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    )}
                </button>
            </div>

            <style>{`
                .nav-item:hover {
                    color: #ffffff !important;
                    transform: translateY(-1px);
                }
                .theme-toggle-btn:hover {
                    background-color: var(--glass-bg);
                }
                @media (max-width: 900px) {
                    .nav-links-container {
                        display: none !important;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
