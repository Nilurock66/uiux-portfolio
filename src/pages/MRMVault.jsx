import React from 'react';
import MoreProjects from '../components/MoreProjects';
import useScrollReveal from '../hooks/useScrollReveal';
import CaseStudyLayout from '../components/CaseStudyLayout';

const MRMVault = () => {
    useScrollReveal();

    const metadata = {
        role: 'Lead Product Designer, Research & Strategy, Visual Design',
        team: '1 Product Manager, 2 Risk Analysts (SME), 4 Engineers',
        timeline: 'August 2023 - Dec 2023'
    };

    const overview = `
        <p>MRM Vault is a comprehensive enterprise platform that acts as the source of truth for all analytical models within a financial institution. In a landscape where algorithms drive critical decisions—from credit approvals to fraud detection—MRM Vault ensures that every model is registered, validated, monitored, and retired according to strict regulatory standards.</p>
        <p>It serves as the governance backbone, interconnecting data science teams, validation units, audit committees, and external regulators into a single, cohesive ecosystem.</p>
    `;

    const sections = [
        {
            id: 'problem',
            title: 'Problem',
            content: (
                <>
                    <p><strong>Regulatory Pressure:</strong> Global financial regulators are increasingly scrutinizing "AI/ML black boxes." Institutions face massive fines if they cannot explain how a model works.</p>
                    <p><strong>Operational Risk:</strong> Banks rely on disparate Excel sheets and emails, leading to version conflicts and lost validation evidence.</p>
                </>
            ),
        },
        {
            id: 'users-suffering',
            title: 'Users Suffering',
            content: (
                <>
                    <p>Model Validators spend more time finding documents than actually testing models. Data Scientists are frustrated by redundant compliance requests.</p>
                </>
            ),
        },
        {
            id: 'design-goals',
            title: 'Design Goals',
            content: (
                <>
                    <p><strong>Transparency:</strong> A "Single Pane of Glass" for all stakeholders. <strong>Predictability:</strong> Standardized workflows to reduce anxiety. <strong>Support:</strong> Guiding users through complex forms.</p>
                </>
            ),
        },
        {
            id: 'solution',
            title: 'Solution',
            content: (
                <>
                    <p>An Enterprise Model Governance platform that manages the full lifecycle of risk models, offering clear status tracking and immutable audit trails.</p>
                </>
            ),
        },
        {
            id: 'impact',
            title: 'Impact',
            content: (
                <>
                    <p>100% visibility into risk exposure, zero unvalidated models in production, and 90% faster audit preparation.</p>
                </>
            ),
        },
        {
            id: 'learnings',
            title: 'Learnings',
            content: (
                <>
                    <p>In enterprise governance, "Boring is good." Users value clarity and data density over flashy interactions.</p>
                </>
            ),
        }
    ];

    return (
        <>
            <CaseStudyLayout
                heroTitle="MRM Vault — Model Governance"
                publishDate="15 DECEMBER 2023"
                heroImage="https://placehold.co/1200x600/6366f1/ffffff?text=MRM+Vault+Governance"
                metadata={metadata}
                overview={overview}
                sections={sections}
                backLink="/"
                projectTitle="MRM Vault"
                readTime="7 min read"
            />
            <MoreProjects currentProject="mrm-vault" />
        </>
    );
};

export default MRMVault;
