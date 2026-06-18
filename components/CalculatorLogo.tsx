// components/CalculatorLogo.tsx
export default function CalculatorLogo({ className = "w-16 h-16" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Outer rounded rectangle */}
            <rect
                x="10"
                y="15"
                width="80"
                height="70"
                rx="16"
                fill="#3B82F6"
                stroke="#1E40AF"
                strokeWidth="3"
            />
            {/* Display screen */}
            <rect
                x="20"
                y="22"
                width="60"
                height="16"
                rx="4"
                fill="#FFFFFF"
                stroke="#1E40AF"
                strokeWidth="1.5"
            />
            {/* Display text / blinking cursor */}
            <rect x="25" y="26" width="4" height="8" rx="1" fill="#3B82F6" />
            <rect x="31" y="26" width="12" height="8" rx="1" fill="#93C5FD" />
            <rect x="45" y="26" width="8" height="8" rx="1" fill="#93C5FD" />

            {/* First row of buttons (scientific) */}
            <rect x="20" y="44" width="13" height="8" rx="3" fill="#F59E0B" />
            <text x="26.5" y="50" fontSize="5" fill="white" fontWeight="bold" textAnchor="middle">√</text>

            <rect x="36" y="44" width="13" height="8" rx="3" fill="#F59E0B" />
            <text x="42.5" y="50" fontSize="5" fill="white" fontWeight="bold" textAnchor="middle">π</text>

            <rect x="52" y="44" width="13" height="8" rx="3" fill="#F59E0B" />
            <text x="58.5" y="50" fontSize="5" fill="white" fontWeight="bold" textAnchor="middle">x²</text>

            <rect x="68" y="44" width="13" height="8" rx="3" fill="#F59E0B" />
            <text x="74.5" y="50" fontSize="5" fill="white" fontWeight="bold" textAnchor="middle">sin</text>

            {/* Second row of buttons (digits) */}
            <rect x="20" y="56" width="13" height="8" rx="3" fill="#E5E7EB" />
            <text x="26.5" y="62" fontSize="5" fill="#111827" fontWeight="bold" textAnchor="middle">7</text>
            <rect x="36" y="56" width="13" height="8" rx="3" fill="#E5E7EB" />
            <text x="42.5" y="62" fontSize="5" fill="#111827" fontWeight="bold" textAnchor="middle">8</text>
            <rect x="52" y="56" width="13" height="8" rx="3" fill="#E5E7EB" />
            <text x="58.5" y="62" fontSize="5" fill="#111827" fontWeight="bold" textAnchor="middle">9</text>
            <rect x="68" y="56" width="13" height="8" rx="3" fill="#3B82F6" />
            <text x="74.5" y="62" fontSize="5" fill="white" fontWeight="bold" textAnchor="middle">÷</text>

            {/* Third row (more digits) */}
            <rect x="20" y="67" width="13" height="8" rx="3" fill="#E5E7EB" />
            <text x="26.5" y="73" fontSize="5" fill="#111827" fontWeight="bold" textAnchor="middle">4</text>
            <rect x="36" y="67" width="13" height="8" rx="3" fill="#E5E7EB" />
            <text x="42.5" y="73" fontSize="5" fill="#111827" fontWeight="bold" textAnchor="middle">5</text>
            <rect x="52" y="67" width="13" height="8" rx="3" fill="#E5E7EB" />
            <text x="58.5" y="73" fontSize="5" fill="#111827" fontWeight="bold" textAnchor="middle">6</text>
            <rect x="68" y="67" width="13" height="8" rx="3" fill="#3B82F6" />
            <text x="74.5" y="73" fontSize="5" fill="white" fontWeight="bold" textAnchor="middle">×</text>

            {/* Equals button (spanning two rows vertically) */}
            <rect x="68" y="56" width="13" height="19" rx="3" fill="#3B82F6" />
            <text x="74.5" y="68" fontSize="7" fill="white" fontWeight="bold" textAnchor="middle">=</text>
        </svg>
    );
}