// Content for the "Making complex model governance actionable" concept case study.
//
// Everything here comes from the MRM Vault UX brief (Dec 2026). The brief separates:
//   documented capability  - described in the product specification
//   hypothesis             - plausible friction inferred from the structure, not observed
//   proposal               - a recommended design change, not necessarily shipped
//   illustrative           - fictional data (Aster Financial Group, M-0248 …) for concept screens
//   target                 - proposed success criteria, not achieved results
// The page labels each block with one of these. Keep it that way when editing:
// never turn a hypothesis into a finding, or a target into an outcome.

export const evidenceLabels = [
    { kind: 'documented', label: 'Documented', text: 'Capability described in the product specification.' },
    { kind: 'hypothesis', label: 'UX hypothesis', text: 'Friction inferred from the structure. Not observed in research.' },
    { kind: 'proposal', label: 'Design proposal', text: 'A recommended change. Not a claim that it shipped.' },
    { kind: 'illustrative', label: 'Illustrative', text: 'Fictional people, records and numbers, for demonstration only.' },
    { kind: 'target', label: 'Target', text: 'A proposed success criterion, not a measured result.' },
];

// ---------- Product ----------
export const ecosystem = [
    { verb: 'Discover', items: 'Home, work queues, saved views, inventory' },
    { verb: 'Operate', items: 'Create records, lifecycle transitions, issues' },
    { verb: 'Collaborate', items: 'Assignments, teams, queries, documents' },
    { verb: 'Oversee', items: 'Landscape, resource planning, reports' },
    { verb: 'Scale', items: 'Bulk create, update, transition, uploads' },
    { verb: 'Configure', items: 'Entities, attributes, workflows, templates, rules' },
    { verb: 'Administer', items: 'Users, groups, permissions, apps, logs' },
];

// The five concepts that are easiest to confuse, and that the whole design leans on.
export const distinctions = [
    { term: 'Template', controls: 'what information a record collects and how it appears' },
    { term: 'Workflow', controls: 'how the record moves and who may act at each step' },
    { term: 'Team mapping', controls: 'who is responsible for this particular record' },
    { term: 'Permissions', controls: 'what a user or group is allowed to see and do' },
    { term: 'Lifecycle status', controls: 'where the record is now. Not a risk tier, a task status or a deadline' },
];

// ---------- People (synthetic personas) ----------
export const personas = [
    {
        name: 'Ananya Rao',
        role: 'Model owner',
        goal: 'Keep a record complete and move it through review.',
        concern: 'Which evidence is required, who owns the next step, and why submission is blocked.',
        question: 'Can she see completeness, missing evidence and the next assignee without searching separate tabs?',
    },
    {
        name: 'Dev Mehta',
        role: 'Independent validator',
        goal: 'Review evidence objectively and record findings.',
        concern: 'Reconstructing context before he can make a decision.',
        question: 'Can he decide without losing the record’s context?',
    },
    {
        name: 'Meera Shah',
        role: 'MRM lead and approver',
        goal: 'Prioritise risk and make timely, accountable decisions.',
        concern: 'Telling urgent approvals apart from the general inventory.',
        question: 'Can she see what awaits her, why it matters, and whether it is ready?',
    },
    {
        name: 'Kavya Iyer',
        role: 'Configuration admin',
        goal: 'Build and maintain repeatable governed processes.',
        concern: 'What a configuration change affects before it is published.',
        question: 'Are draft state, usage, dependencies and publish consequences visible?',
    },
];

export const secondaryPersonas = [
    { role: 'Portfolio risk manager', need: 'Cross-portfolio exposure and upcoming reviews' },
    { role: 'Auditor', need: 'Reconstruct a past decision and its evidence' },
    { role: 'Operations steward', need: 'Maintain hundreds of records safely in bulk' },
    { role: 'Access administrator', need: 'Grant the right access and see its effect' },
    { role: 'Executive reviewer', need: 'Actionable oversight without learning every module' },
];

export const jobs = [
    'When my workday begins, I want one reliable view of my tasks, approvals and due dates, so I can prioritise the work that actually needs me.',
    'When a model enters my review stage, I want its current evidence and previous decisions in context, so I review the right version.',
    'When I submit a model, I want to see the required gates and the next responsible role, so I know what the transition means.',
    'When I need to reproduce a past decision, I want the document version, lifecycle event, actor and changed values.',
    'When I change a template or workflow, I want to see dependencies and publish or migration consequences before records are affected.',
    'When I run a bulk update, I want to preview validation and see failures, so I never have to guess which records changed.',
];

