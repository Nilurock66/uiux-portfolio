import { useEffect, useRef } from 'react';

// Full-page background: 3D wireframe geometry drawn on a 2D canvas.
// - a geodesic sphere with two tilted orbit rings, slowly turning
// - small wireframe solids (cube, octahedron, tetrahedron) floating at different depths
// The pointer tilts the scene and scrolling turns the sphere and moves the solids (parallax).
// Lines nearer the viewer are stronger, so the shapes read as 3D. Colours come from the theme.
// Reduced motion: drawn once, without animation.

// ---------- Geometry ----------
const normalize = ([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
};

const edgesFromFaces = (faces) => {
    const seen = new Set();
    const edges = [];
    faces.forEach((f) => {
        for (let i = 0; i < f.length; i++) {
            const a = f[i];
            const b = f[(i + 1) % f.length];
            const key = a < b ? `${a}-${b}` : `${b}-${a}`;
            if (!seen.has(key)) {
                seen.add(key);
                edges.push([a, b]);
            }
        }
    });
    return edges;
};

// Icosahedron subdivided once: 42 points, 120 edges.
const geodesic = () => {
    const t = (1 + Math.sqrt(5)) / 2;
    const verts = [
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map(normalize);
    let faces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];
    const cache = new Map();
    const mid = (a, b) => {
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!cache.has(key)) {
            const [p, q] = [verts[a], verts[b]];
            verts.push(normalize([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]));
            cache.set(key, verts.length - 1);
        }
        return cache.get(key);
    };
    faces = faces.flatMap(([a, b, c]) => {
        const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
        return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]];
    });
    return { verts, edges: edgesFromFaces(faces) };
};

const cube = () => {
    const verts = [];
    for (let i = 0; i < 8; i++) verts.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1].map((v) => v * 0.62));
    const edges = [];
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
        const d = a ^ b;
        if (d === 1 || d === 2 || d === 4) edges.push([a, b]);
    }
    return { verts, edges };
};

const octahedron = () => ({
    verts: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
    edges: edgesFromFaces([[0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2], [1, 2, 5], [1, 5, 3], [1, 3, 4], [1, 4, 2]]),
});

const tetrahedron = () => ({
    verts: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((v) => normalize(v)),
    edges: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]],
});

const ring = (n = 120) => {
    const verts = [];
    const edges = [];
    for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        verts.push([Math.cos(a), 0, Math.sin(a)]);
        edges.push([i, (i + 1) % n]);
    }
    return { verts, edges };
};

// ---------- 3D maths ----------
const rotate = ([x, y, z], rx, ry, rz) => {
    let c = Math.cos(rx), s = Math.sin(rx);
    [y, z] = [y * c - z * s, y * s + z * c];
    c = Math.cos(ry); s = Math.sin(ry);
    [x, z] = [x * c + z * s, -x * s + z * c];
    c = Math.cos(rz); s = Math.sin(rz);
    [x, y] = [x * c - y * s, x * s + y * c];
    return [x, y, z];
};

const CAMERA = 4.2;
const project = ([x, y, z], cx, cy, size) => {
    const k = CAMERA / (CAMERA - z);
    return [cx + x * size * k, cy - y * size * k, z];
};

// z runs from -range (far) to +range (near); map it to 0..1
const depth = (z, range) => Math.min(1, Math.max(0, (z + range) / (2 * range)));

const drawMesh = (ctx, pts, edges, colour, lo, hi, range, width) => {
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    edges.forEach(([a, b]) => {
        const p = pts[a], q = pts[b];
        ctx.globalAlpha = lo + (hi - lo) * depth((p[2] + q[2]) / 2, range);
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
        ctx.stroke();
    });
};

// ---------- Scene ----------
const SPHERE = geodesic();
const RING = ring();
const SOLIDS = [
    { mesh: cube(), x: 0.08, y: 0.24, size: 34, depth: 0.9, spin: [0.21, 0.33, 0.05] },
    { mesh: octahedron(), x: 0.3, y: 0.86, size: 30, depth: 0.6, spin: [0.17, -0.27, 0.11] },
    { mesh: tetrahedron(), x: 0.47, y: 0.12, size: 22, depth: 0.4, spin: [-0.31, 0.19, 0.07] },
    { mesh: cube(), x: 0.93, y: 0.78, size: 26, depth: 0.5, spin: [-0.12, 0.29, -0.09] },
    { mesh: octahedron(), x: 0.16, y: 0.62, size: 18, depth: 0.3, spin: [0.26, 0.14, -0.2] },
    { mesh: tetrahedron(), x: 0.7, y: 0.95, size: 30, depth: 0.8, spin: [0.14, -0.22, 0.16] },
];

const readTheme = () => {
    const css = getComputedStyle(document.documentElement);
    return {
        accent: css.getPropertyValue('--accent').trim() || '#c2410c',
        ink: css.getPropertyValue('--muted2').trim() || '#6f6a62',
        dark: document.documentElement.dataset.theme === 'dark',
    };
};

