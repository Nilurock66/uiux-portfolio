import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import CaseStudyLayout from '../components/CaseStudyLayout';
import Home from './Home';
import { vaultFeatures } from '../data/vaultFeatures';

// One page template for every MRM Vault feature deep dive (data/vaultFeatures.js).
const buildSections = (f) => {
    const sections = [
        {
            id: 'overview',
            title: 'In plain words',
            content: f.plain.map((t) => <p key={t}>{t}</p>),
        },
        {
            id: 'problem',
            title: 'The problem',
            content: (
                <>
                    {f.problem.map((t) => <p key={t}>{t}</p>)}
                    {f.whyItMatters && (
                        <p className="cs-why">
                            <strong>Why it matters.</strong> {f.whyItMatters}
                        </p>
                    )}
                </>
            ),
        },
        {
            id: 'decisions',
            title: 'Key design decisions',
            content: f.decisions.map((d, i) => (
                <div key={d.title}>
                    <h3>{i + 1}. {d.title}</h3>
                    <p>{d.text}</p>
                    <p className="cs-why">
                        <strong>Why:</strong> {d.why}
                    </p>
                </div>
            )),
        },
    ];

    if (f.results?.length) {
        sections.push({
            id: 'results',
            title: 'Results',
            content: (
                <table className="cs-table">
                    <thead>
                        <tr><th>Measure</th><th>Before</th><th>After</th><th>How measured</th></tr>
                    </thead>
                    <tbody>
                        {f.results.map((r) => (
                            <tr key={r.measure}>
                                <td>{r.measure}</td><td>{r.before}</td><td>{r.after}</td><td>{r.source}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ),
        });
    }

    if (f.next?.length) {
        sections.push({
            id: 'next',
            title: 'What comes next',
            content: <ul>{f.next.map((t) => <li key={t}>{t}</li>)}</ul>,
        });
    }

    sections.push({
        id: 'context',
        title: 'Where this fits',
        content: (
            <p>
                This feature is part of MRM Vault, the model governance platform I designed for banks.{' '}
                <Link to="/case-study/mrm-vault" className="text-link">Read the MRM Vault case study →</Link>
            </p>
        ),
    });

    return sections;
};

const buildMeta = (f) =>
    [
        { label: 'Product area', value: `MRM Vault, ${f.area}` },
        { label: 'Users', value: f.users },
        f.role && { label: 'Role', value: f.role },
        f.team && { label: 'Team', value: f.team },
        f.timeline && { label: 'Timeline', value: f.timeline },
    ].filter(Boolean);

const FeatureCaseStudy = () => {
    const { id } = useParams();
    const feature = vaultFeatures.find((f) => f.id === id);
    const sections = useMemo(() => (feature ? buildSections(feature) : []), [feature]);

    if (!feature) return <Home />;

    return (
        <CaseStudyLayout
            key={feature.id}
            projectId={feature.id}
            lede={feature.lede}
            meta={buildMeta(feature)}
            sections={sections}
        />
    );
};

export default FeatureCaseStudy;
