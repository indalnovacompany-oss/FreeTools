import Link from "next/link";

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1 group shrink-0 select-none"
      aria-label="iLove Free Tool home"
    >
      <span className="font-extrabold tracking-[-0.04em] text-[19px] sm:text-[22px] leading-none text-[var(--ink)]">
        I
      </span>
      <svg
        className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px] shrink-0 transition-transform duration-200 group-hover:scale-110 -mx-[1px]"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="#D94E41"
        />
      </svg>
      <span className="font-extrabold tracking-[-0.03em] text-[17px] sm:text-[20px] leading-none whitespace-nowrap">
        <span className="text-[var(--primary)]">Free</span>
        <span className="text-[var(--ink)]">Tool</span>
      </span>
    </Link>
  );
}
