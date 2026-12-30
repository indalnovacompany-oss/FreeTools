export function CountryFlag({
  code,
  className = "w-5 h-3.5",
}: {
  code: string;
  className?: string;
}) {
  const cls = `${className} rounded-[3px] shrink-0 block overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`;

  switch (code.toUpperCase()) {
    case "IN":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.7" />
          <circle cx="12" cy="8" r="0.55" fill="#000080" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="1.23" y="0" fill="#B22234" />
          <rect width="24" height="1.23" y="2.46" fill="#B22234" />
          <rect width="24" height="1.23" y="4.92" fill="#B22234" />
          <rect width="24" height="1.23" y="7.38" fill="#B22234" />
          <rect width="24" height="1.23" y="9.84" fill="#B22234" />
          <rect width="24" height="1.23" y="12.3" fill="#B22234" />
          <rect width="24" height="1.24" y="14.76" fill="#B22234" />
          <rect width="10.5" height="8.61" fill="#3C3B6E" />
          <circle cx="2.5" cy="2.2" r="0.55" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.2" r="0.55" fill="#FFFFFF" />
          <circle cx="8" cy="2.2" r="0.55" fill="#FFFFFF" />
          <circle cx="3.8" cy="4.3" r="0.55" fill="#FFFFFF" />
          <circle cx="6.6" cy="4.3" r="0.55" fill="#FFFFFF" />
          <circle cx="2.5" cy="6.4" r="0.55" fill="#FFFFFF" />
          <circle cx="5.2" cy="6.4" r="0.55" fill="#FFFFFF" />
          <circle cx="8" cy="6.4" r="0.55" fill="#FFFFFF" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.6" />
        </svg>
      );
    case "ES":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect x="5" y="6.2" width="2.6" height="3.6" rx="0.8" fill="#AA151B" opacity="0.85" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#00732F" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#000000" />
          <rect width="6.2" height="16" fill="#FF0000" />
        </svg>
      );
    case "BR":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 21.2,8 12,14 2.8,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3.4" fill="#002776" />
          <path d="M9 7.3 Q12 6.4 15 8.1" stroke="#FFFFFF" strokeWidth="0.7" fill="none" />
        </svg>
      );
    case "JP":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.4" fill="#BC002D" />
        </svg>
      );
    case "TR":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#E30A17" />
          <circle cx="9.8" cy="8" r="4" fill="#FFFFFF" />
          <circle cx="11" cy="8" r="3.2" fill="#E30A17" />
          <polygon points="14.5,8 16.3,8.6 15.8,6.8 17.2,8 15.8,9.2 16.3,7.4" fill="#FFFFFF" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="6" height="16" fill="#FF0000" />
          <rect x="18" width="6" height="16" fill="#FF0000" />
          <path d="M12 3.2 L13 6.2 L15.4 5.5 L14.4 8.2 L16.2 9.4 L12.5 10.2 L12.6 12.6 H11.4 L11.5 10.2 L7.8 9.4 L9.6 8.2 L8.6 5.5 L11 6.2 Z" fill="#FF0000" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#00008B" />
          <path d="M0 0 L12 8 M12 0 L0 8" stroke="#FFFFFF" strokeWidth="1.7" />
          <path d="M0 0 L12 8 M12 0 L0 8" stroke="#C8102E" strokeWidth="0.7" />
          <path d="M6 0 V8 M0 4 H12" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M6 0 V8 M0 4 H12" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="6" cy="12" r="1.4" fill="#FFFFFF" />
          <circle cx="18" cy="4.2" r="0.9" fill="#FFFFFF" />
          <circle cx="20.2" cy="7.5" r="0.8" fill="#FFFFFF" />
          <circle cx="17.8" cy="12" r="1" fill="#FFFFFF" />
          <circle cx="15.4" cy="7.8" r="0.7" fill="#FFFFFF" />
        </svg>
      );
    case "KR":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="3.6" fill="#CD2E3A" />
          <path d="M8.4 8 A3.6 3.6 0 0 0 15.6 8 A1.8 1.8 0 0 1 12 8 A1.8 1.8 0 0 0 8.4 8 Z" fill="#0047A0" />
          <rect x="4" y="3" width="3" height="0.8" fill="#000000" transform="rotate(-35 5.5 3.4)" />
          <rect x="17" y="3" width="3" height="0.8" fill="#000000" transform="rotate(35 18.5 3.4)" />
          <rect x="4" y="12.2" width="3" height="0.8" fill="#000000" transform="rotate(35 5.5 12.6)" />
          <rect x="17" y="12.2" width="3" height="0.8" fill="#000000" transform="rotate(-35 18.5 12.6)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#607157" />
        </svg>
      );
  }
}
