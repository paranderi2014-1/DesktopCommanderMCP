export function Mark({ size = 32 }) {
  return (
    <svg
      className="mark"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="38" height="38" rx="11" stroke="currentColor" strokeOpacity="0.28" />
      <path
        d="M14.5 13.5 9 20l5.5 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 13.5 31 20l-5.5 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="2" fill="var(--gold)" />
    </svg>
  );
}

export function Stars() {
  return (
    <span className="stars" aria-label="5 de 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="m10 1.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.7-5 2.7.9-5.6-4-3.9 5.6-.8L10 1.8Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </span>
  );
}
