import CaseStudyLayout from '../components/CaseStudyLayout';
import CsPoints from '../components/CsPoints';

const meta = [
    { label: 'Role', value: 'Lead designer' },
    { label: 'Worked with', value: 'Product managers & engineers' },
    { label: 'Company', value: 'Solytics Partners' },
    { label: 'Platform', value: 'Enterprise web' },
];

const sections = [
    {
        id: 'overview',
        title: 'Overview',
        content: (
            <p>
                Nimbus Uno is Solytics’ advanced analytics and model risk management platform. It
                supports the whole technical side of a model’s life (development, validation,
                monitoring and automated governance workflows) for data scientists and the
                validators who check their work.
            </p>
        ),
    },
    {
        id: 'problem',
        title: 'Problem',
        content: (
            <>
                <p>
                    Model development and monitoring were spread across many tools, with no single
                    place to run and track work. Developers and validators relied on manual checks
                    and scattered logs, and had little visibility into who triggered what, when and
                    why.
                </p>
                <p>
                    For data scientists that meant constant jumping between tools, with metrics
                    split across notebooks and scripts and debugging that took far longer than it
                    should.
                </p>
            </>
        ),
    },
    {
        id: 'research',
        title: 'Research',
        content: (
            <p>
                I benchmarked Nimbus Uno against platforms our users already knew, including
                Databricks and AWS SageMaker, to learn how they structure complex workspaces and
                navigation, then worked with product managers and engineers to map those patterns
                onto our own workflows and constraints.
            </p>
        ),
    },
    {
        id: 'approach',
        title: 'Approach & key decisions',
        content: (
            <>
                <CsPoints
                    items={[
                        { title: 'One workspace, organised by job', text: 'Inventory, projects, data, documentation, tasks, UDFs and pipelines sit in one navigation, grouped by what the user is trying to do.' },
                        { title: 'Every object carries its history', text: 'A UDF’s page holds its details, version history, jobs, arguments and code, so anyone can see what changed and what ran.' },
                        { title: 'Review is part of the flow', text: 'Status sits next to the name, and job queue and review requests live on the same page instead of in a separate tool.' },
                    ]}
                />
                <figure>
                    <img
                        src="/nimbus-udf-placeholder.png"
                        alt="Nimbus Uno UDF manager showing details, version history, jobs, arguments and code tabs"
                        loading="lazy"
                    />
                    <figcaption>UDF manager: details, history, jobs and review in one place.</figcaption>
                </figure>
            </>
        ),
    },
    {
        id: 'delivery',
        title: 'Delivery & collaboration',
        content: (
            <p>
                I worked closely with product managers and engineers throughout: site maps, process
                flows and IA diagrams to agree the structure, interaction specs with every handoff,
                and design reviews of implemented features so the shipped product matched the
                intent. Screens are built on the design system I maintain across Solytics’
                products.
            </p>
        ),
    },
    {
        id: 'outcome',
        title: 'Outcome',
        content: (
            <p>
                Nimbus Uno brings development, validation, monitoring and governance into one
                platform, with traceability built into each object rather than left to logs and
                spreadsheets.
            </p>
        ),
    },
    {
        id: 'learnings',
        title: 'Learnings',
        content: (
            <p>
                Simplifying a complex technical workflow takes design and engineering working
                together from day zero. The constraints of the execution environment shaped the
                best design decisions as much as user research did.
            </p>
        ),
    },
];

const NimbusUno = () => (
    <CaseStudyLayout
        projectId="nimbus-uno"
        lede="An analytics and model risk management platform that gives data scientists and validators one workspace for model development, validation, monitoring and governance."
        meta={meta}
        sections={sections}
        heroMedia={{ type: 'logo', src: '/nimbus.svg', bg: '#16325f', alt: 'Nimbus Uno logo' }}
    />
);

export default NimbusUno;
