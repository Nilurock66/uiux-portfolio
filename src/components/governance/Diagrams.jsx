// Diagrams for the governance case study, built in HTML so they stay readable,
// themeable and accessible (each is a list underneath, not a picture of one).
import { currentNav, targetNav, lifecycle, storyboard, snapshots } from '../../data/governanceConcept';

export const IaCompare = () => (
    <div className="gv-ia">
        <div className="gv-ia-col">
            <div className="gv-ia-head">
                <span className="gv-tag gv-tag--documented">Documented</span> Current structure
            </div>
            <ul className="gv-tree">
                {currentNav.map((n) => (
                    <li key={n.name}>
                        <span className={n.children.length > 3 ? 'gv-tree-hot' : undefined}>{n.name}</span>
                        {n.children.length > 0 && (
                            <ul>
                                {n.children.map((c) => <li key={c}>{c}</li>)}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </div>
        <div className="gv-ia-arrow" aria-hidden="true">→</div>
        <div className="gv-ia-col">
            <div className="gv-ia-head">
                <span className="gv-tag gv-tag--proposal">Design proposal</span> Organised by intent
            </div>
            <ol className="gv-nav-target">
                {targetNav.map((n, i) => (
                    <li key={n.name} className={n.group === 'admin' && targetNav[i - 1]?.group === 'work' ? 'is-split' : undefined}>
                        <b>{n.name}</b>
                        <span>{n.question}</span>
                    </li>
                ))}
            </ol>
            <p className="gv-note">Configuration and Administration sit apart and appear only for people with access.</p>
        </div>
    </div>
);

export const LifecycleDiagram = () => (
    <div className="gv-lifecycle" role="group" aria-label="Illustrative lifecycle">
        <ol className="gv-lc-main">
            {lifecycle.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <ul className="gv-lc-branches">
            <li><b>Request changes</b> from Independent Validation or Approval Review returns the record to Owner Review.</li>
            <li><b>Periodic review</b> or a <b>change request</b> sends an active model back to validation.</li>
            <li><b>Retire</b> moves it to Retired / Archived, where configured.</li>
        </ul>
        <p className="gv-note">Illustrative. Stage names, gates and routes are defined by each organisation’s administrators, which is why the design never assumes a fixed, linear progress bar.</p>
    </div>
);

export const Swimlanes = () => (
    <div className="gv-lanes">
        {storyboard.map((lane) => (
            <div key={lane.actor} className="gv-lane">
                <div className="gv-lane-head">
                    <span className="gv-lane-role">{lane.actor}</span>
                    <span className="gv-lane-name">{lane.name}</span>
                </div>
                <ol className="gv-lane-steps">
                    {lane.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
            </div>
        ))}
    </div>
);

export const SnapshotStrip = () => (
    <ol className="gv-snapshots">
        {snapshots.map((s) => (
            <li key={s.id}>
                <span className="gv-snap-id">{s.id}</span>
                <span className="gv-snap-time">{s.time}</span>
                <span className="gv-snap-stage">{s.stage}</span>
                <span className="gv-snap-note">{s.note}</span>
            </li>
        ))}
    </ol>
);

const DEP_COLUMNS = [
    { title: 'Definitions', who: 'Admins', items: ['Entity types', 'Attribute library', 'Users and groups', 'Rules and approvals'] },
    { title: 'Building blocks', who: 'Admins', items: ['Entity template', 'Workflow: states and transitions', 'Team roles and routing', 'Permissions'] },
    { title: 'Released', who: 'Admins', items: ['Published template version', 'Compiled workflow'] },
    { title: 'Daily work', who: 'Everyone', items: ['Governed record', 'Assignments and tasks', 'Issues and evidence', 'History'] },
];

export const DependencyMap = () => (
    <div className="gv-deps" role="group" aria-label="Configuration dependency map">
        {DEP_COLUMNS.map((c, i) => (
            <div key={c.title} className={`gv-dep-col ${i === DEP_COLUMNS.length - 1 ? 'is-work' : ''}`}>
                <div className="gv-dep-head">
                    <b>{c.title}</b>
                    <span>{c.who}</span>
                </div>
                <ul>
                    {c.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                {i < DEP_COLUMNS.length - 1 && <span className="gv-dep-arrow" aria-hidden="true">→</span>}
            </div>
        ))}
    </div>
);
