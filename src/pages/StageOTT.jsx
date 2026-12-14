import CaseStudyLayout from '../components/CaseStudyLayout';

const meta = [
    { label: 'Role', value: 'UI/UX designer' },
    { label: 'Worked with', value: 'PMs, front-end & tech teams' },
    { label: 'Timeline', value: 'Dec 2022 – Aug 2023' },
    { label: 'Platform', value: 'Mobile app' },
];

const sections = [
    {
        id: 'context',
        title: 'Context & goal',
        content: (
            <p>
                STAGE is an OTT platform for regional-dialect content: “OTT for Bharat”. Its
                business depends on two things: turning viewers into subscribers, and keeping them.
                My brief was to redesign the STAGE mobile app with both in mind, improving the key
                touchpoints along the journey to subscription and beyond.
            </p>
        ),
    },
    {
        id: 'research',
        title: 'Research',
        content: (
            <p>
                I led user interviews and research alongside a close reading of product data, to
                understand where people hesitated or dropped off and why. Those insights, rather
                than opinion, shaped the design decisions that followed.
            </p>
        ),
    },
    {
        id: 'approach',
        title: 'Approach',
        content: (
            <ul>
                <li><strong>Streamline the path to subscription.</strong> Simplified the product flow and optimised the journeys that lead to conversion.</li>
                <li><strong>Strengthen the moments that keep people.</strong> Improved the touchpoints that matter for retention once someone has subscribed.</li>
                <li><strong>Redesign the app’s UI/UX</strong> around those journeys, so the interface supports the business goals rather than working against them.</li>
            </ul>
        ),
    },
    {
        id: 'collaboration',
        title: 'Working with the team',
        content: (
            <p>
                I worked with stakeholders to bring research into product decisions, and with
                product managers, front-end developers and the tech team to assess feasibility and
                run impact analysis before we committed to changes.
            </p>
        ),
    },
    {
        id: 'takeaways',
        title: 'What I took from it',
        content: (
            <p>
                Consumer products give feedback fast and punish friction immediately. The habits I
                use on enterprise platforms (start from evidence, narrow the problem, design the
                whole flow) carried straight over. What changed was the pace.
            </p>
        ),
    },
];

const StageOTT = () => (
    <CaseStudyLayout
        projectId="stage-ott"
        lede="Redesigning the STAGE mobile app, an OTT platform for regional-dialect content, to turn more viewers into subscribers and keep them watching."
        meta={meta}
        sections={sections}
    />
);

export default StageOTT;
