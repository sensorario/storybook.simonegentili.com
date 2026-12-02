import React from 'react';
import './Icon.css';

// A small, hand-authored line-icon set (24x24, stroke-based, currentColor)
// shared across every app that consumes this library, so a toolbar built
// from these always looks consistent regardless of which app renders it.
// Add new names here rather than inlining one-off SVGs in a consuming app.
// Solid single-path icons (app icons, PDF-safe) live in Logo, not here.
export type IconName =
    | 'menu'
    | 'layout'
    | 'edit'
    | 'help-circle'
    | 'check'
    | 'x'
    | 'file-plus'
    | 'link'
    | 'share-2'
    | 'download'
    | 'book'
    | 'book-closed'
    | 'printer'
    | 'eye'
    | 'columns'
    | 'sidebar-left'
    | 'sidebar-right'
    | 'play'
    | 'pause'
    | 'volume-2'
    | 'tech-node'
    | 'tech-go'
    | 'tech-php'
    | 'grid'
    | 'lock'
    | 'list-check'
    | 'bug'
    | 'credit-card'
    | 'sparkle'
    | 'settings'
    | 'users'
    | 'arrow-curved'
    | 'plus'
    | 'zoom-in'
    | 'grip-vertical'
    | 'books'
    | 'zap'
    | 'wrench'
    | 'file-text'
    | 'target'
    | 'trophy'
    | 'home'
    | 'pill'
    | 'brain'
    | 'puzzle'
    | 'broom'
    | 'handshake'
    | 'stethoscope'
    | 'notebook'
    | 'dice'
    | 'feather';

