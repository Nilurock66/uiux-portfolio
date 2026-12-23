import CaseStudyLayout from '../components/CaseStudyLayout';
import CsPoints from '../components/CsPoints';
import { EvidenceTag, Frame, MyWorkFrame, InventoryFrame, RecordFrame, ReadinessPanel } from '../components/governance/Frames';
import { KpiStrip, StageBars, RiskStack, BulkResults } from '../components/governance/Charts';
import { IaCompare, LifecycleDiagram, Swimlanes, SnapshotStrip, DependencyMap } from '../components/governance/Diagrams';
import {
    evidenceLabels, ecosystem, distinctions, personas, secondaryPersonas, jobs, roleMatrix,
    observations, coreChallenge, heroProblems, problemRegistry, principles, iaMoves, scenario,
    documents, timeline, versionCompare, configSteps, componentFamilies, feedbackStates,
    targets, taskScript, tradeoffs,
} from '../data/governanceConcept';
import '../styles/Governance.css';

// Concept case study built from the MRM Vault UX brief. Every block carries its evidence
// label (documented, hypothesis, proposal, illustrative, target); see data/governanceConcept.js.

const Table = ({ head, rows, className = '' }) => (
    <div className="gv-table-wrap">
        <table className={`cs-table ${className}`}>
            <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
                {rows.map((r) => (
                    <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
            </tbody>
        </table>
    </div>
);

const Deep = ({ summary, children }) => (
    <details className="gv-deep">
        <summary>{summary}</summary>
        <div className="gv-deep-body">{children}</div>
    </details>
);

const meta = [
    { label: 'Type', value: 'Concept case study' },
    { label: 'Basis', value: 'Product specification walkthrough' },
    { label: 'Focus', value: 'IA · workflows · configuration' },
    { label: 'Data shown', value: 'Fictional, illustrative' },
];

const sections = [
    {
        id: 'overview',
        title: 'Overview',
        content: (
            <>
                <p>
                    Behind every financial model is an ongoing chain of decisions: who owns it, how it was
                    validated, what evidence supports it, and whether it is approved for its intended use. MRM
                    Vault brings those decisions into one configurable governance platform.
                </p>
                <p>
                    The UX challenge is to make a system of configurable workflows, records, documents and
                    permissions feel actionable to whoever is responsible for the next step, without weakening
                    the controls that make governance worth having.
                </p>
                <p>
                    This is a <strong>concept study</strong>. I worked from the product’s specification to map
                    its capabilities and current structure, framed the problems worth solving first, and
                    designed a target information architecture, a hero journey, concept screens and a plan to
                    validate them. It is not a record of what shipped.
                </p>
                <div className="gv-legend-box">
                    <div className="eyebrow">How to read this page</div>
                    <ul>
                        {evidenceLabels.map((l) => (
                            <li key={l.kind}><EvidenceTag kind={l.kind}>{l.label}</EvidenceTag> {l.text}</li>
                        ))}
                    </ul>
                </div>
            </>
        ),
    },
    {
        id: 'product',
        title: 'The product, in plain words',
        content: (
            <>
                <p>
                    A bank runs many models: to score credit, detect fraud, forecast losses. A model is never
                    finished. It needs periodic review, documentation, independent validation, approval and
                    evidence of who decided what. Different people own different steps. Administrators
                    define the process, owners maintain records, validators review, approvers decide,
                    auditors trace the history.
                </p>
                <p>
                    Vault is the governance layer for that work, not the place models are built. Its job is
                    to tell each person <strong>what needs attention, why, what they can do now, what evidence is
                    required, who acts next, and how the decision will be recorded</strong>.
                </p>
                <div className="gv-eco">
                    {ecosystem.map((e) => (
                        <div key={e.verb}>
                            <b>{e.verb}</b>
                            <span>{e.items}</span>
                        </div>
                    ))}
                </div>
                <h3>Five things that are easy to confuse</h3>
                <p>
                    The most useful insight from the specification is that five separate concepts all decide
                    what a person sees. Most of the design work below comes down to keeping them apart.
                </p>
                <dl className="gv-defs">
                    {distinctions.map((d) => (
                        <div key={d.term}><dt>{d.term}</dt><dd>controls {d.controls}.</dd></div>
                    ))}
                </dl>
            </>
        ),
    },
    {
        id: 'people',
        title: 'Who it has to work for',
        content: (
            <>
                <p>
                    Nine roles touch a model record. Four carry most of the daily load, and their needs pull in
                    different directions: the owner wants to submit, the validator wants context, the approver
                    wants a prioritised queue, and the admin wants to change the process without breaking it.
                </p>
                <div className="gv-personas">
                    {personas.map((p) => (
                        <article key={p.name} className="gv-persona">
                            <div className="gv-persona-role">{p.role}</div>
                            <div className="gv-persona-name">{p.name}</div>
                            <p><b>Goal.</b> {p.goal}</p>
                            <p><b>Concern.</b> {p.concern}</p>
                            <p className="gv-persona-q">{p.question}</p>
                        </article>
                    ))}
                </div>
                <p className="gv-note">
                    <EvidenceTag kind="illustrative">Illustrative</EvidenceTag> Synthetic personas derived from the
                    platform’s roles. Names are fictional; these are not interview participants.
                </p>
                <Deep summary="Secondary roles and jobs to be done">
                    <ul>
                        {secondaryPersonas.map((s) => <li key={s.role}><strong>{s.role}:</strong> {s.need}.</li>)}
                    </ul>
                    <ul>
                        {jobs.map((j) => <li key={j}>{j}</li>)}
                    </ul>
                </Deep>
                <Deep summary="Role and activity matrix">
                    <Table
                        className="gv-matrix"
                        head={['Activity', ...roleMatrix.roles]}
                        rows={roleMatrix.rows.map(([a, cells]) => [a, ...cells])}
                    />
                    <p className="gv-note">Illustrative, not a production permission policy. Real access is set per organisation, record and stage.</p>
                </Deep>
            </>
        ),
    },
    {
        id: 'current',
        title: 'Mapping the current experience',
        content: (
            <>
                <p>
                    I mapped the documented structure screen family by screen family, 130 surfaces from
                    sign-in to plugins, then compared the structure with the jobs above. The question was not
                    “is this screen good?” but “does the structure match why people arrive?”
                </p>
                <IaCompare />
                <p>
                    Six observations stood out. Each one is a fact from the specification, paired with a cost it
                    <em> might</em> cause and the test that would confirm it.
                </p>
                <Table
                    head={['Observed in the specification', 'Possible cost (hypothesis)', 'How to test']}
                    rows={observations.map((o) => [o.seen, o.cost, o.test])}
                />
                <p className="gv-note">
                    <EvidenceTag kind="hypothesis">UX hypothesis</EvidenceTag> No users were observed failing. These
                    are risks worth testing, not findings.
                </p>
            </>
        ),
    },
    {
        id: 'problems',
        title: 'Three problems worth solving first',
        content: (
            <>
                <blockquote className="gv-hmw">{coreChallenge}</blockquote>
                <p>
                    I wrote fifteen problem statements and ranked them. Three are foundational: if people can’t
                    find their work, read a record or trust a transition, nothing else matters.
                </p>
                <div className="gv-problems">
                    {heroProblems.map((p) => (
                        <article key={p.ids} className="gv-problem">
                            <div className="gv-problem-id">{p.ids} · P0</div>
                            <h3>{p.title}</h3>
                            <p className="gv-sub-line">{p.who}</p>
                            <p>{p.problem}</p>
                            <p><EvidenceTag kind="proposal">Proposal</EvidenceTag> {p.proposal}</p>
                            <p><EvidenceTag kind="target">Validate</EvidenceTag> {p.validate}</p>
                        </article>
                    ))}
                </div>
                <Deep summary="All 15 problem statements, by priority">
                    <Table head={['ID', 'Problem', 'Design response', 'Priority']} rows={problemRegistry} />
                    <p className="gv-note">P0: daily work and transition confidence. P1: frequent supporting workflows and the foundation. P2: operational breadth. Design recommendations, not a scored roadmap.</p>
                </Deep>
            </>
        ),
    },
    {
        id: 'ia',
        title: 'Organising around intent',
        content: (
            <>
                <p>
                    The target structure keeps every capability but groups destinations by the question a
                    person arrives with. Each top-level item answers one question, so a first-time user can
                    guess where things live.
                </p>
                <CsPoints items={principles} />
                <p>The moves that matter most:</p>
                <Table head={['Today', 'Proposed', 'Why']} rows={iaMoves} />
                <p>
                    <strong>The hardest call was My Work.</strong> Merging tasks, assigned records and approvals into
                    one list would be simpler to build and worse to use: they are different objects with different
                    meanings of “done”. The proposal consolidates the <em>place</em>, not the <em>meaning</em>: one
                    destination with typed queues and shared filters.
                </p>
            </>
        ),
    },
    {
        id: 'journey',
        title: 'One model, end to end',
        content: (
            <>
                <p>
                    Rather than present thirty disconnected screens, the concept follows one fictional record
                    through its whole governance life. Every screen below shows the same model, at a stated
                    moment, with consistent data.
                </p>
                <dl className="gv-scenario">
                    {scenario.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <LifecycleDiagram />
                <Swimlanes />
                <p>Four snapshots keep the story honest: a screen never shows a stage the record hadn’t reached yet.</p>
                <SnapshotStrip />
                <p className="gv-note"><EvidenceTag kind="illustrative">Illustrative</EvidenceTag> Fictional organisation, people and record.</p>
            </>
        ),
    },
    {
        id: 'screens',
        title: 'From queue to record',
        content: (
            <>
                <p>
                    Ananya’s day starts in My Work. Tasks, assigned records and approvals are separate queues
                    with honest counts (1, 2), so she never wonders whether an empty tab means “nothing to do” or
                    “wrong place”. Opening a task lands on its record and keeps the way back (3).
                </p>
                <MyWorkFrame />
                <p>
                    The inventory separates the <strong>record owner</strong> from the <strong>current assignee</strong> (1):
                    the single most common source of “who has this?” confusion. Risk, stage and overdue state are
                    never encoded by colour alone (2).
                </p>
                <InventoryFrame />
                <p>
                    The record workspace answers the context questions before any tab is opened: identity, stage,
                    risk, template, due date and the four responsibility roles stay fixed at the top. The primary
                    action is <em>Check readiness</em> (1), not a bare Submit. Owner and current assignee are named
                    separately (2), and a side panel states the next step and what blocks it (3).
                </p>
                <p className="gv-note">The full record workspace is shown at the top of this page.</p>
            </>
        ),
    },
    {
        id: 'handoff',
        title: 'Designing the handoff',
        content: (
            <>
                <p>
                    A transition is the highest-consequence moment in the product: it changes who is accountable.
                    The concept treats it as one component with three honest states, instead of a button and a
                    toast.
                </p>
                <div className="gv-states">
                    <div>
                        <div className="gv-state-label">Snapshot A · blocked</div>
                        <ReadinessPanel state="blocked" />
                    </div>
                    <div>
                        <div className="gv-state-label">Snapshot B · ready</div>
                        <ReadinessPanel state="ready" />
                    </div>
                    <div>
                        <div className="gv-state-label">Snapshot C · confirmed</div>
                        <ReadinessPanel state="done" />
                    </div>
                </div>
                <p className="gv-note"><EvidenceTag kind="illustrative">Illustrative data</EvidenceTag> <EvidenceTag kind="proposal">Design proposal</EvidenceTag></p>
                <h3>The interaction contract</h3>
                <ul>
                    <li><strong>Every configured gate is listed</strong> with its result, so “blocked” is never a mystery.</li>
                    <li><strong>The blocker links to its fix</strong>, here query Q-0614, and the check re-runs on return.</li>
                    <li><strong>Severity is not blocking.</strong> Only gates the workflow defines as hard stops block; an open low-severity query does not.</li>
                    <li><strong>The next owner is previewed</strong> before confirming, because a handoff is a promise to someone.</li>
                    <li><strong>Success is reported only after it happens</strong>, with the new stage, assignee, task and timestamp.</li>
                    <li><strong>Restricted detail stays restricted.</strong> If a gate can’t be explained to this user, the copy says so without leaking values.</li>
                </ul>
            </>
        ),
    },
    {
        id: 'evidence',
        title: 'Evidence and audit history',
        content: (
            <>
                <p>
                    Auditors don’t ask for “the latest document”. They ask for the document <em>that supported the
                    decision</em>. So the concept gives each document one identity with labelled versions, whether
                    it is reached from the global repository or from a record.
                </p>
                <Table
                    head={['Document', 'Name', 'Current version', 'Earlier', 'Tags']}
                    rows={documents.map((d) => [d.id, d.name, d.version, d.previous ?? '—', d.tags])}
                />
                <p>
                    DOC-0918 v1 existed at snapshot A but did not satisfy the evidence gate; v2 did. Both stay
                    visible, and a historical version always says so: “Viewing document version 1 — historical.”
                </p>
                <h3>Reconstructing the decision</h3>
                <ol className="gv-timeline">
                    {timeline.map((t) => (
                        <li key={t.time}>
                            <span className="gv-tl-time">{t.time}</span>
                            <span className="gv-tl-event"><b>{t.event}</b> · {t.actor}</span>
                            <span className="gv-tl-ctx">{t.context}</span>
                        </li>
                    ))}
                </ol>
                <p className="gv-note"><EvidenceTag kind="illustrative">Illustrative</EvidenceTag> Fictional events, not an extracted audit log.</p>
            </>
        ),
    },
    {
        id: 'configuration',
        title: 'The other side: configuration',
        content: (
            <>
                <p>
                    Every screen above is shaped by configuration that admins like Kavya maintain. Their problem
                    is the mirror image of Ananya’s: not “what do I do next?” but “what will my change affect?”.
                    The concept makes the dependencies visible, left to right, from definitions to daily work.
                </p>
                <DependencyMap />
                <h3>Draft, publish and migrate are three different acts</h3>
                <p>
                    The riskiest misunderstanding in configuration is believing that publishing a new template
                    version changes existing records. The concept separates the three steps and names their
                    consequences.
                </p>
                <ol className="gv-steps3">
                    {configSteps.map((s) => (
                        <li key={s.step}><b>{s.step}</b><span>{s.text}</span></li>
                    ))}
                </ol>
                <Table head={['Credit Risk Model', 'v3 · published', 'v4 · draft']} rows={versionCompare} />
                <Frame title="Credit Risk Model · template versions" active="Configuration" caption="Version strip and compare for a fictional template.">
                    <div className="gv-crumb">Vault / Configuration / Templates / Credit Risk Model</div>
                    <div className="gv-versions">
                        <div className="gv-version is-live"><b>v3</b><span>Published · default</span><span>86 records</span></div>
                        <div className="gv-version is-draft"><b>v4</b><span>Draft · unpublished changes</span><span>0 records</span></div>
                        <span className="gv-btn">Compare v3 ↔ v4</span>
                        <span className="gv-btn gv-btn--primary">Publish v4</span>
                    </div>
                    <div className="gv-banner">Publishing makes v4 available for new records. The 86 records on v3 stay on v3 unless you migrate them separately.</div>
                </Frame>
                <Deep summary="Workflow editor and permission manager requirements">
                    <h4>Workflow editor</h4>
                    <ul>
                        <li>Lanes for groups; states and transitions labelled in text, never by node colour alone.</li>
                        <li>An inspector for the selected state or transition: assignee group, rules, approvals, turnaround and escalation.</li>
                        <li>Draft and compiled status always visible; validation flags incomplete or contradictory definitions before compiling.</li>
                        <li>A node list as a keyboard alternative to the canvas.</li>
                    </ul>
                    <h4>Permission manager: an auditor group</h4>
                    <ul>
                        <li>Scope first: Group → Audit Reviewers, then Inventory → Model → template version.</li>
                        <li>View, not Manage, for overview, documents and history; no transitions, edits or restores.</li>
                        <li>A readable summary of the change before saving, then verification with a test account.</li>
                    </ul>
                </Deep>
            </>
        ),
    },
    {
        id: 'scale',
        title: 'Governing at scale',
        content: (
            <>
                <p>
                    Leads need the portfolio view, and operations teams need to change hundreds of records at
                    once. Both are where a small ambiguity multiplies.
                </p>
                <h3>Portfolio oversight</h3>
                <p>
                    Every metric states its denominator, and record counts never mix with task counts (94 open
                    tasks is a different population from 248 models). Lifecycle is shown as bars, not a funnel:
                    these are stocks at one moment, not conversion.
                </p>
                <KpiStrip />
                <div className="gv-charts">
                    <StageBars />
                    <RiskStack />
                </div>
                <h3>Bulk operations that can be reconciled</h3>
                <p>
                    A bulk update has two moments that are easy to blur: validation, where nothing changes yet,
                    and execution, where records actually change. Showing them as one progress bar invites the
                    worst mistake: reading “validated” as “done”.
                </p>
                <BulkResults />
                <p className="gv-note"><EvidenceTag kind="illustrative">Illustrative data</EvidenceTag> Fictional portfolio at 14 Sep 2026, 09:00. Counts reconcile: 108 + 12 = 120 and 116 + 4 = 120.</p>
            </>
        ),
    },
    {
        id: 'system',
        title: 'A system of states',
        content: (
            <>
                <p>
                    In a configurable product, screens are endless but states are finite. The pattern library
                    therefore focuses on families of components and the feedback they give, so a model, an
                    assessment and an access request all behave the same way.
                </p>
                <Table head={['Family', 'Components']} rows={componentFamilies} />
                <h3>Copy that tells the truth</h3>
                <Table head={['State', 'Copy', 'Why it is worded this way']} rows={feedbackStates} />
                <Deep summary="Accessibility checklist">
                    <ul>
                        <li>Keyboard access to navigation, tabs, menus, fields, tables and dialogs; focus returns to the control that opened a dialog.</li>
                        <li>Status carries text and a shape as well as colour; risk, lifecycle and task status never share one visual language.</li>
                        <li>Every chart has a table alternative; the workflow canvas has a node list.</li>
                        <li>Empty states tell apart no data, no access, no matches, an error and “not configured”.</li>
                        <li>Long tenant labels, translations and 200% zoom never clip a required action.</li>
                    </ul>
                </Deep>
            </>
        ),
    },
    {
        id: 'validation',
        title: 'How I’d know it works',
        content: (
            <>
                <p>
                    No research or outcome data exists for this concept, so it ends with targets rather than
                    results. Each target tests a specific hypothesis, and each has a guardrail: speed never counts
                    if a control was bypassed.
                </p>
                <Table head={['Hypothesis', 'Measure', 'Target']} rows={targets} />
                <p className="gv-note"><EvidenceTag kind="target">Target</EvidenceTag> Proposed acceptance criteria, to be revised after a baseline test. Not achieved results.</p>
                <Deep summary="Moderated test script, with the critical error for each task">
                    <Table head={['Task', 'Prompt', 'Critical error']} rows={taskScript} />
                    <p className="gv-note">
                        Proposed method: a stakeholder workshop, 10–12 contextual interviews across roles, tree
                        testing the target IA, then 5–8 usability sessions per round on synthetic data.
                    </p>
                </Deep>
            </>
        ),
    },
    {
        id: 'tradeoffs',
        title: 'Trade-offs',
        content: (
            <>
                <p>The decisions that shaped the concept, and what each one gave up.</p>
                <Table head={['Decision', 'Why it is hard', 'Direction taken']} rows={tradeoffs} />
            </>
        ),
    },
    {
        id: 'reflections',
        title: 'Reflections',
        content: (
            <>
                <p>
                    The temptation with an enterprise platform is to redesign screens. The leverage was in the
                    structure: deciding which concepts must never be merged (owner and assignee, severity and
                    blocking, publish and migrate) and building the experience around those boundaries.
                </p>
                <p>
                    Governance products earn trust by being exact. A transition that reports success before it
                    happens, or a dashboard that mixes denominators, costs more than any amount of polish can
                    win back. That is also why this page labels every assumption. The next step is to put the
                    target IA and the readiness flow in front of real owners and validators, and let the results
                    replace the targets.
                </p>
            </>
        ),
    },
];

const GovernanceCaseStudy = () => (
    <CaseStudyLayout
        projectId="mrm-governance-concept"
        lede="Designing an enterprise workspace that connects model inventory, lifecycle, evidence and configurable governance, so each person knows what needs them, whether it is ready, and who acts next."
        meta={meta}
        sections={sections}
        hero={<RecordFrame />}
        className="gv-page"
    />
);

export default GovernanceCaseStudy;