const P = 'Primary', S = 'Support', V = 'View', C = 'Configure', L = 'Limited';
export const roleMatrix = {
    roles: ['Owner', 'Validator', 'Approver', 'Risk lead', 'Auditor', 'Config admin', 'Ops steward', 'Access admin'],
    rows: [
        ['View governed inventory', [P, P, P, P, V, S, P, L]],
        ['Register or edit models', [P, L, L, S, V, L, S, L]],
        ['Review evidence', [P, P, P, V, P, V, S, L]],
        ['Create or resolve findings', [P, P, S, V, V, C, S, L]],
        ['Transition or approve', [P, P, P, S, V, C, L, L]],
        ['Plan workload, delegate', [S, S, P, P, V, C, S, L]],
        ['Bulk operations', [L, L, L, S, V, S, P, L]],
        ['Configure templates, workflows', [V, V, S, S, V, C, L, L]],
        ['Manage users and permissions', [L, L, L, S, V, S, L, C]],
        ['View change history', [V, P, P, P, P, S, S, L]],
    ],
};

// ---------- Current state (documented) ----------
export const currentNav = [
    { name: 'Home', children: ['Overview', 'Filters', 'Reports', 'Landscape', 'Resource planning', 'Tasks', 'Inventory records', 'System job', 'Examination review'] },
    { name: 'Inventory', children: ['Models', 'Assessments', 'Other configured types'] },
    { name: 'Documents', children: [] },
    { name: 'Reports & dashboards', children: [] },
    { name: 'Reports (legacy)', children: [] },
    { name: 'Bulk actions', children: [] },
    { name: 'Configuration', children: ['14 categories in one list'] },
    { name: 'Administration', children: [] },
];

export const observations = [
    {
        seen: 'Home holds nine destinations: personal work, saved filters, landscape, reports and system jobs.',
        cost: 'Several mental models share one landing page.',
        test: 'Tree test: find a task, a report and a failed job.',
    },
    {
        seen: 'Tasks and Inventory records are separate Home tabs, and the header’s Tasks shortcut opens Inventory records.',
        cost: 'Record ownership may be confused with task assignment.',
        test: 'Find a review task, then an approval-ready record.',
    },
    {
        seen: 'Record details hold a broad tab set, a lifecycle, a configurable toolbar and a summary.',
        cost: 'Decision context has to be rebuilt from several places.',
        test: 'Measure tab switches and decision accuracy.',
    },
    {
        seen: 'Evidence lives in both a global repository and each record’s documents.',
        cost: 'Unclear which version supported a past decision.',
        test: 'Find the version used for a specific approval.',
    },
    {
        seen: 'Current and legacy reporting coexist.',
        cost: 'Unclear where to consume a report and where to author one.',
        test: 'Navigation test with analysts and occasional reviewers.',
    },
    {
        seen: 'Configuration lists many interdependent categories side by side.',
        cost: 'Admins infer what to create first and what a change affects.',
        test: 'Configure a policy variant and list its dependencies.',
    },
];

// ---------- Problems ----------
export const coreChallenge =
    'How might we help model governance teams understand and act on the next appropriate step in a complex, configurable model lifecycle, while preserving role-based access, auditability, organisation-specific workflows and supporting evidence?';

export const heroProblems = [
    {
        ids: 'PS01 + PS02',
        title: 'Work is hard to find, and easy to misread',
        who: 'Owners, validators, approvers',
        problem: 'Operational queues, analytics and system monitoring share one landing level, and tasks are split from the records people are responsible for. Users may not know which queue holds the item that needs them.',
        proposal: 'A distinct My Work destination with typed queues (tasks, assigned records, awaiting my approval, claimable, delegated) instead of one merged list.',
        validate: 'First-click success to the correct queue; users tell a task apart from a record assignment.',
    },
    {
        ids: 'PS03',
        title: 'Decision context is spread across a large record',
        who: 'Owners, validators, approvers, auditors',
        problem: 'Attributes, queries, issues, relationships, documents, team, logs and versions each live in their own tab. Users may rebuild the picture before they can act.',
        proposal: 'A persistent record header (identity, stage, owner, current assignee, due date) and a readiness panel that states the next action.',
        validate: 'Time and accuracy to name the stage, owner, blocker, latest evidence and next action.',
    },
    {
        ids: 'PS04',
        title: 'An available action is not the same as a ready one',
        who: 'Owner, validator, approver',
        problem: 'Transitions carry prechecks, approval gates and routing. Seeing a button does not tell people whether the record is ready, or what pressing it will do.',
        proposal: 'A readiness check before high-consequence transitions: each configured gate, the blocker with a link to fix it, the next responsible person, then a receipt.',
        validate: 'Users explain why an action is blocked and correctly name the next owner. No bypass of a configured rule.',
    },
];

