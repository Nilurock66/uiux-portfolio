// Small, dependency-free charts for the governance case study (fictional portfolio data).
// Rules followed: one baseline, thin bars (≤ 24px) with a 4px rounded data end, 2px surface gaps
// between stacked segments, direct value labels, a hover/focus tooltip on every mark, a table view,
// and status shown with an icon + label, never colour alone. Colours live in Governance.css.
import { kpis, stageCounts, riskByStage, bulk } from '../../data/governanceConcept';

const TableView = ({ caption, head, rows }) => (
    <details className="gv-tableview">
        <summary>Show as table</summary>
        <table className="cs-table">
            <caption className="visually-hidden">{caption}</caption>
            <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
    </details>
);

export const KpiStrip = () => (
    <dl className="gv-kpis">
        {kpis.map((k) => (
            <div key={k.label}>
                <dt>{k.label}</dt>
                <dd>{k.value}</dd>
                <dd className="gv-kpi-note">{k.note}</dd>
            </div>
        ))}
    </dl>
);

// Lifecycle distribution: a point-in-time stock, so bars rather than a funnel.
export const StageBars = () => {
    const max = Math.max(...stageCounts.map((s) => s.count));
    const total = stageCounts.reduce((a, s) => a + s.count, 0);
    return (
        <figure className="gv-chart">
            <figcaption className="gv-chart-title">Models by lifecycle stage <span>n = {total}</span></figcaption>
            <div className="gv-hbars">
                {stageCounts.map((s) => {
                    const pct = ((s.count / total) * 100).toFixed(1);
                    return (
                        <div key={s.stage} className="gv-hbar-row">
                            <span className="gv-hbar-label">{s.stage}</span>
                            <span className="gv-hbar-track">
                                <span
                                    className="gv-hbar gv-tip"
                                    style={{ '--f': s.count / max }}
                                    tabIndex={0}
                                    data-tip={`${s.stage}: ${s.count} models (${pct}%)`}
                                    aria-label={`${s.stage}: ${s.count} models, ${pct}%`}
                                />
                                <span className="gv-hbar-value">{s.count}</span>
                            </span>
                        </div>
                    );
                })}
            </div>
            <TableView
                caption="Models by lifecycle stage"
                head={['Stage', 'Models', 'Share']}
                rows={stageCounts.map((s) => [s.stage, s.count, `${((s.count / total) * 100).toFixed(1)}%`])}
            />
        </figure>
    );
};

// Risk tier is ordinal, so it uses one hue stepped dark → light (High → Low).
const TIERS = [['high', 'High'], ['medium', 'Medium'], ['low', 'Low']];

export const RiskStack = () => {
    const max = Math.max(...riskByStage.map((r) => r.high + r.medium + r.low));
    return (
        <figure className="gv-chart">
            <figcaption className="gv-chart-title">Risk tier within each stage</figcaption>
            <div className="gv-legend" aria-hidden="true">
                {TIERS.map(([k, l]) => <span key={k}><i className={`gv-sw gv-sw--${k}`} />{l}</span>)}
            </div>
            <div className="gv-hbars">
                {riskByStage.map((r) => {
                    const total = r.high + r.medium + r.low;
                    return (
                        <div key={r.stage} className="gv-hbar-row">
                            <span className="gv-hbar-label">{r.stage}</span>
                            <span className="gv-hbar-track">
                                <span className="gv-stack" style={{ '--f': total / max }}>
                                    {TIERS.map(([k, l]) => (
                                        <span
                                            key={k}
                                            className={`gv-seg gv-seg--${k} gv-tip`}
                                            style={{ flexGrow: r[k] }}
                                            tabIndex={0}
                                            data-tip={`${r.stage} · ${l}: ${r[k]} of ${total}`}
                                            aria-label={`${r.stage}, ${l} risk: ${r[k]} of ${total}`}
                                        />
                                    ))}
                                </span>
                                <span className="gv-hbar-value">{total}</span>
                            </span>
                        </div>
                    );
                })}
            </div>
            <TableView
                caption="Risk tier by lifecycle stage"
                head={['Stage', 'High', 'Medium', 'Low', 'Total']}
                rows={riskByStage.map((r) => [r.stage, r.high, r.medium, r.low, r.high + r.medium + r.low])}
            />
        </figure>
    );
};

// Validation and execution are two different events; they get two separate bars.
const ResultBar = ({ title, passed, failed, passLabel, failLabel }) => {
    const total = passed + failed;
    return (
        <div className="gv-result">
            <div className="gv-result-head">
                <span>{title}</span>
                <span className="gv-sub">{total} rows</span>
            </div>
            <div className="gv-stack gv-stack--full">
                <span className="gv-seg gv-seg--good gv-tip" style={{ flexGrow: passed }} tabIndex={0}
                    data-tip={`${passLabel}: ${passed} of ${total}`} aria-label={`${passLabel}: ${passed} of ${total}`} />
                <span className="gv-seg gv-seg--bad gv-tip" style={{ flexGrow: failed }} tabIndex={0}
                    data-tip={`${failLabel}: ${failed} of ${total}`} aria-label={`${failLabel}: ${failed} of ${total}`} />
            </div>
            <div className="gv-result-labels">
                <span><span className="gv-ok" aria-hidden="true">✓</span> {passed} {passLabel.toLowerCase()}</span>
                <span><span className="gv-crit" aria-hidden="true">✕</span> {failed} {failLabel.toLowerCase()}</span>
            </div>
        </div>
    );
};

export const BulkResults = () => (
    <figure className="gv-chart">
        <figcaption className="gv-chart-title">{bulk.id} · bulk update of {bulk.rows} model records</figcaption>
        <ResultBar title="1 · Validation (before anything changes)" passed={bulk.validation.passed} failed={bulk.validation.failed}
            passLabel="Passed" failLabel="Need correction" />
        <ResultBar title="2 · Execution (after 12 rows were corrected)" passed={bulk.execution.passed} failed={bulk.execution.failed}
            passLabel="Updated" failLabel="Failed" />
        <TableView
            caption="Validation errors by primary reason"
            head={['Validation error (primary reason)', 'Rows']}
            rows={bulk.reasons}
        />
    </figure>
);
