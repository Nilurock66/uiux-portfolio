import { profile } from '../data/site';

const Contact = () => (
    <section id="contact" className="contact">
        <div className="wrap contact-inner">
            <h2 className="contact-title">Let’s build the next one.</h2>
            <div className="contact-actions">
                <a href={`mailto:${profile.email}`} className="btn btn--primary">{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn">LinkedIn</a>
                <a href={profile.resume} download className="btn">Download résumé</a>
            </div>
            <footer className="site-footer">
                <span>© {new Date().getFullYear()} {profile.name}</span>
                <span className="mono">{profile.location} · Open to remote</span>
            </footer>
        </div>
    </section>
);

export default Contact;