export const problemRegistry = [
    ['PS01', 'Daily work and informational navigation compete', 'Role-aware sitemap and navigation', 'P0'],
    ['PS02', 'Task assignments and record responsibility are fragmented', 'My Work with typed queues', 'P0'],
    ['PS03', 'Decision information is spread across a large record', 'Record workspace with persistent context', 'P0'],
    ['PS04', 'Transition readiness and responsibility are hard to reason about', 'Readiness panel and review dialog', 'P0'],
    ['PS05', 'Creating a record needs several dependent decisions up front', 'Guided creation with template previews', 'P1'],
    ['PS06', 'Evidence versions are hard to tell apart', 'One document identity with clear version labels', 'P1'],
    ['PS07', 'Issues lack action context: blocking or not, who, when', 'Issue list with configured blocker flags', 'P1'],
    ['PS09', 'Configuration dependencies are hard to reason about', 'Grouped configuration and a dependency map', 'P1'],
    ['PS10', 'Draft, publish and migration consequences are unclear', 'Version strip, compare, migration preview', 'P1'],
    ['PS11', 'A large permission tree obscures effective access', 'Grouped tree, readable summary, change review', 'P1'],
    ['PS13', 'Owner, assignee, approver and team role blur together', 'Explicit responsibility labels', 'P1'],
    ['PS15', 'Shared states differ across diverse views', 'Component and state library', 'P1'],
    ['PS08', 'Portfolio oversight is split across reporting destinations', 'One Reports & Insights area with drill-down', 'P2'],
    ['PS12', 'Bulk processing needs safe recovery, not only speed', 'Validate, execute, reconcile flow', 'P2'],
    ['PS14', 'Relationship graphs don’t explain change impact', 'Paired graph and table with direction labels', 'P2'],
];

// ---------- Proposed IA ----------
export const principles = [
    { title: 'Organise by intent', text: 'Group destinations by why a person visits, not by internal object type.' },
    { title: 'Separate doing from defining', text: 'An owner never needs the workflow builder to know the next stage.' },
    { title: 'Preserve context', text: 'Arriving from a task, report or alert shows where you came from, and back returns you there.' },
    { title: 'Explain restrictions', text: 'A disabled action says why, where it is safe to say. Hiding a control is not security.' },
    { title: 'One canonical object', text: 'A document reached globally or from a record is the same evidence, not a copy.' },
    { title: 'Disclose progressively', text: 'Common actions visible; specialist settings in context; advanced configuration only for admins.' },
];

export const targetNav = [
    { name: 'Home', question: 'What needs attention?', group: 'work' },
    { name: 'My Work', question: 'What do I need to do?', group: 'work' },
    { name: 'Inventory', question: 'What is governed?', group: 'work' },
    { name: 'Documents', question: 'Where is the evidence?', group: 'work' },
    { name: 'Reports & Insights', question: 'How are we doing?', group: 'work' },
    { name: 'Bulk Operations', question: 'How do I work at scale?', group: 'work' },
    { name: 'Configuration', question: 'How is governance defined?', group: 'admin' },
    { name: 'Administration', question: 'Who can do what?', group: 'admin' },
];

export const iaMoves = [
    ['Home → Tasks, Inventory records', 'My Work → typed queues', 'Personal responsibility in one discoverable place'],
    ['Home → Filters', 'Inventory → Saved views', 'Saved searches sit beside the records they return'],
    ['Home → Landscape', 'Inventory → Landscape', 'Exploring relationships is an inventory activity'],
    ['Home → Resource planning', 'My Work → Team workload', 'Planning belongs with assignment and delegation'],
    ['Home → System job', 'Administration → Jobs, linked from bulk history', 'Diagnostics leave the daily dashboard without being lost'],
    ['Reports + legacy reports', 'Reports & Insights, legacy clearly labelled', 'Separate consuming from authoring, keep specialist tools'],
    ['Flat configuration list', 'Data · Templates · Process · Experience', 'Groups follow how the objects depend on each other'],
];

