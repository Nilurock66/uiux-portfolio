import React from 'react';

const Footer = () => {
    const styles = {
        footer: {
            padding: '4rem 0',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            backgroundColor: '#1a1a1a',
            color: 'var(--text-muted)',
            marginTop: '0',
        },
        socialLinks: {
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            marginBottom: '2rem',
        },
        socialLink: {
            color: 'rgba(255, 255, 255, 0.4)',
            transition: 'all 0.3s ease',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
        }
    };

    return (
        <footer style={styles.footer}>
            <div className="container" style={{ textAlign: 'center' }}>
                <div style={styles.socialLinks}>
                    <a href="#" style={styles.socialLink} className="footer-link">LINKEDIN</a>
                    <a href="#" style={styles.socialLink} className="footer-link">TWITTER</a>
                    <a href="#" style={styles.socialLink} className="footer-link">DRIBBBLE</a>
                </div>
                <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>&copy; {new Date().getFullYear()} NILESH KUMAR — PRODUCT DESIGNER</p>
            </div>
            <style>{`
                .footer-link:hover {
                    color: #ffffff;
                }
            `}</style>
        </footer>
    );
};

export default Footer;