const ICON_PATHS: Record<IconName, React.ReactNode> = {
    menu: (
        <>
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
        </>
    ),
    layout: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="9" x2="9" y2="21" />
        </>
    ),
    edit: (
        <>
            <path d="M4 20l1-4L16 5l3 3L8 19l-4 1z" />
            <line x1="14" y1="7" x2="17" y2="10" />
        </>
    ),
    'help-circle': (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4" />
            <line x1="12" y1="17" x2="12" y2="17.01" />
        </>
    ),
    check: <polyline points="4 12 9 17 20 6" />,
    x: (
        <>
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
        </>
    ),
    'file-plus': (
        <>
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <polyline points="14 3 14 8 19 8" />
            <line x1="12" y1="12" x2="12" y2="17" />
            <line x1="9.5" y1="14.5" x2="14.5" y2="14.5" />
        </>
    ),
    link: (
        <>
            <path d="M9 15l6-6" />
            <path d="M8 13.5 5.5 16a3 3 0 0 0 4.24 4.24l2.5-2.5" />
            <path d="M16 10.5 18.5 8a3 3 0 0 0-4.24-4.24l-2.5 2.5" />
        </>
    ),
    'share-2': (
        <>
            <circle cx="6" cy="12" r="2.4" />
            <circle cx="18" cy="6" r="2.4" />
            <circle cx="18" cy="18" r="2.4" />
            <line x1="8.2" y1="10.8" x2="15.8" y2="7.2" />
            <line x1="8.2" y1="13.2" x2="15.8" y2="16.8" />
        </>
    ),
    download: (
        <>
            <path d="M12 3v12" />
            <polyline points="7 11 12 16 17 11" />
            <path d="M5 19h14" />
        </>
    ),
    book: (
        <>
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5z" />
            <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5z" />
        </>
    ),
    'book-closed': (
        <>
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M10 2v7l2-1.5L14 9V2" />
        </>
    ),
    printer: (
        <>
            <path d="M6 9V3h12v6" />
            <rect x="4" y="9" width="16" height="8" rx="1.5" />
            <path d="M6 17v4h12v-4" />
        </>
    ),
    eye: (
        <>
            <path d="M2 12c2.5-5 7-8 10-8s7.5 3 10 8c-2.5 5-7 8-10 8s-7.5-3-10-8z" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),
    columns: (
        <>
            <rect x="3" y="4" width="8" height="16" rx="1.5" />
            <rect x="13" y="4" width="8" height="16" rx="1.5" />
        </>
    ),
    // A single frame with one side filled solid, not two independent
    // outlined rects like `columns` above - `columns` says "this layout has
    // two columns", these say "*this specific side* is the one that
    // toggles", the same "frame + filled side" pictogram VS Code's own
    // Toggle Primary/Secondary Side Bar commands use. The filled rect
    // breaks from every other icon's stroke-only look on purpose (fill
    // instead of stroke, explicit stroke="none" so it doesn't inherit the
    // outer <svg>'s own stroke) - no other shape here needs to read as
    // "solid" rather than "outlined".
    'sidebar-left': (
        <>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <rect x="4" y="5" width="6" height="14" rx="1" fill="currentColor" stroke="none" />
        </>
    ),
    'sidebar-right': (
        <>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <rect x="14" y="5" width="6" height="14" rx="1" fill="currentColor" stroke="none" />
        </>
    ),
    play: <polygon points="5 3 19 12 5 21 5 3" />,
    pause: (
        <>
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
        </>
    ),
    'volume-2': (
        <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
    ),
    'tech-node': <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" />,
    'tech-go': <polygon points="12,3 21,12 12,21 3,12" />,
    'tech-php': (
        <>
            <path d="M9 4c-1.5 0-2.5 1-2.5 2.5v3c0 1-.5 1.5-1.5 2.5 1 1 1.5 1.5 1.5 2.5v3c0 1.5 1 2.5 2.5 2.5" />
            <path d="M15 4c1.5 0 2.5 1 2.5 2.5v3c0 1 .5 1.5 1.5 2.5-1 1-1.5 1.5-1.5 2.5v3c0 1.5-1 2.5-2.5 2.5" />
        </>
    ),
    // Google-style app launcher: a 3x3 grid of solid dots.
    grid: (
        <g fill="currentColor" stroke="none">
            {[5, 12, 19].flatMap((y) =>
                [5, 12, 19].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />)
            )}
        </g>
    ),
    lock: (
        <>
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </>
    ),
    // To-do list: a tick in front of each row.
    'list-check': (
        <>
            <polyline points="3 6 4.5 7.5 7 5" />
            <polyline points="3 12 4.5 13.5 7 11" />
            <polyline points="3 18 4.5 19.5 7 17" />
            <line x1="11" y1="6" x2="21" y2="6" />
            <line x1="11" y1="12" x2="21" y2="12" />
            <line x1="11" y1="18" x2="21" y2="18" />
        </>
    ),
    bug: (
        <>
            <path d="M9 7.5a3 3 0 0 1 6 0" />
            <rect x="7" y="8" width="10" height="12" rx="5" />
            <line x1="12" y1="11" x2="12" y2="20" />
            <line x1="9.5" y1="5" x2="8" y2="3" />
            <line x1="14.5" y1="5" x2="16" y2="3" />
            <line x1="3" y1="14" x2="7" y2="14" />
            <line x1="17" y1="14" x2="21" y2="14" />
            <line x1="4" y1="9" x2="7.3" y2="10.5" />
            <line x1="20" y1="9" x2="16.7" y2="10.5" />
            <line x1="4" y1="19" x2="7.5" y2="17.5" />
            <line x1="20" y1="19" x2="16.5" y2="17.5" />
        </>
    ),
    'credit-card': (
        <>
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <line x1="2" y1="10" x2="22" y2="10" />
            <line x1="6" y1="15" x2="10" y2="15" />
        </>
    ),
    sparkle: <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" />,
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <circle cx="12" cy="12" r="6.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const a = (deg * Math.PI) / 180;
                return (
                    <line
                        key={deg}
                        x1={12 + Math.cos(a) * 6.5}
                        y1={12 + Math.sin(a) * 6.5}
                        x2={12 + Math.cos(a) * 9.5}
                        y2={12 + Math.sin(a) * 9.5}
                    />
                );
            })}
        </>
    ),
    users: (
        <>
            <circle cx="9" cy="8" r="3.5" />
            <path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1" />
            <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" />
            <path d="M18 14.2a5 5 0 0 1 3 4.8v1" />
        </>
    ),
    // Hand-drawn hint arrow, curving from top-right down to the left.
    'arrow-curved': (
        <>
            <path d="M21 5C15 3 11 15 4 13" />
            <polyline points="8.5 9.5 4 13 7.5 17" />
        </>
    ),
    plus: (
        <>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
        </>
    ),
    'zoom-in': (
        <>
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16" y2="16" />
            <line x1="11" y1="8" x2="11" y2="14" />
            <line x1="8" y1="11" x2="14" y2="11" />
        </>
    ),
    // Drag handle: two columns of solid dots.
    'grip-vertical': (
        <g fill="currentColor" stroke="none">
            {[5, 12, 19].flatMap((y) =>
                [9, 15].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />)
            )}
        </g>
    ),
    // Two books on a shelf, the second one leaning on the first.
    books: (
        <>
            <rect x="3" y="4" width="6.5" height="17" rx="1" />
            <line x1="3" y1="8" x2="9.5" y2="8" />
            <line x1="5.5" y1="11" x2="7" y2="11" />
            <g transform="rotate(-14 13.5 21)">
                <rect x="13.5" y="6" width="6.5" height="15" rx="1" />
                <line x1="13.5" y1="10" x2="20" y2="10" />
                <line x1="16" y1="13" x2="17.5" y2="13" />
            </g>
            <line x1="2" y1="21" x2="22" y2="21" />
        </>
    ),
    zap: <path d="M14 3 5 13.5h6L10 21l9-10.5h-6z" />,
    // Open-end wrench drawn upright, then turned so the head points top-right.
    wrench: (
        <g transform="rotate(45 12 12)">
            <path d="M10.6 2.75V5H13.4V2.75H15.1A4.5 4.5 0 0 1 13.3 10.31V20.2A1.3 1.3 0 0 1 10.7 20.2V10.31A4.5 4.5 0 0 1 8.9 2.75Z" />
        </g>
    ),
    'file-text': (
        <>
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <polyline points="14 3 14 8 19 8" />
            <line x1="9" y1="9" x2="11" y2="9" />
            <line x1="9" y1="13" x2="15" y2="13" />
            <line x1="9" y1="17" x2="15" y2="17" />
        </>
    ),
    // Three rings: something to aim at (quadrato's goal task type).
    target: (
        <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5.5" />
            <circle cx="12" cy="12" r="2" />
        </>
    ),
    // A cup with two handles on a stem and a base: a goal reached.
    trophy: (
        <>
            <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
            <path d="M7 6H4.5v1a3.5 3.5 0 0 0 3.3 3.5" />
            <path d="M17 6h2.5v1a3.5 3.5 0 0 1-3.3 3.5" />
            <line x1="12" y1="14" x2="12" y2="17.5" />
            <path d="M9 20.5h6l-.8-3h-4.4z" />
        </>
    ),
    // A house: the start, the list of an app's sections (Hermes Metis' Home).
    home: (
        <>
            <path d="M3.5 11 12 4l8.5 7" />
            <path d="M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5" />
        </>
    ),
    // A capsule, tilted, its two halves: medications (Hermes Metis' Farmaci).
    pill: (
        <g transform="rotate(-45 12 12)">
            <rect x="3" y="8.25" width="18" height="7.5" rx="3.75" />
            <line x1="12" y1="8.25" x2="12" y2="15.75" />
        </g>
    ),
    // Two hemispheres seen from above, a fold on each: thoughts (Hermes Metis' ABC).
    brain: (
        <>
            <path d="M12 5.5C10.6 3.6 7.2 3.9 6.6 6.4 4.4 6.8 3.4 9.3 4.6 11.1 3.3 12.8 4.1 15.3 6.3 15.8 6.7 18.4 10.1 19.6 12 18" />
            <path d="M12 5.5C13.4 3.6 16.8 3.9 17.4 6.4 19.6 6.8 20.6 9.3 19.4 11.1 20.7 12.8 19.9 15.3 17.7 15.8 17.3 18.4 13.9 19.6 12 18" />
            <line x1="12" y1="5.5" x2="12" y2="18" />
            <path d="M4.6 11.1C6 11.6 7.5 11.3 8.5 10" />
            <path d="M19.4 11.1C18 11.6 16.5 11.3 15.5 10" />
        </>
    ),
    // A jigsaw piece, a knob on top and one on the right: what doesn't fit (Hermes Metis' Problematiche).
    puzzle: <path d="M4 7.5h4.5a2 2 0 1 1 4 0H17V12a2 2 0 1 1 0 4v4.5H4z" />,
    // A broom, its handle up to the right, its bristles bound: housework (Hermes Metis' Attività).
    broom: (
        <>
            <line x1="20" y1="4" x2="12.5" y2="11.5" />
            <path d="M10.5 10 14 13.5 12 15.5 8.5 20 4 15.5 8.5 12z" />
            <line x1="6.5" y1="17.8" x2="9.5" y2="14.8" />
        </>
    ),
    // Two hands clasped: someone alongside (Hermes Metis' Terapeuti).
    handshake: (
        <>
            <path d="M2 11l4-4h3" />
            <path d="M22 11l-4-4h-4l-4.5 4 1.5 1.5 3-2.5 4.5 4" />
            <path d="M5 12l5.5 5.5a1.5 1.5 0 0 0 2-2l-1.5-1.5" />
            <path d="M13 15.5l.5.5a1.5 1.5 0 0 0 2-2" />
        </>
    ),
    // Ear tips, the tube down to the chest piece: care (Hermes Metis' Pazienti).
    stethoscope: (
        <>
            <path d="M5 3v5a4 4 0 0 0 8 0V3" />
            <line x1="4" y1="3" x2="6" y2="3" />
            <line x1="12" y1="3" x2="14" y2="3" />
            <path d="M9 12v2.5a5 5 0 0 0 10 0V14" />
            <circle cx="19" cy="11.5" r="2.5" />
        </>
    ),
    notebook: (
        <>
            <rect x="5" y="3" width="14" height="18" rx="2" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <line x1="12" y1="8" x2="16" y2="8" />
            <line x1="12" y1="12" x2="16" y2="12" />
        </>
    ),
    dice: (
        <>
            <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
            <circle cx="8.5" cy="8.5" r="1" />
            <circle cx="12" cy="12" r="1" />
            <circle cx="15.5" cy="15.5" r="1" />
        </>
    ),
    feather: (
        <>
            <path d="M20 4C14 4 9 8 8 14l-2 6 6-2c6-1 10-6 10-12z" />
            <line x1="4" y1="20" x2="12" y2="12" />
        </>
    ),
};

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
    name: IconName;
    size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, size = 18, ...props }) => (
    <svg
        className="sg-icon"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
    >
        {ICON_PATHS[name]}
    </svg>
);

export default Icon;
