export function ClayBlossomMark({ className = 'h-8 w-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
            <rect
                x="14"
                y="26"
                width="36"
                height="20"
                rx="8"
                fill="#1E3A5F"
                stroke="#FFFFFF"
                strokeOpacity="0.6"
                strokeWidth="1.5"
            />
            <polygon
                points="32,10 58,24 32,36 6,24"
                fill="#2B4C7E"
                stroke="#FFFFFF"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            <circle cx="32" cy="23" r="3.5" fill="#EDC064" />
            <path d="M50 26 L52 42" stroke="#D9534F" strokeWidth="3" strokeLinecap="round" />
            <circle cx="52" cy="43" r="3" fill="#D9534F" />
        </svg>
    );
}
