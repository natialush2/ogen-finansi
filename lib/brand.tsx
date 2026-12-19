// The anchor-and-coin symbol, inline so it can take any colour.
export const ANCHOR_PATH =
  "M28,57.71c-13.01,-1.93 -23,-13.15 -23,-26.71h8c0,9.12 6.43,16.74 15,18.58v-21.58h-7.5c-1.93,0 -3.5,-1.57 -3.5,-3.5c0,-1.93 1.57,-3.5 3.5,-3.5h7.5v-3.57c-2.39,-1.38 -4,-3.97 -4,-6.93c0,-4.42 3.58,-8 8,-8c4.42,0 8,3.58 8,8c0,2.96 -1.61,5.55 -4,6.93v3.57h7.5c1.93,0 3.5,1.57 3.5,3.5c0,1.93 -1.57,3.5 -3.5,3.5h-7.5v21.58c8.57,-1.84 15,-9.46 15,-18.58h8c0,13.55 -9.99,24.77 -23,26.71v0.29h-8z";

export function Anchor({ size = 48, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="3 1 58 59" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d={ANCHOR_PATH} />
    </svg>
  );
}

/** "משנת 2012" stamp from the design system. */
export function Stamp({ size = 132, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 132 132" width={size} height={size} className={className} role="img" aria-label="משנת 2012">
      <circle cx="66" cy="66" r="63" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="66" cy="66" r="48" fill="none" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx="66" cy="10" r="2.2" fill="currentColor" transform={`rotate(${i * 30} 66 66)`} />
      ))}
      <svg x="58" y="22" width="16" height="16" viewBox="3 1 58 59"><path fill="currentColor" d={ANCHOR_PATH} /></svg>
      <text x="66" y="56" textAnchor="middle" fontFamily="Assistant" fontWeight="700" fontSize="14" fill="currentColor">משנת</text>
      <text x="66" y="90" textAnchor="middle" fontFamily="IBM Plex Sans Hebrew" fontWeight="700" fontSize="26" fill="currentColor">2012</text>
    </svg>
  );
}
