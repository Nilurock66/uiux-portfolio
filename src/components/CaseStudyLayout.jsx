import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import '../styles/CaseStudyLayout.css';

const CaseStudyLayout = ({ 
    heroTitle = '', 
    publishDate = '',
    heroImage = '',
    metadata = { role: '', team: '', timeline: '' },
    overview = '',
    sections = [], 
    backLink = '/', 
    projectTitle = '', 
    readTime = '' 
}) => {
    const [activeSection, setActiveSection] = useState('');
    const sectionRefs = useRef({});

    const setSectionRef = useCallback((id, el) => {
        if (el) {
            sectionRefs.current[id] = el;
        }
    }, []);

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        Object.values(sectionRefs.current).forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, [sections]);

    const handleTocClick = (e, sectionId) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            const navHeight = 80;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: elementPosition - navHeight - 24,
                behavior: 'smooth',
            });
        }
    };

    return (
        <div className="case-study-page">
            {/* Top Bar */}
            <div className="case-study-top-bar">
                <Link to={backLink} className="case-study-back-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Back
                </Link>
                {projectTitle && <span className="case-study-top-title">{projectTitle}</span>}
                {readTime && <span className="case-study-top-meta">{readTime}</span>}
            </div>

            <main className="case-study-outer-grid">
                <div className="case-study-content-container">
                    {/* Hero Section */}
                    <header className="case-study-hero">
                        <span className="cs-published-on">PUBLISHED ON — {publishDate}</span>
                        <h1 className="cs-hero-title">{heroTitle}</h1>
                        {heroImage && (
                            <div className="cs-main-image-container">
                                <img src={heroImage} alt={heroTitle} className="cs-main-image" />
                            </div>
                        )}
                    </header>

                    {/* Metadata & Overview */}
                    <div className="cs-metadata-section" id="overview">
                        <div className="cs-metadata-col-left">
                            <div className="cs-meta-item">
                                <h4>MY ROLE</h4>
                                <p>{metadata.role}</p>
                            </div>
                            <div className="cs-meta-item">
                                <h4>TEAM</h4>
                                <p>{metadata.team}</p>
                            </div>
                            <div className="cs-meta-item">
                                <h4>TIMELINE</h4>
                                <p>{metadata.timeline}</p>
                            </div>
                        </div>
                        <div className="cs-overview-text">
                            <h4>OVERVIEW</h4>
                            <div dangerouslySetInnerHTML={{ __html: overview }} />
                        </div>
                    </div>

                    {/* Content Sections */}
                    {sections.map((section) => (
                        <section
                            key={section.id}
                            id={section.id}
                            className="case-study-section reveal"
                            ref={(el) => setSectionRef(section.id, el)}
                        >
                            <h2 className="cs-section-title">{section.title}</h2>
                            <div className="cs-section-content">
                                {section.content}
                            </div>
                        </section>
                    ))}
                </div>

                {/* Sticky TOC Sidebar */}
                <aside className="case-study-toc">
                    <h4 className="case-study-toc-heading">CONTENTS</h4>
                    <nav>
                        <ul className="case-study-toc-list">
                            <li>
                                <a 
                                    href="#overview" 
                                    className={`case-study-toc-item ${activeSection === 'overview' ? 'active' : ''}`}
                                    onClick={(e) => handleTocClick(e, 'overview')}
                                >
                                    Overview
                                </a>
                            </li>
                            {sections.map((section) => (
                                <li key={section.id}>
                                    <a
                                        href={`#${section.id}`}
                                        className={`case-study-toc-item ${activeSection === section.id ? 'active' : ''}`}
                                        onClick={(e) => handleTocClick(e, section.id)}
                                    >
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>
            </main>
        </div>
    );
};

export default CaseStudyLayout;
