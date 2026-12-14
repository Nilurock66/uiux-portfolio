import { Link } from 'react-router-dom';
import { profile } from '../data/site';

const Header = ({ theme, onToggleTheme }) => (
    <header className="site-header">
        <div className="wrap site-header-inner">
            <Link to="/" className="brand">{profile.name}</Link>
            <nav className="site-nav" aria-label="Main">
                <Link to="/#work">Work</Link>
                <Link to="/#approach">Approach</Link>
                <Link to="/#leadership">Leadership</Link>
                <button
                    type="button"
                    className="theme-toggle"
                    onClick={onToggleTheme}
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    title="Toggle dark mode"
                >
                    <span className="theme-toggle-icon" />
                </button>
                <Link to="/#contact" className="pill-link">Get in touch</Link>
            </nav>
        </div>
    </header>
);

export default Header;
