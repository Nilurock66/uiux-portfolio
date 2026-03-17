import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import MRMVault from './pages/MRMVault.jsx';
import NimbusUno from './pages/NimbusUno.jsx';
import Pocketful from './pages/Pocketful.jsx';
import './App.css';

function App() {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme ? savedTheme === 'dark' : true;
    });

    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    const toggleTheme = () => setIsDarkMode(prev => !prev);

    return (
        <Router>
            <ScrollToTop />
            <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/case-study/mrm-vault" element={<MRMVault />} />
                <Route path="/case-study/nimbus-uno" element={<NimbusUno />} />
                <Route path="/case-study/pocketful" element={<Pocketful />} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;
