/** Small hand-drawn style decorative SVGs. All are aria-hidden. */
type P = { className?: string };

export const StarDoodle = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 48 48" className={className} fill="currentColor">
    <path d="M24 3.5c1.3 0 2.3 1 3 2.5l4.3 9.2 9.9 1.3c3 .4 4 2.9 1.9 5l-7.3 7 1.8 9.9c.5 3-1.6 4.5-4.2 3.1L24.6 36l-8.8 4.7c-2.7 1.4-4.8-.2-4.3-3.1l1.8-9.9-7.3-7c-2.2-2.1-1.2-4.6 1.9-5l9.9-1.3L21.1 6c.7-1.5 1.6-2.5 2.9-2.5Z" />
  </svg>
);

export const Cloud = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 120 64" className={className} fill="currentColor">
    <path d="M30 60h66a22 22 0 0 0 2-43.9A30 30 0 0 0 42.6 12 20 20 0 0 0 10 28a16 16 0 0 0 20 32Z" />
  </svg>
);

export const Blob = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 200 200" className={className} fill="currentColor">
    <path d="M44.6-61.3C57.5-52 67.2-38.5 72.6-23.1c5.4 15.4 6.5 32.8-.4 46.1-6.9 13.3-21.8 22.6-37.4 30.3-15.6 7.7-31.9 13.9-46.4 10.4-14.5-3.5-27.2-16.7-38.5-31.4C-61.4 17.6-71.3 1.4-70.3-14.6c1-16 12.9-31.8 27.4-41.3C-28.4-65.4-11.3-68.6 4.4-74.6c15.7-6 30.3-14 40.2-6.7Z" transform="translate(100 100)" />
  </svg>
);

export const Squiggle = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 120 14" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
    <path d="M3 8c9-8 18 6 27 0s18-8 27 0 18 6 27 0 18-8 33-2" />
  </svg>
);

export const Swirl = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
    <path d="M32 32c0-3 3-4 5-2s1 7-4 8-10-3-10-9 6-12 14-11 13 8 12 16-9 15-18 14" />
  </svg>
);

export const Sun = ({ className }: P) => (
  <svg aria-hidden viewBox="0 0 64 64" className={className} fill="currentColor">
    <circle cx="32" cy="32" r="13" />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x="30" y="2" width="4" height="11" rx="2" transform={`rotate(${i * 45} 32 32)`} />
    ))}
  </svg>
);