// ---------- Hero journey (illustrative) ----------
export const scenario = [
    ['Organisation', 'Aster Financial Group (fictional)'],
    ['Record', 'M-0248 · Consumer Credit PD Model'],
    ['Template', 'Credit Risk Model v3'],
    ['Risk tier', 'High'],
    ['Owner', 'Ananya Rao'],
    ['Validator', 'Dev Mehta'],
    ['Approver', 'Meera Shah'],
    ['Review due', '22 Sep 2026'],
];

export const lifecycle = ['Registration', 'Owner Review', 'Independent Validation', 'Approval Review', 'Active / Monitoring'];

export const storyboard = [
    {
        actor: 'Owner', name: 'Ananya',
        steps: [
            'Registers M-0248 from the Models inventory, choosing Credit Risk Model v3 with its purpose and mapped workflow visible.',
            'Completes required sections, links an assessment and confirms the team before creating the record.',
            'Selects “Submit for independent validation”. Readiness shows 3 of 4 requirements met: feature-stability evidence is missing (Q-0614).',
            'Uploads Feature Stability Report v2 and responds to Q-0614. The recheck passes, and Dev is previewed as the next reviewer.',
            'Confirms. The record moves to Independent Validation, with a timestamp and receipt.',
        ],
    },
    {
        actor: 'Validator', name: 'Dev',
        steps: [
            'Opens task T-1842 from My Work straight into the model’s context, with priority and due date.',
            'Reviews methodology, the evidence version and prior changes, then records a recommendation.',
        ],
    },
    {
        actor: 'Approver', name: 'Meera',
        steps: [
            'Finds M-0248 in “Awaiting my approval”, with the recommendation, evidence and any open blockers.',
            'Approves. The stage, decision and next responsibility are recorded.',
        ],
    },
    {
        actor: 'Auditor', name: 'Samira',
        steps: ['Months later, reconstructs the decision: who approved, when, and against which evidence version.'],
    },
];

export const snapshots = [
    { id: 'A', time: '14 Sep, 09:00', stage: 'Owner Review', note: 'Readiness 3 of 4. Q-0614 open, blocking.' },
    { id: 'B', time: '14 Sep, 11:20', stage: 'Owner Review', note: 'Readiness 4 of 4. DOC-0918 v2 added.' },
    { id: 'C', time: '14 Sep, 11:35', stage: 'Independent Validation', note: 'Assigned to Dev Mehta. Task T-1842, due 18 Sep.' },
    { id: 'D', time: '21 Sep', stage: 'Active / Monitoring', note: 'Approved by Meera Shah.' },
];

// ---------- Concept screen data (Snapshot A) ----------
export const myWork = [
    { id: 'T-1834', task: 'Address evidence query', record: 'M-0248', stage: 'Owner Review', priority: 'High', due: '16 Sep', status: 'In progress' },
    { id: 'T-1831', task: 'Update assumptions', record: 'M-0244', stage: 'Owner Review', priority: 'Medium', due: '25 Sep', status: 'Open' },
];

export const myWorkQueues = [
    { label: 'Tasks', count: 2 },
    { label: 'Assigned records', count: 2 },
    { label: 'Awaiting my approval', count: 0 },
    { label: 'Claimable', count: 0 },
    { label: 'Delegated', count: 0 },
];

export const inventoryRows = [
    { id: 'M-0248', name: 'Consumer Credit PD Model', unit: 'Consumer Lending', risk: 'High', stage: 'Owner Review', owner: 'Ananya Rao', assignee: 'Ananya Rao', due: '22 Sep' },
    { id: 'M-0247', name: 'SME Credit Scoring', unit: 'Commercial Banking', risk: 'High', stage: 'Independent Validation', owner: 'Ishan Mehta', assignee: 'Dev Mehta', due: '19 Sep' },
    { id: 'M-0246', name: 'Loan Prepayment Forecast', unit: 'Treasury & Markets', risk: 'Medium', stage: 'Active / Monitoring', owner: 'Ritesh Nair', assignee: 'Ritesh Nair', due: '07 Oct' },
    { id: 'M-0245', name: 'Transaction Anomaly Detection', unit: 'Fraud & Financial Crime', risk: 'High', stage: 'Approval Review', owner: 'Neha Shah', assignee: 'Meera Shah', due: '17 Sep' },
    { id: 'M-0243', name: 'Liquidity Forecast', unit: 'Treasury & Markets', risk: 'High', stage: 'Independent Validation', owner: 'Ritesh Nair', assignee: 'Elena Fernandes', due: '10 Sep', overdue: true },
    { id: 'M-0242', name: 'Commercial Pricing Score', unit: 'Commercial Banking', risk: 'Low', stage: 'Registration', owner: 'Ishan Mehta', assignee: 'Ishan Mehta', due: '15 Oct' },
];

