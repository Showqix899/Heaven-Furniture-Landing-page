function Icon({ type = 'sparkle', className = '' }) {
    const commonProps = {
        width: 32,
        height: 32,
        viewBox: '0 0 32 32',
        fill: 'none',
        xmlns: 'http://www.w3.org/2000/svg',
        className,
        'aria-hidden': true,
    }

    if (type === 'design') {
        return (
            <svg {...commonProps}>
                <path
                    d="M7 25L24.5 7.5M18.5 6.5L25.5 13.5M6 26L11 25L26 10L22 6L7 21L6 26Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        )
    }

    if (type === 'custom') {
        return (
            <svg {...commonProps}>
                <rect
                    x="6"
                    y="6"
                    width="20"
                    height="20"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M11 21V11H21V21"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
            </svg>
        )
    }

    if (type === 'material') {
        return (
            <svg {...commonProps}>
                <path
                    d="M8 25C8 25 7 18 11 13C14 9 20 7 25 7C25 12 23 18 19 21C15 24 8 25 8 25Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
                <path
                    d="M9 24C13 19 17 15 23 9"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
        )
    }

    if (type === 'showroom') {
        return (
            <svg {...commonProps}>
                <path
                    d="M5 13L7 7H25L27 13"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
                <path
                    d="M6 13V25H26V13"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M10 25V17H22V25"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
            </svg>
        )
    }

    if (type === 'delivery') {
        return (
            <svg {...commonProps}>
                <path
                    d="M4 9H20V22H4V9Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M20 13H24L28 17V22H20"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
                <circle
                    cx="9"
                    cy="23"
                    r="2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <circle
                    cx="23"
                    cy="23"
                    r="2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
            </svg>
        )
    }

    if (type === 'payment') {
        return (
            <svg {...commonProps}>
                <rect
                    x="5"
                    y="8"
                    width="22"
                    height="16"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M5 13H27"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M9 19H15"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
        )
    }

    if (type === 'homes') {
        return (
            <svg {...commonProps}>
                <path
                    d="M6 15L16 7L26 15V25H6V15Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
                <path
                    d="M12 25V18H20V25"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
            </svg>
        )
    }

    if (type === 'recognition') {
        return (
            <svg {...commonProps}>
                <circle
                    cx="16"
                    cy="13"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M12 19L10 27L16 24L22 27L20 19"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
            </svg>
        )
    }

    if (type === 'sofa') {
        return (
            <svg {...commonProps}>
                <path
                    d="M6 17V14C6 11.8 7.8 10 10 10H22C24.2 10 26 11.8 26 14V17"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <path
                    d="M5 17H27V22H5V17Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M8 22V25M24 22V25"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <path
                    d="M9 17V14H14V17M18 17V14H23V17"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
            </svg>
        )
    }

    if (type === 'bed') {
        return (
            <svg {...commonProps}>
                <path
                    d="M5 19V10H9C11.2 10 13 11.8 13 14V19"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
                <path
                    d="M13 15H23C25.2 15 27 16.8 27 19V19H13V15Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M5 19V24M27 19V24"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <path
                    d="M7 19H25"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
            </svg>
        )
    }

    if (type === 'dining') {
        return (
            <svg {...commonProps}>
                <rect
                    x="5"
                    y="8"
                    width="22"
                    height="6"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M9 14V25M23 14V25"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
        )
    }

    if (type === 'office') {
        return (
            <svg {...commonProps}>
                <path
                    d="M6 8H26V19H6V8Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M10 19V24M22 19V24"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <path
                    d="M9 24H23"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
        )
    }

    return (
        <svg {...commonProps}>
            <path
                d="M16 3L18.5 13.5L29 16L18.5 18.5L16 29L13.5 18.5L3 16L13.5 13.5L16 3Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export default Icon