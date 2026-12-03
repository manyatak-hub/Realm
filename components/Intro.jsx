import { ARCH, CARET, LOGO_VIEWBOX } from '../lib/logo';

// The opening screen: the arch settles down from above, the caret rises to meet it,
// and one pass of light crosses the finished logo before the screen lifts away.
//
// The two pieces only slide and fade. Nothing tilts in 3D and nothing is enlarged,
// which is what keeps this free of cracks and stutter on any screen.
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
