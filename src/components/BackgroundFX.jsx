// Fixed, slowly panning grid with three drifting blurred blobs.
// Motion is switched off under prefers-reduced-motion (see site.css).
const BackgroundFX = () => (
    <div className="bgfx" aria-hidden="true">
        <div className="bgfx-grid" />
        <div className="bgfx-blob bgfx-blob--a" />
        <div className="bgfx-blob bgfx-blob--b" />
        <div className="bgfx-blob bgfx-blob--c" />
    </div>
);

export default BackgroundFX;
