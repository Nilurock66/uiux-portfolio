import portrait from '../assets/nilesh_portrait.png';
import { profile, testimonial } from '../data/site';

const rows = [
    {
        label: 'Mentoring',
        title: 'Growing interns and junior designers',
        text: 'Managed and mentored interns, and gave junior designers day-to-day design guidance and feedback.',
    },
    {
        label: 'Quality',
        title: 'Critiques and design reviews',
        text: 'Review other designers’ work before it ships, and QA implemented features against the spec.',
    },
    {
        label: 'Systems',
        title: 'Owning the design system',
        text: 'Manage and maintain the shared component library, plus the flows, IA and interaction specs teams build from.',
    },
    {
        label: 'Roadmap',
        title: 'A seat at the product table',
        text: 'Scope and sequence work with PMs and engineers, and join client meetings to bring their needs into the plan.',
    },
];

const Leadership = () => (
    <section id="leadership" className="wrap leadership">
        <div className="leadership-grid">
            <div>
                <div className="eyebrow">Leadership</div>
                <h2 className="leadership-title">
                    Good products come from teams that know why they’re building.
                </h2>
                <p className="leadership-text">
                    I’ve mentored interns and junior designers, run design reviews, and owned the
                    design system, while working as a partner to product managers and engineers on
                    what we build and in what order. My job is to give the team clarity, protect
                    their focus, and raise the quality bar.
                </p>
                <div className="leadership-photo">
                    <img src={portrait} alt={`Portrait of ${profile.name}`} loading="lazy" />
                </div>
            </div>

            <div>
                <div className="lead-rows">
                    {rows.map((r) => (
                        <div key={r.label} className="lead-row">
                            <div className="lead-row-label">{r.label}</div>
                            <div>
                                <div className="lead-row-title">{r.title}</div>
                                <p className="lead-row-text">{r.text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {testimonial && (
                    <figure className="quote">
                        <blockquote>“{testimonial.text}”</blockquote>
                        <figcaption>
                            {testimonial.name} · {testimonial.title}
                        </figcaption>
                    </figure>
                )}
            </div>
        </div>
    </section>
);

export default Leadership;
