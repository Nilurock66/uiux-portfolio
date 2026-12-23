// Image frame used by project cards and case study heroes.
// media.type: 'shot' (product screenshot), 'logo' (logo on a brand panel), 'concept' (a drawn
// concept teaser, see ConceptTeaser) or 'placeholder'.
import ConceptTeaser from './governance/ConceptTeaser';

const ProjectMedia = ({ media, ratio = '4x3' }) => {
    const cls = `media media--${ratio}`;

    if (media?.type === 'shot') {
        return (
            <div className={cls}>
                <img className="media-shot" src={media.src} alt={media.alt} loading="lazy" />
            </div>
        );
    }

    if (media?.type === 'logo') {
        return (
            <div className={`${cls} media--brand`} style={{ background: media.bg }}>
                <img className="media-logo" src={media.src} alt={media.alt} loading="lazy" />
            </div>
        );
    }

    if (media?.type === 'concept') {
        return (
            <div className={`${cls} media--concept`} role="img" aria-label={media.alt}>
                <ConceptTeaser />
            </div>
        );
    }

    return (
        <div className={cls} aria-hidden="true">
            {media?.label}
        </div>
    );
};

export default ProjectMedia;
