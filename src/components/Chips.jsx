// B2B chips are ink-filled, B2C chips use the accent; extra tags are outlined.
const Chips = ({ kind, tags = [] }) => (
    <div className="chips">
        <span className={`chip ${kind === 'b2b' ? 'chip--ink' : 'chip--accent'}`}>
            {kind.toUpperCase()}
        </span>
        {tags.map((t) => (
            <span key={t} className="chip">{t}</span>
        ))}
    </div>
);

export default Chips;
