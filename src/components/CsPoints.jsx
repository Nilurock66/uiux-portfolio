// Grid of labelled points inside a case study section (goals, decisions, etc.)
const CsPoints = ({ items }) => (
    <div className="cs-points">
        {items.map((it) => (
            <div key={it.title} className="cs-point">
                <div className="cs-point-title">{it.title}</div>
                <div className="cs-point-text">{it.text}</div>
            </div>
        ))}
    </div>
);

export default CsPoints;
