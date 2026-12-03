import { ARCH, CARET, LOGO_VIEWBOX } from '../lib/logo';

// The opening screen: the arch swings down like a visor, the caret turns round to meet it,
// and one pass of light crosses the finished logo before the screen lifts away.
//
// The 3D is kept small on purpose: each piece stays at the logo's normal size and only ever
// moves away from the viewer (see the notes in globals.css). That is what keeps it free of cracks.
export default function Intro() {
  return (
    <>
      <div className="cover c-b" aria-hidden="true" />
      <div className="cover c-a" aria-hidden="true">
        <div className="logo-intro">
          {/* soft shadow that fades in once the logo is together */}
          <svg className="shd" viewBox={LOGO_VIEWBOX}>
            <path d={ARCH} />
            <path d={CARET} />
          </svg>

          <svg className="lp lp-arch" viewBox={LOGO_VIEWBOX}>
            <path d={ARCH} />
          </svg>
          <svg className="lp lp-caret" viewBox={LOGO_VIEWBOX}>
            <path d={CARET} />
          </svg>

          {/* the pass of light, clipped to the shape of the logo */}
          <svg className="mk" viewBox={LOGO_VIEWBOX}>
            <defs>
              <linearGradient id="mkS" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset=".5" stopColor="#fff" stopOpacity=".9" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <clipPath id="mkC">
                <path d={ARCH} />
                <path d={CARET} />
              </clipPath>
            </defs>
            <g clipPath="url(#mkC)">
              <g transform="skewX(-20)">
                <rect className="sw" x="-280" y="-40" width="170" height="440" fill="url(#mkS)" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
