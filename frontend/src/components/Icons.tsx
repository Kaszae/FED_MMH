import type { ReactNode } from 'react';

// Small inline SVG icons (no extra package); the shapes follow the Lucide icon set.
// stroke="currentColor" takes the text color of the surrounding button.
function Icon({ children }: { children: ReactNode }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}

export function PlusIcon() {
    return (
        <Icon>
            <path d="M12 5v14M5 12h14" />
        </Icon>
    );
}

export function LogoutIcon() {
    return (
        <Icon>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
        </Icon>
    );
}

export function HeartIcon() {
    return (
        <Icon>
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </Icon>
    );
}
