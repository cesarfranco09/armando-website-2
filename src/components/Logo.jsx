/**
 * Replica of the physical Heaven Sweets sticker, traced from the owner's logo:
 * circle broken by "SWEETS" along the bottom arc, curly crown at one o'clock,
 * and "Heaven" where the oversized H is custom-drawn (two tall slanted strokes
 * + sweeping crossbar) joined to "eaven" in Dancing Script.
 * Uses currentColor so it adapts to any surface.
 */
export default function Logo({ className = "" }) {
  return (
    <svg viewBox="-24 -8 268 240" className={className} aria-label="Heaven Sweets logo">
      {/* circle, with a gap along the bottom for SWEETS */}
      <path
        d="M 115.3 191.8 A 76 76 0 1 1 179.4 146.9"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* SWEETS along the gap */}
      <defs>
        <path id="hs-sweets-arc" d="M 110 195.5 A 79 79 0 0 0 188.2 127" fill="none" />
      </defs>
      <text fontFamily="var(--font-sans)" fontWeight="500" fontSize="15" letterSpacing="6.5" fill="currentColor">
        <textPath href="#hs-sweets-arc" startOffset="2%">
          SWEETS
        </textPath>
      </text>

      {/* crown — two curved scallops with dotted prongs, tilted at 1 o'clock */}
      <g transform="translate(127 13) rotate(15)" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M 3 28 C 4 18 5 10 5 5 C 8 16 12 21 16 21 C 20 21 22 14 23 8 C 25 15 29 20 33 20 C 36 20 38 16 39 12 C 40 17 40 23 38 29" />
        <circle cx="5" cy="2.5" r="2.3" fill="currentColor" stroke="none" />
        <circle cx="23" cy="5.5" r="2.3" fill="currentColor" stroke="none" />
      </g>

      {/* oversized script H — two tall slanted strokes + sweeping crossbar */}
      <g stroke="currentColor" fill="none" strokeLinecap="round">
        {/* left stroke */}
        <path d="M -1 55 C -6 90 -12 150 -16 198" strokeWidth="5.2" />
        {/* right stroke with a soft bottom hook */}
        <path d="M 52 57 C 45 95 38 145 33 172 C 31 182 27 186 22 184" strokeWidth="5.2" />
        {/* crossbar swash, sweeping from far left up into the e */}
        <path d="M -20 152 C 10 138 40 128 62 124" strokeWidth="4.6" />
      </g>

      {/* eaven in the logo script, joined to the H */}
      <text
        x="56"
        y="146"
        fontFamily="var(--font-logo)"
        fontWeight="600"
        fontSize="64"
        fill="currentColor"
      >
        eaven
      </text>
    </svg>
  );
}
