import React from 'react';
import MoreProjects from '../components/MoreProjects';
import useScrollReveal from '../hooks/useScrollReveal';
import CaseStudyLayout from '../components/CaseStudyLayout';
import PocketfulPrototype from '../components/PocketfulPrototype';

const Pocketful = () => {
    useScrollReveal();

    const metadata = {
        role: 'Sole Product Designer (End-to-End)',
        team: 'Self-initiated learning project',
        timeline: 'January 2024 - February 2024'
    };

    const overview = `
        <p>Retail investors often suffer from analysis paralysis when trying to navigate modern trading platforms. The steep learning curve, cluttered interfaces full of jargon, and trading-focused layouts make it difficult for beginners to simply research and learn about different stocks and markets in a safe, non-transactional environment.</p>
        <p>Pocketful is a concept for an informational stock study application designed specifically for <b>first-time investors</b>. The goal was to strip away the complex buying and selling mechanics, and focus entirely on education, discovery, and digestible data visualization. A clean, light-themed, approachable interface provides a safe space for people to track the market without the pressure of live portfolios.</p>
    `;

    const sections = [
        {
            id: 'problem',
            title: 'The Problem Space',
            content: (
                <>
                    <p>Current popular platforms like Zerodha or Groww serve a great purpose for execution, but their onboarding can be daunting. Users who just want to "follow along" and learn how the market works are bombarded with technical indicators, margin requirements, and order execution panels. There is a lack of pure, guided research environments that treat beginners as students rather than instant traders.</p>
                </>
            ),
        },
        {
            id: 'research',
            title: 'Competitive Research',
            content: (
                <>
                    <p>I audited various fintech applications to understand how they present complex data. My findings highlighted that:</p>
                    <ul>
                      <li>Financial statements are usually dense tables. Simplified visual bars or charts are much easier to scan.</li>
                      <li>Information hierarchy often prioritizes short-term price movements over long-term fundamentals which encourages trading, not investing.</li>
                      <li>There's little "in-context" education explaining what metrics like P/E Ratio actually mean.</li>
                    </ul>
                </>
            ),
        },
        {
            id: 'solution',
            title: 'The Solution: Pocketful',
            content: (
                <>
                    <p>Pocketful bridges this gap. Below is a fully interactive, 10-screen prototype of the application. Feel free to click around and explore the various features designed to make stock market research accessible and pleasant.</p>
                    
                    {/* The Interactive Prototype */}
                    <div style={{ margin: '3rem 0', display: 'flex', justifyContent: 'center' }}>
                        <PocketfulPrototype />
                    </div>
                </>
            ),
        },
        {
            id: 'features',
            title: 'Key Features Breakdown',
            content: (
                <>
                    <p><b>1. Market Overview & Discover:</b> Instead of jumping straight into a dense portfolio watch, the home screen greets users with a warm overview of the current market mood and high-level indices performance. The Discover tab allows browsing by understandable themes rather than just ticker symbols.</p>
                    <p><b>2. Simplified Stock Details:</b> The core of the app. It breaks down complex company data into three digestible tabs: Overview (Charts & Stats), Financials (Visualized Income/Balance Sheets), and News. Difficult terms have supportive tooltips.</p>
                    <p><b>3. Dedicated Learning Center:</b> A tab entirely devoted to educational modules. Beginners can read short articles about investing basics directly inside the app, immediately applying that knowledge to the real-time stock data they are studying.</p>
                </>
            ),
        },
        {
            id: 'learnings',
            title: 'Learnings & Takeaways',
            content: (
                <>
                    <p>Designing for a "read-only" informational context required a significant shift in mindset. Without the typical "Buy/Sell" CTA driving the user flow, the focus entirely shifted to information architecture, data visualization, and readability. Utilizing a light, airy theme proved highly effective at reducing the "intimidation factor" usually associated with finance apps.</p>
                </>
            ),
        }
    ];

    return (
        <>
            <CaseStudyLayout
                heroTitle="Pocketful: Stock Market Companion"
                publishDate="15 FEB 2024"
                heroImage="https://placehold.co/1200x600/f3f4f6/111111?text=Pocketful+Informational+App"
                metadata={metadata}
                overview={overview}
                sections={sections}
                backLink="/"
                projectTitle="Pocketful"
                readTime="5 min read"
            />
            <MoreProjects currentProject="pocketful" />
        </>
    );
};

export default Pocketful;
