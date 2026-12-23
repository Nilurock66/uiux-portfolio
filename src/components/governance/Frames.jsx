// Concept UI frames for the governance case study.
// They render as a light enterprise product in both site themes, like a screenshot would,
// and always carry an "illustrative data" caption. All values come from data/governanceConcept.js.
import { inventoryRows, myWork, myWorkQueues, readiness, documents } from '../../data/governanceConcept';

const NAV = [
    ['Home'], ['My Work'], ['Inventory'], ['Documents'], ['Reports & Insights'], ['Bulk Operations'],
    null, ['Configuration'], ['Administration'],
];

export const EvidenceTag = ({ kind, children }) => (
    <span className={`gv-tag gv-tag--${kind}`}>{children}</span>
);

// Window chrome + product shell. `active` highlights a nav item.
export const Frame = ({ title, active, caption, children, wide }) => (
    <figure className={`gv-figure ${wide ? 'gv-figure--wide' : ''}`}>
        <div className="gv-scroll" tabIndex={0} role="group" aria-label={`Concept screen: ${title}`}>
            <div className="gv-frame">
                <div className="gv-chrome" aria-hidden="true">
                    <span /><span /><span />
                    <div className="gv-chrome-title">{title}</div>
                </div>
                <div className="gv-app">
                    <nav className="gv-rail" aria-hidden="true">
                        <div className="gv-rail-brand">Vault</div>
                        {NAV.map((n, i) =>
                            n ? (
                                <div key={n[0]} className={`gv-rail-item ${n[0] === active ? 'is-active' : ''}`}>{n[0]}</div>
                            ) : (
                                <div key={`sep${i}`} className="gv-rail-sep" />
                            )
                        )}
                    </nav>
                    <div className="gv-main">{children}</div>
                </div>
            </div>
        </div>
        <figcaption>
            <EvidenceTag kind="illustrative">Illustrative data</EvidenceTag> {caption}
        </figcaption>
    </figure>
);

const RISK_ICON = { High: '▲', Medium: '■', Low: '▼' };
const Risk = ({ level }) => (
    <span className={`gv-risk gv-risk--${level.toLowerCase()}`}>
        <span aria-hidden="true">{RISK_ICON[level]}</span> {level}
    </span>
);

const Stage = ({ children }) => <span className="gv-stage">{children}</span>;

const Callout = ({ n }) => <span className="gv-callout" aria-label={`Note ${n}`}>{n}</span>;

