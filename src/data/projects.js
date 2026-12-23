// Single source for project cards and "next case study" links.
// facts: three short, true statements shown under each card. No invented numbers.
// parent: set on feature deep dives; they show as cards under the parent project, not as articles.
import { vaultFeatures } from './vaultFeatures';

const featureProjects = vaultFeatures.map((f) => ({
    id: f.id,
    kind: 'b2b',
    parent: 'mrm-vault',
    title: f.title,
    shortTitle: f.shortTitle,
    tags: ['MRM Vault', f.shortTitle],
    summary: f.summary,
    media: { type: 'placeholder', label: 'screens to come' },
    link: `/case-study/${f.id}`,
}));

export const projects = [
    {
        id: 'mrm-vault',
        kind: 'b2b',
        title: 'MRM Vault: model governance for banks',
        shortTitle: 'MRM Vault',
        tags: ['Fintech', 'Lead product designer'],
        summary:
            'A system of record for every analytical model in a financial institution. I led design for the platform that takes a model from registration through validation, monitoring and retirement, replacing spreadsheets and email chains with one auditable workflow.',
        facts: [
            { value: 'Lead designer', label: 'research to UI' },
            { value: 'PM, SMEs, 4 eng', label: 'team I worked in' },
            { value: 'Banks & FIs', label: 'who it serves' },
        ],
        media: { type: 'logo', src: '/mrm-vault.svg', bg: '#4f46e5', alt: 'MRM Vault logo' },
        link: '/case-study/mrm-vault',
    },
    ...featureProjects,
    {
        id: 'nimbus-uno',
        kind: 'b2b',
        title: 'Nimbus Uno: one workspace for model risk',
        shortTitle: 'Nimbus Uno',
        tags: ['Analytics', 'Lead designer'],
        summary:
            'An analytics and model risk management platform for data scientists and validators. I designed the workspace that brings model development, validation, monitoring and automated governance together, so teams stop jumping between notebooks, scripts and logs.',
        facts: [
            { value: 'Dev → validation', label: 'one connected flow' },
            { value: 'Version & review', label: 'traceability built in' },
            { value: 'Enterprise web', label: 'platform' },
        ],
        media: { type: 'shot', src: '/nimbus-udf-placeholder.png', alt: 'Nimbus Uno UDF manager screen' },
        link: '/case-study/nimbus-uno',
    },
    {
        id: 'design-system',
        kind: 'b2b',
        title: 'Design system and design quality at Solytics',
        shortTitle: 'Solytics design system',
        tags: ['Design system', 'Owner'],
        summary:
            'I manage and maintain the design system behind Solytics’ compliance and MRM products, review other designers’ work, and run design QA on shipped features so what reaches customers matches what was designed.',
        facts: [
            { value: 'Owner', label: 'design system' },
            { value: 'Design reviews', label: 'of designers’ work' },
            { value: 'Design QA', label: 'on every build' },
        ],
        media: { type: 'placeholder', label: 'component library' },
        link: null,
    },
    {
        id: 'stage-ott',
        kind: 'b2c',
        title: 'STAGE: converting viewers into subscribers',
        shortTitle: 'STAGE OTT',
        tags: ['Mobile', 'Conversion & retention'],
        summary:
            'Redesigned the STAGE mobile app, an OTT platform for regional-dialect content, using user interviews and product data to streamline the journey to subscription.',
        media: { type: 'logo', src: '/stage.svg', bg: '#191818', alt: 'STAGE logo' },
        link: '/case-study/stage-ott',
    },
    {
        id: 'mrm-governance-concept',
        kind: 'b2b',
        group: 'concept',
        title: 'Making complex model governance actionable',
        shortTitle: 'Governance workspace concept',
        tags: ['Concept study', 'Information architecture'],
        summary:
            'A specification-based UX strategy for MRM Vault: mapping the current structure, ranking the problems worth solving first, and designing a target IA, a model’s journey from owner to approver, and how configuration changes stay safe.',
        facts: [
            { value: '15 problems', label: 'framed and ranked P0–P2' },
            { value: '1 journey', label: 'owner → validator → approver' },
            { value: 'Targets', label: 'validation plan, not results' },
        ],
        media: { type: 'concept', alt: 'Concept: transition readiness, 3 of 4 requirements met' },
        link: '/case-study/mrm-governance-concept',
    },
];

export const b2bProjects = projects.filter((p) => p.kind === 'b2b' && !p.parent && !p.group);
export const conceptProjects = projects.filter((p) => p.group === 'concept');
export const childProjects = (id) => projects.filter((p) => p.parent === id);
export const b2cProjects = projects.filter((p) => p.kind === 'b2c');

const caseStudies = projects.filter((p) => p.link);

export const nextCaseStudy = (id) => {
    const i = caseStudies.findIndex((p) => p.id === id);
    return caseStudies[(i + 1) % caseStudies.length];
};
