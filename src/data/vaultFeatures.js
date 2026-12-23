// Feature deep dives inside MRM Vault. Each entry becomes a card under the MRM Vault project
// and a page at /case-study/<id>, rendered by pages/FeatureCaseStudy.jsx.
//
// Source: the "Case study: …" drafts in Claude Docs (Dec 2026). Every line those drafts marked
// "(placeholder)" is left out on purpose: metrics, quotes, role, team, timeline, results and
// next steps. Once a fact is confirmed, add it here:
//   role / team / timeline: strings, shown in the stat list at the top of the page
//   results: [{ measure, before, after, source }], shown as a Results section
//   next: ['...'], shown as a What comes next section
export const vaultFeatures = [
    {
        id: 'vault-examination-review',
        title: 'Checking many models against a new rule',
        shortTitle: 'Examination review',
        summary:
            'Lets a model risk team check many models against a new regulation in one run, then see which models fall short and why.',
        lede:
            'Examination review lets a model risk team check many models against a new regulation in one run, then see which models fall short and why.',
        area: 'Home › Examination review',
        users: 'Model risk teams, compliance teams and model owners',
        plain: [
            'When a regulator issues a new guideline, such as the US Federal Reserve’s SR 26-2 on model risk, every bank must answer two questions. Which of our models does this affect, and where do they fall short? Answering by hand means reading every model’s documents against every rule. Examination review lets AI do the first read, while people make the calls.',
        ],
        problem: [
            'A new guideline lands, and the team has to check each affected model’s documentation against it. The obvious fix, letting AI do it, brings its own risk: results that look certain but aren’t. Model risk management exists to stop people trusting an output blindly, so the tool had to hold itself to the same standard.',
        ],
        whyItMatters:
            'Regulators expect banks to show they assessed every affected model. A missed model becomes a finding, and a confident but wrong answer is worse than no answer.',
        decisions: [
            {
                title: 'A short, guided run with the scope confirmed up front',
                text: 'A run has three steps: name it and pick the guideline, select the models, then “Confirm & run”. Teams can select a limited number of models per run.',
                why: 'A run costs time and money, and its results become audit evidence. Confirming the scope first stops surprises later.',
            },
            {
                title: 'The verdict first, the detail after',
                text: 'The results page opens with an overview: guideline, total models, findings, confidence score, overall rating and final verdict. Then comes an AI summary, then a model finding matrix with each model’s Critical, High, Medium and Low counts, then the findings for each model.',
                why: 'A head of model risk needs the verdict in seconds. An analyst needs every finding. One page serves both, top to bottom.',
            },
            {
                title: 'Show how sure the AI is, and set a floor',
                text: 'Every result carries a confidence score, which shows how reliably the AI matched the documentation to the rules. Anything under 85% is flagged “Low confidence score” for a person to check.',
                why: 'This is the same idea as testing a model before trusting it. A visible floor tells people exactly where to spend their attention.',
            },
            {
                title: 'Every finding becomes work with an owner',
                text: 'Each finding has a justification, an assignee, a due date, a severity, a status and a remediation plan. Results can be exported, and a failed run can be retried.',
                why: 'A finding without an owner and a date is just a note. Regulators look for the fix, not only the finding.',
            },
        ],
    },
    {
        id: 'vault-ai-governance',
        title: 'Governing AI agents',
        shortTitle: 'AI Governance',
        summary:
            'Brings a company’s AI agents into the model inventory: finds them, maps their details onto the right forms, and installs ready-made templates for each AI provider.',
        lede:
            'AI Governance brings a company’s AI agents into the model inventory. It finds them, maps their details onto the right forms, and installs ready-made templates for each AI provider.',
        area: 'AI Governance add-on',
        users: 'AI governance leads, model risk teams and platform admins',
        plain: [
            'Companies now run AI agents: chat assistants and tools that answer customers, write content or make suggestions. Regulators increasingly expect these to be treated like models: listed, owned and checked.',
            'The first problem is simply knowing which agents exist. Teams build them in many different AI platforms, often without telling the risk team. People call this “shadow AI”.',
        ],
        problem: [
            'The risk team couldn’t govern what it couldn’t see. Agents lived in several providers’ consoles, and each new one had to be typed into the inventory by hand.',
        ],
        whyItMatters:
            'An agent missing from the inventory is never reviewed. That is exactly the gap regulators look for.',
        decisions: [
            {
                title: 'Find agents automatically',
                text: 'Admins connect each AI provider once. The inventory can then discover agents and their components by itself, and every record links back with “Open in source console”.',
                why: 'A register that depends on people remembering to fill it in will always be incomplete.',
            },
            {
                title: 'Map once, reuse for every agent',
                text: 'An admin maps each provider field to a field in the agent template, with filters for All, Not mapped and Mapped. Each agent is then created from that template, and each of its components from a component template.',
                why: 'The mapping is the hard part, and it is the same for every agent from one provider. Doing it once turns onboarding into a review, not data entry.',
            },
            {
                title: 'Ready-made starter packs, previewed first',
                text: 'A starter pack installs a provider’s ready-made agent and component templates. “Preview” shows what installing would create, without installing. If the admin lacks access, the page says exactly what is missing: “Installing a starter pack needs Manage access to…”',
                why: 'Most teams don’t know what a good agent template looks like. A previewed starter pack gives them a safe default.',
            },
            {
                title: 'A guided onboarding, with honest blockers',
                text: 'Onboarding runs in steps: select agents, review them, then choose to “Create a new use case” or “Link to an existing use case”. If an agent is missing required details, the page says where to fix it: “Update the agent at the source before onboarding.”',
                why: 'Fixing data at the source keeps the inventory and the provider in step, instead of patching one and not the other.',
            },
            {
                title: 'AI fills gaps, people confirm',
                text: 'Typing “@suggest” asks Vault AI to “suggest values for the empty fields from the document”. People then step through each suggestion with “Review suggestions” and “Next pending”.',
                why: 'AI saves typing, but a person still signs off every value.',
            },
        ],
    },
    {
        id: 'vault-workflow-editor',
        title: 'Describing a workflow in words',
        shortTitle: 'Workflow editor',
        summary:
            'Lets admins draw how a record moves through review, and drafts that map from a plain-language description with “Generate workflow”.',
        lede:
            'The workflow editor lets admins draw how a record moves through review, and “Generate workflow” drafts that map from a plain-language description.',
        area: 'Configuration › Workflows',
        users: 'Platform admins and model risk process owners',
        plain: [
            'Every model goes through the same kinds of steps: build it, document it, review it, validate it, approve it, then keep an eye on it. Each bank runs these steps a little differently. A workflow is the map of those steps: the stages, who owns each one, how long each may take, and what must be true before a record moves on.',
        ],
        problem: [
            'A workflow is a big diagram. It has stages, lanes for teams, an owner for each stage, time limits with escalation, and rules and approvals on every move. Admins built it from a blank canvas, which was slow, and a mistake stalls every record that follows that workflow.',
        ],
        whyItMatters:
            'The workflow is how the bank proves each model passed the right checks, in the right order, by the right people.',
        decisions: [
            {
                title: 'Stages and moves on one canvas',
                text: 'Admins add stages and lanes (“Create state”, “Create group”) and connect them with moves. Clicking a stage opens a side panel with its name, its owner group and its description. The description field explains its purpose in place: “This will appear as the task description.”',
                why: 'Admins think in stages and hand-offs. The canvas shows the whole process, and the side panel keeps detail out of the way until it is needed.',
            },
            {
                title: 'Time limits that escalate',
                text: 'Each stage can have a turnaround time and one or more escalations (“+ Add escalation”). The owner can be a fixed group or worked out by a formula, and a stage can allow only its assigned person to act. The rules are written on the panel, for example “The derived escalation time value from the formula should be in minutes.”',
                why: 'Reviews have deadlines. Escalation makes sure a stuck review reaches someone who can unstick it.',
            },
            {
                title: 'Draft first, then compile',
                text: 'Saving keeps a draft. Compiling makes it live. Leaving with a draft that is not compiled shows a warning: “If you leave now, the workflow will remain in draft state.” Only one person can edit at a time: “Workflow is currently being edited by…”',
                why: 'A half-finished workflow must never reach live records, and two admins editing one workflow would overwrite each other.',
            },
            {
                title: 'Start from words, finish on the canvas',
                text: '“Generate workflow” asks for a description (“Describe the workflow you want to generate…”). It opens the same editor with a first draft already drawn, which the admin checks and changes before compiling.',
                why: 'Process owners can already describe their review in words. The AI drafts, and people decide.',
            },
        ],
    },
    {
        id: 'vault-bulk-transition',
        title: 'Moving hundreds of records safely',
        shortTitle: 'Bulk transition',
        summary:
            'Lets a team move many records to their next review stage at once, and shows every blocker before anything changes.',
        lede:
            'Bulk transition lets a team move many records to their next review stage at once, and shows every blocker before anything changes.',
        area: 'Bulk actions › Bulk transition',
        users: 'Model risk operations teams and platform admins',
        plain: [
            'Every model in a bank moves through stages, such as draft, in review, validated and approved. Each move can need an approval, a check, or a named person for the next stage. Sometimes a team must move hundreds of records at once, for example after a policy change or at year end. One at a time, that takes weeks. All at once, one mistake hits hundreds of records.',
        ],
        problem: [
            'Teams needed to move many records in one go without losing control. A bulk move has to respect every rule a single move respects: approvals, checks, and who may own the next stage. Some records are blocked, some need an assignee, and records can take different paths. People needed to see all of that before pressing go, not after.',
        ],
        whyItMatters:
            'Every move is part of the audit trail. A bulk action that skips an approval gate breaks the independent check that model risk rules require.',
        decisions: [
            {
                title: 'Preview first, execute second',
                text: 'The flow runs in order: pick the records, choose the target stage and the path, review the checks, then “Proceed to execute”. Each run has a clear status: Preview ready, Completed, Partial transition, Failed or Validation failed.',
                why: 'Nothing should change until people have seen what will change. A preview turns a risky action into a reviewed one.',
            },
            {
                title: 'Show blockers, gates and skipped checks for each path',
                text: 'Before running, the page lays out the moves, approval gates, audit trail and any skipped checkpoints for each possible path. Counts sit at the top: how many records, how many are blocked, and how many still need an assignee.',
                why: 'Records can branch down different paths. People need to compare paths before choosing one, not discover the difference afterwards.',
            },
            {
                title: 'Fix problems in place, and never lose the work',
                text: '“Resolve issue” fixes a blocker without leaving the flow. People pick the group and person for each record’s next stage, and the page explains the limits, such as “You run the next move from this stage, so only you can be picked.” If checks fail, the message says “Your entities and assignee picks are kept. Select Re-validate to try again.”',
                why: 'A bulk flow that throws away 300 picks after one error teaches people to avoid it.',
            },
            {
                title: 'A recorded path for audit',
                text: 'The history page lists each bulk move: from stage, to stage, the action, the result, who started it and when it finished. “View pathway” shows the exact stages each record went through.',
                why: 'Internal audit, the third line of defence, needs to see who moved what, when, and through which checks.',
            },
        ],
    },
    {
        id: 'vault-permissions',
        title: 'Who can do what',
        shortTitle: 'Permission manager',
        summary:
            'Gives admins one place to decide who can see and change each part of MRM Vault, down to a single action on a single template version.',
        lede:
            'The permission manager gives admins one place to decide who can see and change each part of MRM Vault, down to a single action on a single template version.',
        area: 'Administration › Permission manager',
        users: 'Platform admins and superusers',
        plain: [
            'In a bank, who may approve a model matters as much as the model itself. The rules say the people who build a model must not sign off their own work. Permissions are how the software enforces that split. Get them wrong, and either people can’t do their jobs or the wrong person can approve.',
        ],
        problem: [
            'Access in MRM Vault is a large tree. It covers every menu area, every record type, every template version and section, and dozens of single actions, such as moving a record, freezing it or rolling back a version. Admins had to set this for groups, users and connected apps without breaking anything.',
        ],
        whyItMatters:
            'The independent check between those who build models and those who validate them only works if access matches roles exactly. Auditors test this.',
        decisions: [
            {
                title: 'Three levels, everywhere',
                text: 'Every item in the tree takes one of three levels: None, View or Manage. “Set all to” applies one level to a whole branch. Access can be set for a group, a user or a connected app.',
                why: 'One simple rule that works the same at every level is easier to check than a different setting on every screen.',
            },
            {
                title: 'Single actions sit apart from levels',
                text: 'Each item has its own list of allowed actions, such as add a document, move a record, freeze it or roll back a version. “Select all actions” ticks the whole list. Its tooltip says what it does not do: “Ticks or clears every checkbox listed below. Permission levels are not changed.”',
                why: 'Keeping broad levels and fine-grained actions apart means a broad change never wipes out careful fine-grained work.',
            },
            {
                title: 'Access by rule, with a safe fallback',
                text: 'Some access depends on the record itself, so admins can write a formula instead of picking a level. Every formula has a fallback level, “used when the formula does not return ‘Manage’ or ‘View’”, and the editor comes with worked examples.',
                why: 'A formula can fail. A stated fallback means a failure never quietly gives someone more access than intended.',
            },
            {
                title: 'Big changes, made safely',
                text: '“Pass my changes down to nested items” applies a change to a whole branch in one move. Unsaved work is protected: “You have unsaved permission changes. Switching now will discard them. Would you like to save first?” Every change is logged.',
                why: 'Admins change access in bulk when teams reorganise. The tool should make the fast path the safe path.',
            },
        ],
    },
    {
        id: 'vault-resource-planning',
        title: 'Seeing the team’s workload',
        shortTitle: 'Resource planning',
        summary:
            'Shows a model risk team’s due work on a calendar, next to each person’s load, so leads can spread reviews out before deadlines slip.',
        lede:
            'Resource planning shows a model risk team’s due work on a calendar, next to each person’s load, so leads can spread reviews out before deadlines slip.',
        area: 'Home › Resource planning',
        users: 'Validation team leads, heads of model risk, and their teams',
        plain: [
            'A validation team has a fixed number of people and a calendar full of review deadlines. Riskier models are reviewed more often, so some months are much busier than others. A team lead needs to see two things at once: what is due, and who has room to take it.',
        ],
        problem: [
            'Leads couldn’t see their team’s load in one place. Tasks were spread across individual records, so planning who reviews what happened outside the product.',
        ],
        whyItMatters:
            'Review schedules come from policy and regulators. A late review can become an audit finding, and an overloaded validator is more likely to miss something.',
        decisions: [
            {
                title: 'One calendar for everything that is due',
                text: 'A calendar shows events and due tasks, with Back, Today and Next, a date range and filters by event type. Leads can “Add task”, reschedule an event to a new date, or mark it complete, without leaving the page.',
                why: 'Planning happens in time. Leads think “what lands next week”, not “what is in record 4,812”.',
            },
            {
                title: 'Each person’s load, in five numbers',
                text: 'Next to the calendar, a team panel shows each person’s Tasks, Effort, Utilization, Overdue and In progress.',
                why: 'A lead needs to compare people at a glance before moving work. Five numbers per person is enough to spot both overload and spare room.',
            },
            {
                title: 'From a number to the actual tasks',
                text: 'Clicking a person opens their tasks: ID, name, status, description, time limit, assignee, due and past-due dates, and progress, with a link to each task.',
                why: 'A number starts a conversation, but leads move work task by task.',
            },
            {
                title: 'Make missing setup visible',
                text: 'When a task has no time limit, the page shows “TAT setup required” instead of a blank. Tasks without an owner show as “Unassigned task”.',
                why: 'A task without a time limit or an owner can’t be planned. Showing the gap gets it fixed, instead of quietly skewing the numbers.',
            },
            {
                title: 'Hand work over with rules',
                text: 'Resource planning works with the rest of Home. People can claim unassigned work, delegate a record to someone else, and set delegation rules, for example while they are on leave.',
                why: 'Rebalancing only helps if moving work is quick and leaves a record of who handed what to whom.',
            },
        ],
    },
    {
        id: 'vault-white-label',
        title: 'One product, many banks',
        shortTitle: 'Client branding & home setup',
        summary:
            'Serves many banks from one product: each gets its own branding, its own words and its own home page, without a separate build.',
        lede:
            'MRM Vault serves many banks from one product. Each bank gets its own branding, its own words and its own home page, without a separate build.',
        area: 'Configuration › Theme and appearance, Homepage setup',
        users: 'Client admins, implementation teams and every end user',
        plain: [
            'MRM Vault is sold to several banks. Each one wants the product to feel like its own: its logo, its colours, its words for things, and a home page that fits each team. Building a custom version for every bank would be slow and expensive, and the versions would drift apart.',
        ],
        problem: [
            'Every new client asked for its own look and words. The design challenge was to give clients real control without letting them break the product.',
        ],
        whyItMatters:
            'A white-label product lives or dies on how cheaply it can be set up. Every custom fork slows every future release.',
        decisions: [
            {
                title: 'Branding is a setting, not code',
                text: 'On Theme and appearance, a client admin uploads a browser icon, a product icon and a client icon (SVG, PNG or JPEG), sets the product name, and picks theme colours for light and dark mode. “Reset to default” undoes it all. The change applies to everyone at that client.',
                why: 'If branding needs a developer, every new client waits in the engineering queue. As a setting, it takes minutes.',
            },
            {
                title: 'Colours flow through named tokens',
                text: 'Screens take their colours from the theme’s named tokens, such as the brand primary (#0C3270 by default), success, warning and error, each with a light and a dark value. A client changes a token, and the screens that use it follow.',
                why: 'One change reaches the whole product, and clients can only change what the tokens expose, so the layout and components stay intact.',
            },
            {
                title: 'The client’s own words',
                text: 'Menu labels and page paths are set per client, so each bank sees its own names for things.',
                why: 'Banks have their own vocabulary, and a tool that uses it needs less training.',
            },
            {
                title: 'A home page per team',
                text: 'On Homepage setup, an admin picks a user group, then drags modules (KPI cards, tasks, alerts, reports and dashboards) onto a grid. The page won’t start until a group is chosen: “Please select a group before starting the configuration.” Dashboards can also be pinned to the top or bottom of a group’s home page.',
                why: 'A validator and a head of model risk need different things first thing in the morning.',
            },
            {
                title: 'Add-ons switched on per client',
                text: 'Optional modules, such as the AI assistant, AI governance and the link to NIMBUS, are turned on or off for each client.',
                why: 'Clients pay for and approve different features. Hiding what they don’t use keeps the product simpler for them.',
            },
        ],
    },
];
