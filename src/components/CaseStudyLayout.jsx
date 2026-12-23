import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, nextCaseStudy } from '../data/projects';
import Chips from './Chips';
import ProjectMedia from './ProjectMedia';
import '../styles/CaseStudyLayout.css';

/**
 * Shared case study page.
 * - projectId: id from data/projects.js (title, tags, hero media, next link)
 * - lede: one-paragraph summary under the title
 * - meta: [{ label, value }] shown as the stat list
 * - sections: [{ id, title, content }] rendered in order, listed in the sticky contents
 * - hero: optional node shown instead of the project's hero image
 * - className: optional extra class on the page, for page-specific styles
 */
const CaseStudyLayout = ({ projectId, lede, meta = [], sections = [], heroMedia, hero, className }) => {
    const project = projects.find((p) => p.id === projectId);
    const next = nextCaseStudy(projectId);
    const [active, setActive] = useState(sections[0]?.id);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
        );
        sections.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [sections]);

    const goTo = (e, id) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setActive(id);
    };

    return (
        <article className={className ? `cs ${className}` : 'cs'}>
            <header className="wrap cs-hero">
                <Link to="/#work" className="cs-back">← All work</Link>
                <Chips kind={project.kind} tags={project.tags} />
                <h1 className="cs-title">{project.title}</h1>
                {lede && <p className="cs-lede">{lede}</p>}
                {meta.length > 0 && (
                    <dl className="stat-list cs-meta">
                        {meta.map((m) => (
                            <div key={m.label}>
                                <dt>{m.label}</dt>
                                <dd>{m.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                <div className="cs-hero-media">
                    {hero ?? <ProjectMedia media={heroMedia ?? project.media} ratio="16x10" />}
                </div>
            </header>

            <div className="wrap cs-body">
                <aside className="cs-toc" aria-label="Contents">
                    <div className="eyebrow">Contents</div>
                    <ol>
                        {sections.map((s) => (
                            <li key={s.id}>
                                <a
                                    href={`#${s.id}`}
                                    className={active === s.id ? 'is-active' : undefined}
                                    onClick={(e) => goTo(e, s.id)}
                                >
                                    {s.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </aside>

                <div className="cs-content">
                    {sections.map((s) => (
                        <section key={s.id} id={s.id} className="cs-section">
                            <h2 className="cs-section-title">{s.title}</h2>
                            <div className="cs-prose">{s.content}</div>
                        </section>
                    ))}
                </div>
            </div>

            {next && next.id !== projectId && (
                <nav className="wrap cs-next" aria-label="Next case study">
                    <div className="eyebrow">Next case study</div>
                    <Link to={next.link} className="cs-next-link">
                        {next.title} →
                    </Link>
                </nav>
            )}
        </article>
    );
};

export default CaseStudyLayout;
