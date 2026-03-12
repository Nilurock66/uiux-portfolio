import React from 'react';
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Work from '../components/Work.jsx'
import Experience from '../components/Experience.jsx'
import Process from '../components/Process.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Contact from '../components/Contact.jsx'
import useScrollReveal from '../hooks/useScrollReveal'

const SectionDivider = () => (
    <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        height: '1px',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        width: 'calc(100% - 4rem)'
    }} />
);

const Home = () => {
    useScrollReveal();

    return (
        <div className="app">
            <Hero />
            <SectionDivider />
            <Work />
            <SectionDivider />
            <About />
            <SectionDivider />
            <Experience />
            <SectionDivider />
            <Process />
            <SectionDivider />
            <Testimonials />
            <SectionDivider />
            <Contact />
        </div>
    );
};

export default Home;
