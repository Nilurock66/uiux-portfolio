const steps = [
    {
        title: 'Frame',
        text: 'Sit in on client and stakeholder meetings, talk to users, and read the analytics until the team agrees on the one problem worth solving first.',
    },
    {
        title: 'Plan',
        text: 'Map scope, user flows and effort with PM and engineering, then turn it into a phased roadmap everyone can commit to.',
    },
    {
        title: 'Ship',
        text: 'Move from grayscale wireframes to high-fidelity prototypes, then QA the build against the design until it holds up.',
    },
    {
        title: 'Scale',
        text: 'Fold what worked into the design system, review the team’s work, and mentor designers so quality doesn’t depend on me.',
    },
];

const Approach = () => (
    <section id="approach" className="approach">
        <div className="wrap approach-inner">
            <div className="eyebrow">How I build from zero</div>
            <h2 className="approach-title">
                A repeatable path from an ambiguous brief to a product teams rely on.
            </h2>
            <div className="steps">
                {steps.map((s, i) => (
                    <div key={s.title} className="step">
                        <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
                        <div className="step-title">{s.title}</div>
                        <p className="step-text">{s.text}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Approach;
