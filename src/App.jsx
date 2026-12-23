import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import BackgroundFX from './components/BackgroundFX.jsx';
import Header from './components/Header.jsx';
import Contact from './components/Contact.jsx';
import Home from './pages/Home.jsx';
import MRMVault from './pages/MRMVault.jsx';
import NimbusUno from './pages/NimbusUno.jsx';
import StageOTT from './pages/StageOTT.jsx';
import FeatureCaseStudy from './pages/FeatureCaseStudy.jsx';
import GovernanceCaseStudy from './pages/GovernanceCaseStudy.jsx';

const darkQuery = '(prefers-color-scheme: dark)';

// Follows the system setting until the visitor picks a theme; that choice is remembered.
function useTheme() {
    const [override, setOverride] = useState(() => localStorage.getItem('theme'));
    const [systemDark, setSystemDark] = useState(() => window.matchMedia(darkQuery).matches);

    useEffect(() => {
        const mq = window.matchMedia(darkQuery);
        const onChange = () => setSystemDark(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const theme = override ?? (systemDark ? 'dark' : 'light');

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const toggle = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        setOverride(next);
    };

    return [theme, toggle];
}

function App() {
    const [theme, toggleTheme] = useTheme();

    return (
        <Router>
            <ScrollToTop />
            <div className="page">
                <BackgroundFX />
                <div className="page-content">
                    <Header theme={theme} onToggleTheme={toggleTheme} />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/case-study/mrm-vault" element={<MRMVault />} />
                            <Route path="/case-study/nimbus-uno" element={<NimbusUno />} />
                            <Route path="/case-study/stage-ott" element={<StageOTT />} />
                            <Route path="/case-study/mrm-governance-concept" element={<GovernanceCaseStudy />} />
                            <Route path="/case-study/:id" element={<FeatureCaseStudy />} />
                            <Route path="*" element={<Home />} />
                        </Routes>
                    </main>
                    <Contact />
                </div>
            </div>
        </Router>
    );
}

export default App;
