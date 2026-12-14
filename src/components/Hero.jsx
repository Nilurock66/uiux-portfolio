import { profile } from '../data/site';

const stats = [
    { label: 'Experience', value: '5+ years' },
    { label: 'Products', value: 'MRM Vault · Nimbus Uno' },
    { label: 'Mentoring', value: 'Interns & junior designers' },
    { label: 'Domains', value: 'Fintech · RegTech · OTT' },
];

const Hero = () => (
    <section id="top" className="wrap hero">
        <div className="hero-status">
            <span className="status-dot" />
            <span>{profile.status}</span>
        </div>
        <h1 className="hero-title">
            I take products from a blank page to market,{' '}
            <span className="accent">and build the teams that scale them.</span>
        </h1>
        <div className="hero-grid">
            <p className="hero-intro">
                UI/UX designer with five years in B2B enterprise and consumer products. At Solytics
                Partners I lead design for model-risk and compliance platforms used by financial
                institutions: framing messy problems, shaping the first version with product and
                engineering, and running the reviews and design system that keep quality up as the
                product grows. I bring the same rigour to consumer apps.
            </p>
            <dl className="stat-list">
                {stats.map((s) => (
                    <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd>{s.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

export default Hero;
