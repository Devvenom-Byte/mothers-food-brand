/*
  TODO (Phase 6 or later): Replace these SVG palm silhouettes with
  either a proper hand-crafted SVG illustration or a real image asset.
  Current shapes are functional placeholders — they work but aren't
  the final visual quality we want for the brand.
*/

// palmPaths defines both palms in the left cluster as a reusable JSX fragment.
// The right SVG wraps this same fragment in a mirror transform, avoiding duplicate path data.
const palmPaths = (
  <>
    {/* Palm 1 — outer palm, leans steeply outward. Trunk is a closed tapered bezier shape. */}
    <path d="M 155 520 C 135 380 80 230 50 98 C 52 92 58 92 58 98 C 88 230 142 380 175 520 Z" />
    {/* Six blade-shaped fronds radiating from the crown at roughly (54, 95). */}
    <path d="M 54 95 C 25 80 -10 75 -35 75 C -8 78 22 86 54 95 Z" />
    <path d="M 54 95 C 28 72 2 52 -20 40 C 5 55 30 75 54 95 Z" />
    <path d="M 54 95 C 42 68 30 38 15 12 C 32 40 44 70 54 95 Z" />
    <path d="M 54 95 C 57 65 62 38 65 8 C 63 40 58 68 54 95 Z" />
    <path d="M 54 95 C 65 70 82 50 95 28 C 80 53 63 73 54 95 Z" />
    <path d="M 54 95 C 72 82 95 76 108 68 C 93 78 70 86 54 95 Z" />
    <circle cx="54" cy="104" r="5" />
    <circle cx="48" cy="109" r="4" />
    <circle cx="60" cy="107" r="4" />

    {/* Palm 2 — inner palm, leans gently. Crown at roughly (101, 71). */}
    <path d="M 130 520 C 118 380 108 230 97 75 C 97 68 105 68 105 75 C 112 230 122 380 150 520 Z" />
    <path d="M 101 71 C 70 58 35 52 15 45 C 37 54 72 62 101 71 Z" />
    <path d="M 101 71 C 80 50 58 32 42 18 C 60 35 82 54 101 71 Z" />
    <path d="M 101 71 C 90 48 82 22 72 2 C 84 25 93 50 101 71 Z" />
    <path d="M 101 71 C 103 45 106 18 108 -2 C 106 20 103 47 101 71 Z" />
    <path d="M 101 71 C 115 50 130 35 140 22 C 128 38 113 53 101 71 Z" />
    <path d="M 101 71 C 122 62 148 58 162 52 C 146 60 120 65 101 71 Z" />
    <circle cx="101" cy="80" r="5" />
    <circle cx="95" cy="85" r="4" />
    <circle cx="107" cy="83" r="4" />
  </>
);

export function PalmSilhouettes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] flex justify-between"
    >
      {/* Shorter on phones so the fronds stay in the corners, clear of the headline and buttons. */}
      <svg
        viewBox="0 0 220 520"
        className="h-[28vh] w-auto sm:h-[40vh] md:h-[50vh]"
        fill="#1a0f08"
        xmlns="http://www.w3.org/2000/svg"
      >
        {palmPaths}
      </svg>
      {/* Right cluster — same paths mirrored horizontally so the palms lean the other way. */}
      <svg
        viewBox="0 0 220 520"
        className="h-[28vh] w-auto sm:h-[40vh] md:h-[50vh]"
        fill="#1a0f08"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(220 0) scale(-1 1)">{palmPaths}</g>
      </svg>
    </div>
  );
}