// ---------- My Work ----------
export const MyWorkFrame = () => (
    <Frame title="My Work" active="My Work" caption="My Work for Ananya Rao on 14 Sep 2026, 09:00 (snapshot A). Fictional organisation.">
        <div className="gv-page-head">
            <div>
                <div className="gv-crumb">Vault / My Work</div>
                <h4 className="gv-h">My Work <Callout n={1} /></h4>
            </div>
            <div className="gv-asof">As of 14 Sep 2026, 09:00</div>
        </div>
        <div className="gv-tabs" role="presentation">
            {myWorkQueues.map((q, i) => (
                <span key={q.label} className={`gv-tab ${i === 0 ? 'is-active' : ''}`}>
                    {q.label} <b>{q.count}</b>
                </span>
            ))}
            <Callout n={2} />
        </div>
        <div className="gv-toolbar">
            <span className="gv-chip">Due: next 14 days ✕</span>
            <span className="gv-chip">Priority: any</span>
            <span className="gv-search">Search tasks</span>
        </div>
        <table className="gv-table">
            <thead>
                <tr><th>Task</th><th>Record</th><th>Stage</th><th>Priority</th><th>Due</th><th>Status</th></tr>
            </thead>
            <tbody>
                {myWork.map((t) => (
                    <tr key={t.id}>
                        <td><span className="gv-link">{t.task}</span><span className="gv-sub">{t.id}</span></td>
                        <td>{t.record}</td>
                        <td><Stage>{t.stage}</Stage></td>
                        <td>{t.priority === 'High' ? <Risk level="High" /> : <Risk level="Medium" />}</td>
                        <td>{t.due}</td>
                        <td>{t.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        <div className="gv-foot-note"><Callout n={3} /> Opening a task lands on its record, with “Back to My Work” keeping these filters.</div>
    </Frame>
);

// ---------- Inventory ----------
export const InventoryFrame = () => (
    <Frame title="Models" active="Inventory" caption="6 of 248 fictional model records, snapshot A.">
        <div className="gv-page-head">
            <div>
                <div className="gv-crumb">Vault / Inventory / Models</div>
                <h4 className="gv-h">Models <span className="gv-count">248</span></h4>
            </div>
            <span className="gv-btn gv-btn--primary">Add model</span>
        </div>
        <div className="gv-toolbar">
            <span className="gv-seg-ctl"><b>All</b> · My records</span>
            <span className="gv-chip">View: Due within 30 days</span>
            <span className="gv-chip">Risk tier: any</span>
            <span className="gv-search">Search by name or ID</span>
        </div>
        <table className="gv-table">
            <thead>
                <tr><th>Model</th><th>Risk</th><th>Lifecycle stage</th><th>Record owner <Callout n={1} /></th><th>Current assignee</th><th>Review due</th></tr>
            </thead>
            <tbody>
                {inventoryRows.map((r) => (
                    <tr key={r.id} className={r.id === 'M-0248' ? 'is-focus' : undefined}>
                        <td><span className="gv-link">{r.name}</span><span className="gv-sub">{r.id} · {r.unit}</span></td>
                        <td><Risk level={r.risk} /></td>
                        <td><Stage>{r.stage}</Stage></td>
                        <td>{r.owner}</td>
                        <td>{r.assignee}</td>
                        <td>{r.overdue ? <span className="gv-overdue">⚠ {r.due} · overdue</span> : r.due}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        <div className="gv-foot-note"><Callout n={2} /> Risk tier, lifecycle stage and overdue state are three separate columns, each with text and its own shape.</div>
    </Frame>
);

// ---------- Readiness (three states of one component) ----------
const readyGates = readiness.blocked.map((g) =>
    g.ok ? g : { ...g, ok: true, detail: 'DOC-0918 v2 · Q-0614 satisfied' });

export const ReadinessPanel = ({ state }) => {
    if (state === 'done') {
        return (
            <div className="gv-panel gv-panel--done" role="group" aria-label="Transition receipt">
                <div className="gv-panel-status gv-ok">✓ Moved to Independent Validation</div>
                <dl className="gv-kv">
                    <div><dt>From → to</dt><dd>Owner Review → Independent Validation</dd></div>
                    <div><dt>Now assigned</dt><dd>Dev Mehta · Model Validation</dd></div>
                    <div><dt>New task</dt><dd>T-1842 Review validation evidence · due 18 Sep</dd></div>
                    <div><dt>Recorded</dt><dd>14 Sep 2026, 11:35 · Ananya Rao</dd></div>
                </dl>
                <div className="gv-panel-actions"><span className="gv-btn">View history</span></div>
            </div>
        );
    }
    const gates = state === 'blocked' ? readiness.blocked : readyGates;
    const met = gates.filter((g) => g.ok).length;
    return (
        <div className={`gv-panel gv-panel--${state}`} role="group" aria-label="Transition readiness">
            <div className="gv-panel-title">Submit for independent validation</div>
            <div className="gv-panel-sub">Owner Review → Independent Validation</div>
            <div className={`gv-panel-status ${state === 'blocked' ? 'gv-crit' : 'gv-ok'}`}>
                {state === 'blocked' ? '! 1 configured requirement not met' : '✓ All requirements met'}
                <span className="gv-meter" aria-label={`${met} of ${gates.length} met`}>
                    {gates.map((g) => <i key={g.gate} className={g.ok ? 'is-ok' : ''} />)}
                </span>
            </div>
            <ul className="gv-gates">
                {gates.map((g) => (
                    <li key={g.gate} className={g.ok ? 'is-ok' : 'is-block'}>
                        <span className="gv-gate-icon" aria-hidden="true">{g.ok ? '✓' : '!'}</span>
                        <span>
                            {g.gate}
                            <span className="gv-sub">{g.detail}</span>
                        </span>
                        {!g.ok && <span className="gv-link gv-fix">Open Q-0614</span>}
                    </li>
                ))}
            </ul>
            <div className="gv-next">
                <span className="gv-sub">Next responsible</span>
                Dev Mehta · Model Validation group
            </div>
            <div className="gv-panel-actions">
                <span className="gv-btn">Cancel</span>
                <span className={`gv-btn gv-btn--primary ${state === 'blocked' ? 'is-disabled' : ''}`}>Submit</span>
            </div>
        </div>
    );
};

// ---------- Record workspace (hero) ----------
export const RecordFrame = () => (
    <Frame wide title="M-0248 · Consumer Credit PD Model" active="Inventory" caption="Record workspace for M-0248 at snapshot A: owner review, one configured blocker. Fictional record.">
        <div className="gv-crumb">Vault / Inventory / Models / M-0248</div>
        <div className="gv-record-head">
            <div>
                <h4 className="gv-h">Consumer Credit PD Model <span className="gv-count">M-0248</span></h4>
                <div className="gv-record-meta">
                    <Stage>Owner Review</Stage>
                    <Risk level="High" />
                    <span>Credit Risk Model v3</span>
                    <span>Review due 22 Sep 2026</span>
                </div>
            </div>
            <div className="gv-record-actions">
                <span className="gv-btn">More</span>
                <span className="gv-btn gv-btn--primary">Check readiness <Callout n={1} /></span>
            </div>
        </div>
        <div className="gv-people">
            <div><span className="gv-sub">Record owner</span>Ananya Rao</div>
            <div><span className="gv-sub">Current assignee <Callout n={2} /></span>Ananya Rao</div>
            <div><span className="gv-sub">Validator</span>Dev Mehta</div>
            <div><span className="gv-sub">Approver</span>Meera Shah</div>
        </div>
        <div className="gv-tabs gv-tabs--record" role="presentation">
            {['Overview', 'Lifecycle', 'Issues & queries 1', 'Relationships', 'Documents 3', 'Collaboration', 'History'].map((t, i) => (
                <span key={t} className={`gv-tab ${i === 0 ? 'is-active' : ''}`}>{t}</span>
            ))}
        </div>
        <div className="gv-record-body">
            <div className="gv-sections">
                <section>
                    <h5>Model purpose</h5>
                    <dl className="gv-kv">
                        <div><dt>Objective</dt><dd>Estimate probability of default for consumer lending portfolio governance</dd></div>
                        <div><dt>Intended use</dt><dd>Credit risk assessment and portfolio oversight</dd></div>
                        <div><dt>Limitations</dt><dd>Only for the approved population and use context</dd></div>
                    </dl>
                </section>
                <section>
                    <h5>Evidence</h5>
                    <dl className="gv-kv">
                        {documents.map((d) => (
                            <div key={d.id}><dt>{d.id}</dt><dd>{d.name} · <b>{d.versionA ?? d.version}</b></dd></div>
                        ))}
                    </dl>
                </section>
            </div>
            <aside className="gv-side">
                <div className="gv-side-title">Next step <Callout n={3} /></div>
                <div className="gv-side-big">3 of 4 requirements met</div>
                <div className="gv-crit">! Q-0614 · Missing feature-stability evidence</div>
                <div className="gv-sub">High · assigned to Ananya Rao · due 16 Sep</div>
                <div className="gv-side-next"><span className="gv-sub">Then</span>Independent Validation · Dev Mehta</div>
            </aside>
        </div>
    </Frame>
);
