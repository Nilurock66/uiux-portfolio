import React from 'react';
import MoreProjects from '../components/MoreProjects';
import useScrollReveal from '../hooks/useScrollReveal';
import CaseStudyLayout from '../components/CaseStudyLayout';

const NimbusUno = () => {
    useScrollReveal();

    const metadata = {
        role: 'Lead Designer-Feature, Scoping, Research, Interaction Design, Prototyping, UI Design',
        team: 'Vishwa - Design, Parv - PM, Aman - Frontend Engineer, Swapnil Negi - Backend Engineer',
        timeline: 'August 2023 - October 2023'
    };

    const overview = `
        <p>Newton School is an Indian ed-tech startup that focuses on building a futuristic online university. Their goal is to offer a highly immersive and interactive learning path to millions of students, enabling them to tap into new-age tech opportunities. They achieve this by offering paid tech courses and providing free products for coding and interview practice for public use.</p>
        <p>In my role, I initiated and led a comprehensive redesign of the entire product's navigation, addressing a crucial element that was causing user friction at various stages.</p>
        <p>After the launch of the new navigation across the product, there was a cumulative increase of 21% in discoverability and a 50% increase in footfall on public products. Also a staggering 30% decrease in drop-offs for the courses.</p>
    `;

    const sections = [
        {
            id: 'problem',
            title: 'Problem',
            content: (
                <>
                    <p>Concerns arose within the product teams as retrofitting new features into the existing information architecture became challenging with the growing complexities of features over time. The team shared a consensus that a different product structure, both in terms of IA and UI, was needed.</p>
                    <img 
                        src="/nimbus-udf-placeholder.png" 
                        alt="Nimbus UDF Manager Interface" 
                        style={{ 
                            width: '100%', 
                            height: 'auto', 
                            borderRadius: '16px', 
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            marginTop: '2rem',
                            marginBottom: '1rem',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
                        }} 
                    />
                    <p>Model development and monitoring were fragmented across multiple tools, lacking a unified execution environment. Developers and validators struggled with manual checks, fragmented logs, and a lack of visibility into "who triggered what, when, and why."</p>
                </>
            ),
        },
        {
            id: 'users-suffering',
            title: 'Users Suffering',
            content: (
                <>
                    <p>Data Scientists were losing precious time jumpimg between fragmented tools. Metrics were scattered across notebooks and scripts, making debugging a nightmare.</p>
                </>
            ),
        },
        {
            id: 'products-suffering',
            title: 'Products Suffering',
            content: (
                <>
                    <p>The product was becoming a "feature-heavy" monster. Retrofitting new features was breaking existing flows, and the technical debt was mounting.</p>
                </>
            ),
        },
        {
            id: 'finding-partners',
            title: 'Finding Partners',
            content: (
                <>
                    <p>We collaborated closely with the technical engineering teams and product managers to understand the feasibility of the proposed navigation changes.</p>
                </>
            ),
        },
        {
            id: 'business-goals',
            title: 'Business Goals',
            content: (
                <>
                    <p>The primary goal was to increase discoverability of new products and decrease drop-offs in the learning dashboard.</p>
                </>
            ),
        },
        {
            id: 'research',
            title: 'Research',
            content: (
                <>
                    <p>Benchmarked against industry leaders like Databricks and AWS Sagemaker to see how they handle complex dashboard navigation.</p>
                </>
            ),
        },
        {
            id: 'impact',
            title: 'Impact',
            content: (
                <>
                    <p>21% increase in discoverability, 50% increase in footfall on public products, and a 30% decrease in drop-offs for the courses.</p>
                </>
            ),
        },
        {
            id: 'learnings',
            title: 'Learnings',
            content: (
                <>
                    <p>Simplifying complex workflows requires deep collaboration between engineering and design from day zero.</p>
                </>
            ),
        }
    ];

    return (
        <>
            <CaseStudyLayout
                heroTitle="Improving Platform Navigation"
                publishDate="22 OCTOBER 2023"
                heroImage="https://placehold.co/1200x600/1e40af/ffffff?text=Improving+Platform+Navigation"
                metadata={metadata}
                overview={overview}
                sections={sections}
                backLink="/"
                projectTitle="Improving Platform Navigation"
                readTime="7 min read"
            />
            <MoreProjects currentProject="nimbus-uno" />
        </>
    );
};

export default NimbusUno;