const BackgroundFX = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        let theme = readTheme();
        let w = 0, h = 0;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
        const onMove = (e) => {
            pointer.tx = e.clientX / w - 0.5;
            pointer.ty = e.clientY / h - 0.5;
        };

        let raf = 0;
        let time = 0;
        let last = performance.now();
        let scroll = window.scrollY;

        const render = () => {
            const { accent, ink, dark } = theme;
            const strength = dark ? 1 : 0.8;
            const narrow = w < 760;
            ctx.clearRect(0, 0, w, h);
            ctx.lineCap = 'round';

            const tiltX = pointer.y * 0.35;
            const tiltY = pointer.x * 0.45;

            // Sphere and rings: upper right on wide screens, centred and quieter on narrow ones.
            const size = Math.min(w, h) * (narrow ? 0.34 : 0.3);
            const cx = narrow ? w * 0.62 : w * 0.74;
            const cy = h * 0.42;
            const ry = time * 0.08 + scroll * 0.0012 + tiltY;
            const rx = -0.35 + tiltX;
            const fade = (narrow ? 0.55 : 1) * strength;

            const ringTilts = [[1.15, 0.4], [1.9, -0.55]];
            ringTilts.forEach(([tx, tz], i) => {
                const r = 1.5 + i * 0.22;
                const pts = RING.verts.map((v) =>
                    project(rotate(rotate(v.map((c) => c * r), tx, time * (0.05 + i * 0.03), tz), rx, ry * 0.4, 0), cx, cy, size));
                drawMesh(ctx, pts, RING.edges, ink, 0.05 * fade, 0.35 * fade, r, 1);
                // a small marker travelling along each ring
                const a = time * (0.35 - i * 0.12) + i * 2;
                const m = project(rotate(rotate([Math.cos(a) * r, 0, Math.sin(a) * r], tx, time * (0.05 + i * 0.03), tz), rx, ry * 0.4, 0), cx, cy, size);
                ctx.globalAlpha = (0.25 + 0.6 * depth(m[2], r)) * fade;
                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.arc(m[0], m[1], 2 + 2 * depth(m[2], r), 0, Math.PI * 2);
                ctx.fill();
            });

            const spherePts = SPHERE.verts.map((v) => project(rotate(v, rx, ry, 0.2), cx, cy, size));
            drawMesh(ctx, spherePts, SPHERE.edges, accent, 0.06 * fade, 0.55 * fade, 1, 1.1);
            ctx.fillStyle = accent;
            spherePts.forEach((p) => {
                const d = depth(p[2], 1);
                ctx.globalAlpha = (0.05 + 0.6 * d * d) * fade;
                ctx.beginPath();
                ctx.arc(p[0], p[1], 0.8 + 1.6 * d, 0, Math.PI * 2);
                ctx.fill();
            });

            // Floating solids: nearer ones move more with the pointer and with scroll.
            SOLIDS.forEach((s) => {
                const span = h + 160;
                const y = ((((s.y * h - scroll * s.depth * 0.35) % span) + span) % span) - 80;
                const x = s.x * w - pointer.x * 40 * s.depth;
                const scale = s.size * (0.7 + s.depth * 0.6) * (narrow ? 0.8 : 1);
                const pts = s.mesh.verts.map((v) =>
                    project(rotate(v, time * s.spin[0] + tiltX, time * s.spin[1] + tiltY, time * s.spin[2]), x, y - pointer.y * 30 * s.depth, scale));
                drawMesh(ctx, pts, s.mesh.edges, ink, 0.12 * strength, (0.25 + 0.3 * s.depth) * strength, 1, 1);
            });

            ctx.globalAlpha = 1;
        };

        const frame = (now) => {
            time += Math.min(now - last, 50) / 1000;
            last = now;
            pointer.x += (pointer.tx - pointer.x) * 0.05;
            pointer.y += (pointer.ty - pointer.y) * 0.05;
            scroll += (window.scrollY - scroll) * 0.12;
            render();
            if (!reduce.matches && !document.hidden) raf = requestAnimationFrame(frame);
        };

        const start = () => {
            cancelAnimationFrame(raf);
            last = performance.now();
            if (reduce.matches) {
                scroll = window.scrollY;
                render();
            } else {
                raf = requestAnimationFrame(frame);
            }
        };

        const themeObserver = new MutationObserver(() => {
            theme = readTheme();
            if (reduce.matches) render();
        });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

        const onResize = () => {
            resize();
            render();
        };
        const onVisible = () => {
            if (!document.hidden) start();
        };

        window.addEventListener('resize', onResize);
        window.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('visibilitychange', onVisible);
        reduce.addEventListener('change', start);
        start();

        return () => {
            cancelAnimationFrame(raf);
            themeObserver.disconnect();
            window.removeEventListener('resize', onResize);
            window.removeEventListener('pointermove', onMove);
            document.removeEventListener('visibilitychange', onVisible);
            reduce.removeEventListener('change', start);
        };
    }, []);

    return (
        <div className="bgfx" aria-hidden="true">
            <canvas ref={canvasRef} className="bgfx-canvas" />
        </div>
    );
};

export default BackgroundFX;
