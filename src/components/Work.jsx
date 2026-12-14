import { Link } from 'react-router-dom';
import { b2bProjects, b2cProjects } from '../data/projects';
import ProjectMedia from './ProjectMedia';
import Chips from './Chips';

const B2BArticle = ({ project }) => (
    <article className="work-article">
        <ProjectMedia media={project.media} />
        <div>
            <Chips kind={project.kind} tags={project.tags} />
            <h3 className="work-title">{project.title}</h3>
            <p className="work-summary">{project.summary}</p>
            <div className="facts">
                {project.facts.map((f) => (
                    <div key={f.value}>
                        <div className="fact-value">{f.value}</div>
                        <div className="fact-label">{f.label}</div>
                    </div>
                ))}
            </div>
            {project.link && (
                <Link to={project.link} className="text-link">Read case study →</Link>
            )}
        </div>
    </article>
);

const ConsumerCard = ({ project, wide }) => {
    const body = (
        <>
            <Chips kind={project.kind} tags={project.tags} />
            <div className="consumer-title">{project.title}</div>
            <div className="consumer-summary">{project.summary}</div>
        </>
    );

    return (
        <Link to={project.link} className={`consumer-card ${wide ? 'consumer-card--wide' : ''}`}>
            <ProjectMedia media={project.media} ratio="16x10" />
            {wide ? <div className="consumer-card-body">{body}</div> : body}
        </Link>
    );
};

const Work = () => (
    <section id="work" className="wrap work">
        <div className="section-row section-row--strong">
            <h2 className="section-row-title">Selected work</h2>
            <span className="section-row-note">2021 — 2026</span>
        </div>

        <div className="work-list">
            {b2bProjects.map((p) => (
                <B2BArticle key={p.id} project={p} />
            ))}
        </div>

        {b2cProjects.length > 0 && (
            <div className="consumer">
                <div className="section-row section-row--soft">
                    <h3 className="section-row-title">Consumer work</h3>
                    <span className="section-row-note">Same process, different audience</span>
                </div>
                <div className="consumer-grid">
                    {b2cProjects.map((p) => (
                        <ConsumerCard key={p.id} project={p} wide={b2cProjects.length === 1} />
                    ))}
                </div>
            </div>
        )}
    </section>
);

export default Work;
