import CaseStudyLayout from '../components/CaseStudyLayout';
import CsPoints from '../components/CsPoints';

const meta = [
    { label: 'Role', value: 'Lead product designer' },
    { label: 'Team', value: '1 PM · 2 risk analysts (SMEs) · 4 engineers' },
    { label: 'Timeline', value: 'Aug – Dec 2023' },
    { label: 'Company', value: 'Solytics Partners' },
];

const sections = [
    {
        id: 'overview',
        title: 'Overview',
        content: (
            <>
                <p>
                    In banking, models drive critical decisions, from credit approvals to fraud
                    detection. Regulators expect every one of them to be registered, validated,
                    monitored and retired to a strict standard, and to be explainable on demand.
                </p>
                <p>
                    MRM Vault is the governance backbone for that work. It acts as the source of
                    truth for every analytical model in the institution, and connects data science
                    teams, validation units, audit committees and external regulators in a single
                    workflow.
                </p>
            </>
        ),
    },
    {
        id: 'role',
        title: 'My role & team',
        content: (
            <>
                <p>
                    I led design for MRM Vault, from research and strategy through to the visual
                    design. I worked with one product manager, two risk analysts who were our
                    subject-matter experts, and four engineers.
                </p>
                <ul>
                    <li>Research and product strategy with the PM and SMEs, plus client meetings to hear what governance teams expected.</li>
                    <li>Site map, process flows and information architecture for the model lifecycle.</li>
                    <li>Interaction specs, high-fidelity UI and prototypes.</li>
                    <li>Design reviews of implemented features against the spec and usability standards.</li>
                </ul>
            </>
        ),
    },
    {
        id: 'problem',
        title: 'Problem',
        content: (
            <>
                <p>
                    <strong>Regulatory pressure.</strong> Regulators are scrutinising AI/ML “black
                    boxes” more closely, and institutions face heavy penalties if they cannot explain
                    how a model works or prove it was validated.
                </p>
                <p>
                    <strong>Operational risk.</strong> Governance ran on disconnected spreadsheets
                    and email, which led to version conflicts and lost validation evidence.
                </p>
                <p>
                    <strong>People paid for it.</strong> Model validators spent more time finding
                    documents than testing models, and data scientists were worn down by repeated
                    compliance requests.
                </p>
            </>
        ),
    },
    {
        id: 'approach',
        title: 'Approach & key decisions',
        content: (
            <>
                <p>We set three design goals and held every screen to them:</p>
                <CsPoints
                    items={[
                        { title: 'Transparency', text: 'A single pane of glass, so every stakeholder sees the same truth about a model.' },
                        { title: 'Predictability', text: 'Standard workflows, so users always know what happens next and who owns it.' },
                        { title: 'Support', text: 'Guidance through long, complex compliance forms instead of leaving users to guess.' },
                    ]}
                />
                <p>Those goals turned into a handful of product decisions:</p>
                <ul>
                    <li><strong>One inventory as the source of truth.</strong> Every model lives in one place with its owner, status and evidence, replacing spreadsheet copies.</li>
                    <li><strong>The lifecycle is a status, not a folder.</strong> Registration, validation, monitoring and retirement are tracked as clear stages, so anyone can see where a model stands.</li>
                    <li><strong>An audit trail by default.</strong> Actions are recorded in an immutable trail, so audit preparation becomes a lookup rather than a hunt.</li>
                    <li><strong>Clarity over flair.</strong> Dense, scannable tables and plain status language, because governance users value certainty over novelty.</li>
                </ul>
            </>
        ),
    },
    {
        id: 'delivery',
        title: 'Delivery',
        content: (
            <p>
                The site map, process flows and IA were agreed with the PM and SMEs before
                high-fidelity design, which gave engineering a stable structure to build against.
                Every handoff came with interaction specs, and I reviewed each implemented feature
                against the design before it shipped, working with engineers to close the gaps.
            </p>
        ),
    },
    {
        id: 'outcome',
        title: 'Outcome',
        content: (
            <p>
                MRM Vault became Solytics’ model governance platform for financial institutions: a
                centralised model inventory with lifecycle management, regulatory compliance and
                stakeholder workflows built in.
            </p>
        ),
    },
    {
        id: 'learnings',
        title: 'Learnings',
        content: (
            <p>
                In enterprise governance, boring is good. Users rewarded clarity and data density
                far more than clever interactions, and the most valuable design work happened in the
                structure, long before the pixels.
            </p>
        ),
    },
];

const MRMVault = () => (
    <CaseStudyLayout
        projectId="mrm-vault"
        lede="The system of record for every analytical model in a financial institution, taking each model from registration through validation, monitoring and retirement in one auditable workflow."
        meta={meta}
        sections={sections}
    />
);

export default MRMVault;
