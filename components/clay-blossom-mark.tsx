export function ClayBlossomMark({ className = 'h-7 w-7' }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
            <circle cx="16" cy="9" r="5" fill="#B4532A" />
            <circle cx="23" cy="14" r="5" fill="#211C17" opacity="0.85" />
            <circle cx="20.5" cy="22" r="5" fill="#B4532A" />
            <circle cx="11.5" cy="22" r="5" fill="#211C17" opacity="0.85" />
            <circle cx="9" cy="14" r="5" fill="#B4532A" />
            <circle cx="16" cy="16" r="3.5" fill="#F7F2EA" />
        </svg>
    );
}
