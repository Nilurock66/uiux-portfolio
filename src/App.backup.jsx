import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Work from './components/Work.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

import useScrollReveal from './hooks/useScrollReveal'
import './App.css'

function App() {
    useScrollReveal();

    return (
        <div className="app">
            <Navbar />
            <Hero />
            <About />
            <Experience />
            <Work />
            <Testimonials />
            <Contact />
            <Footer />
        </div>
    )
}

export default App
