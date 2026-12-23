// Card art for the governance concept on the home page: the readiness check, the idea the
// concept is built around. Decorative; ProjectMedia gives the container its accessible label.
const GATES = [
    ['Required fields complete', true],
    ['Owner assigned', true],
    ['Methodology document', true],
    ['Feature-stability evidence', false],
];

const ConceptTeaser = () => (
    <div className="teaser" aria-hidden="true">
        <div className="teaser-card">
            <div className="teaser-kicker">M-0248 · Owner Review</div>
            <div className="teaser-title">Submit for independent validation</div>
            <div className="teaser-status">
                <span>3 of 4 requirements met</span>
                <span className="teaser-meter">
                    {GATES.map(([g, ok]) => <i key={g} className={ok ? 'is-ok' : ''} />)}
                </span>
            </div>
            <ul>
                {GATES.map(([g, ok]) => (
                    <li key={g} className={ok ? 'is-ok' : 'is-block'}>
                        <b>{ok ? '✓' : '!'}</b>
                        {g}
                    </li>
                ))}
            </ul>
            <div className="teaser-next">Next: Dev Mehta · Model Validation</div>
        </div>
    </div>
);

export default ConceptTeaser;