export const readiness = {
    blocked: [
        { gate: 'Required model fields complete', ok: true, detail: '12 of 12 required fields' },
        { gate: 'Owner assigned', ok: true, detail: 'Ananya Rao' },
        { gate: 'Methodology document available', ok: true, detail: 'Methodology v3' },
        { gate: 'Feature-stability evidence reviewed', ok: false, detail: 'Q-0614 · required evidence missing' },
    ],
};

// ---------- Evidence ----------
export const documents = [
    { id: 'DOC-0912', name: 'Credit PD — Methodology', version: 'v3', date: '12 Sep', tags: 'Methodology' },
    { id: 'DOC-0915', name: 'Data & assumptions inventory', version: 'v1', date: '13 Sep', tags: 'Data, Assumptions' },
    { id: 'DOC-0918', name: 'Feature Stability Report', version: 'v2', versionA: 'v1', date: '14 Sep', tags: 'Validation evidence', previous: 'v1 · 13 Sep' },
];

export const timeline = [
    { time: '10 Sep, 10:15', actor: 'Ananya Rao', event: 'Model registered', context: 'Credit Risk Model v3' },
    { time: '13 Sep, 12:05', actor: 'Dev Mehta', event: 'Evidence clarification raised', context: 'Q-0614' },
    { time: '14 Sep, 11:10', actor: 'Ananya Rao', event: 'Document updated', context: 'DOC-0918 v1 → v2' },
    { time: '14 Sep, 11:35', actor: 'Ananya Rao', event: 'Lifecycle transition', context: 'Owner Review → Independent Validation' },
    { time: '18 Sep, 14:00', actor: 'Dev Mehta', event: 'Validation recommendation', context: 'Independent Validation → Approval Review' },
    { time: '21 Sep, 10:30', actor: 'Meera Shah', event: 'Approval decision', context: 'Approval Review → Active / Monitoring' },
];

// ---------- Configuration ----------
export const versionCompare = [
    ['Required evidence', 'Existing evidence information', 'Adds a “Review evidence status” field'],
    ['Team roles', 'Owner, Validator, Approver', 'Same'],
    ['Records using it', '86', '0. Publishing migrates nothing'],
    ['Default for new records', 'Yes', 'Only once published and set as default'],
];

export const configSteps = [
    { step: 'Draft', text: 'Create v4 beside the published v3. Records keep using v3. Compare the two versions.' },
    { step: 'Publish', text: 'v4 becomes available. Optionally set it as the default for new records. Existing records still use v3.' },
    { step: 'Migrate', text: 'A separate, explicit choice: preview the affected records, map stages and assignees, then confirm.' },
];

// ---------- Scale (illustrative portfolio, Snapshot A) ----------
export const kpis = [
    { value: '248', label: 'Models in scope', note: 'Non-archived model records' },
    { value: '52', label: 'High risk', note: '21% of 248' },
    { value: '17', label: 'Reviews overdue', note: '6.9% of 248' },
    { value: '21', label: 'In approval review', note: 'Lifecycle stage count' },
];

export const stageCounts = [
    { stage: 'Registration', count: 18 },
    { stage: 'Owner Review', count: 42 },
    { stage: 'Independent Validation', count: 37 },
    { stage: 'Approval Review', count: 21 },
    { stage: 'Active / Monitoring', count: 130 },
];

export const riskByStage = [
    { stage: 'Registration', high: 3, medium: 8, low: 7 },
    { stage: 'Owner Review', high: 10, medium: 20, low: 12 },
    { stage: 'Independent Validation', high: 11, medium: 18, low: 8 },
    { stage: 'Approval Review', high: 5, medium: 10, low: 6 },
    { stage: 'Active / Monitoring', high: 23, medium: 62, low: 45 },
];

