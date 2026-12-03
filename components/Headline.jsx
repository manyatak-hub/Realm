import { BASELINE, WORDS } from '../lib/headline';

// "Coming Soon", standing behind the skyline.
//
// Each word is drawn twice:
//   1. as a set of small blocks, each its own layer, which rise from behind the buildings and come together;
//   2. as one solid word, which takes over once the blocks have landed and carries the passing highlight.
// Positions use "skyline units" (see lib/headline.js); globals.css turns them into real sizes.
export default function Headline() {
  return (
    <div className="hl pre" id="headline" aria-hidden="true">
      {/* shared paint: the bronze of the letters, and the highlight that crosses them */}
      <svg className="hl-defs" width="0" height="0">
        <defs>
          <linearGradient id="hv" gradientUnits="userSpaceOnUse" x1="0" y1="136" x2="0" y2="392">
            {/* polished silver: bright on top, a darker steel band through the middle, lighter again below */}
            <stop offset="0" stopColor="#B9C0C8" />
            <stop offset=".16" stopColor="#8E969F" />
            <stop offset=".44" stopColor="#6A727B" />
            <stop offset=".52" stopColor="#535B64" />
            <stop offset=".60" stopColor="#767E87" />
            <stop offset=".82" stopColor="#A9B0B8" />
            <stop offset="1" stopColor="#C9CED4" />
          </linearGradient>
          <linearGradient id="hs" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset=".5" stopColor="#FFFFFF" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {WORDS.map((word) => {
        const [ox, oy, ww, wh] = word.box;
        return (
          <div className={`hw-box hw-${word.key}`} key={word.key} style={{ '--ox': ox, '--oy': oy, '--ww': ww }}>
            {/* the advertising line, taken from the Realm deck; it sits just above "Coming" */}
            {word.key === 'c' && (
              <p className="kicker">
                <span>See clearly</span> <i>·</i> <span>Decide confidently</span> <i>·</i> <span>Act decisively</span>
              </p>
            )}

            {/* a soft warm glow behind the finished word */}
            <svg className="hglow" viewBox={`${ox} ${oy} ${ww} ${wh}`}>
              <text className="hw" x={word.x} y={BASELINE}>
                {word.text}
              </text>
            </svg>

            <div className="bks">
              {word.tiles.map((t, i) => (
                <svg
                  key={i}
                  className="bk"
                  viewBox={`${t.x} ${t.y} ${t.w} ${t.h}`}
                  preserveAspectRatio="none"
                  style={{
                    '--bx': t.x - ox,
                    '--by': t.y - oy,
                    '--bw': t.w,
                    '--bh': t.h,
                    '--dx': t.dx,
                    '--dy': t.dy,
                    '--t': `${t.t}s`,
                  }}
                >
                  <text className="hw" x={word.x} y={BASELINE}>
                    {word.text}
                  </text>
                </svg>
              ))}
            </div>

            <svg className="hfull" viewBox={`${ox} ${oy} ${ww} ${wh}`}>
              <defs>
                <clipPath id={`hc-${word.key}`}>
                  <text className="hw" x={word.x} y={BASELINE}>
                    {word.text}
                  </text>
                </clipPath>
              </defs>
              <text className="hw" x={word.x} y={BASELINE}>
                {word.text}
              </text>
              <g clipPath={`url(#hc-${word.key})`}>
                <g transform="skewX(-18)">
                  <rect className="shn" x="-700" y="-20" width="420" height="640" fill="url(#hs)" />
                </g>
              </g>
            </svg>
          </div>
        );
      })}
    </div>
  );
}
