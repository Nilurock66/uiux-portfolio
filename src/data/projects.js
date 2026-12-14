// Single source for project cards and "next case study" links.
// facts: three short, true statements shown under each card. No invented numbers.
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
];

export const b2bProjects = projects.filter((p) => p.kind === 'b2b');
export const b2cProjects = projects.filter((p) => p.kind === 'b2c');

const caseStudies = projects.filter((p) => p.link);

export const nextCaseStudy = (id) => {
    const i = caseStudies.findIndex((p) => p.id === id);
    return caseStudies[(i + 1) % caseStudies.length];
};