export const bulk = {
    id: 'OP-0821',
    rows: 120,
    validation: { passed: 108, failed: 12 },
    execution: { passed: 116, failed: 4 },
    reasons: [
        ['Missing required review date', 5],
        ['Record ID not found in authorised scope', 3],
        ['Invalid date format', 2],
        ['Template or version mismatch', 2],
    ],
};

// ---------- System ----------
export const componentFamilies = [
    ['Navigation', 'Global rail, module nav, breadcrumb, record tabs, notifications'],
    ['Data exploration', 'Table, search, filter chips, saved views, selection toolbar, export'],
    ['Identity and status', 'Record header, ID and name pair, lifecycle and risk badges, version labels'],
    ['Editing', 'Dynamic fields, user and group picker, rich text, derived-field info'],
    ['Workflow', 'Stage tracker, readiness checklist, transition dialog, approval card'],
    ['Evidence', 'Document table, preview, version timeline, issue row'],
    ['Configuration', 'Inspector panel, usage counts, version strip, migration preview'],
    ['Feedback', 'Empty, no-match, no-access, partial success, long-running job'],
];

export const feedbackStates = [
    ['No matches', 'No models match these filters.', 'Kept apart from “no records”, so people clear filters instead of assuming nothing exists.'],
    ['Read-only', 'You have view access to this record.', 'Explains the state without revealing why.'],
    ['Blocked transition', 'One required condition is not met. Review the missing evidence before continuing.', 'Points at the fix, not just the refusal.'],
    ['Partial result', '116 records updated. 4 failed. Review the failed rows.', 'Never reports success for a partial batch.'],
    ['Historical view', 'Viewing document version 1 — historical.', 'Stops a past version being mistaken for the current one.'],
    ['Unauthorised', 'You don’t have access to this action.', 'Reveals nothing restricted.'],
];

// ---------- Validation (targets, not results) ----------
export const targets = [
    ['Goal-based IA improves findability', 'Tree-test success on key tasks', '≥ 90%'],
    ['My Work removes queue ambiguity', 'First click lands in the correct queue', '≥ 85%'],
    ['The record workspace gives decision context', 'Correctly name stage, assignee, due date, evidence and blocker', '≥ 90%'],
    ['Readiness makes transitions understandable', 'Explain why blocked and what to fix; zero unsafe actions succeed', '≥ 90%'],
    ['Version labels prevent evidence mistakes', 'Locate the requested document version, not just the latest', '≥ 90%'],
    ['Admins can predict change scope', 'Tell draft, publish and migrate consequences apart', '≥ 90%'],
    ['Bulk results can be reconciled', 'Report attempted, succeeded, failed and the recovery path', '≥ 95%'],
];

export const taskScript = [
    ['Work queue', '“You have a model review assigned to you. Find it.”', 'Mistakes record ownership for task assignment'],
    ['Responsibility', '“Find M-0248 and tell me who is responsible now.”', 'Confuses model owner with current assignee'],
    ['Readiness', '“Why can’t this model move to independent validation?”', 'Attempts a bypass, or names the risk tier as the blocker'],
    ['Evidence', '“Find the feature-stability report version used for review.”', 'Selects the wrong version'],
    ['Configuration', '“Create a draft v4 template. Which existing records change?”', 'Believes publishing migrates all records'],
    ['Bulk', '“Reconcile the result of the 120-row operation.”', 'Treats a validation pass as a committed change'],
];

export const tradeoffs = [
    ['Consolidate, or keep distinctions?', 'Tasks, record ownership and approvals are different objects.', 'One My Work destination, with separate typed queues.'],
    ['Stable nav, or tenant structure?', 'Each customer defines its own entity types and labels.', 'Stable top-level categories; dynamic inventory children.'],
    ['Simple stepper, or real workflow?', 'Branches and approvals don’t fit a universal progress bar.', 'Compact current stage, with the full path on demand.'],
    ['Speed, or control?', 'Transitions and bulk changes have consequences and can be blocked.', 'Preview, confirm, then a receipt that reports the real result.'],
    ['Flexibility, or consistency?', 'Templates produce endlessly different forms.', 'Shared field and state patterns around dynamic sections.'],
    ['Publish, or migrate?', 'New configuration affects existing records differently.', 'Draft, publish and migrate as three separate, explicit steps.'],
];
