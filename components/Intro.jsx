import { ARCH, CARET, LOGO_COLOUR, LOGO_VIEWBOX } from '../lib/logo';

// A piece of the logo with a little thickness: a darker copy sits just behind the face.
function Piece({ className, d }) {
  return (
    <div className={`pc ${className}`}>
      <svg viewBox={LOGO_VIEWBOX} className="pc-back">
        <path d={d} />
      </svg>
      <svg viewBox={LOGO_VIEWBOX} className="pc-face">
        <path d={d} />
      </svg>
    </div>
  );
}

// The opening screen. Every moving part here animates only `transform` and `opacity`,
// so the browser can run it on the graphics card without redrawing anything.
export default function Intro() {
  return (
    <>
      <div className="cover c-b" aria-hidden="true" />
      <div className="cover c-a" aria-hidden="true">
        <div className="logo3d">
          {/* soft shadow that fades in when the logo lands */}
          <svg className="shd" viewBox={LOGO_VIEWBOX}>
            <path d={ARCH} />
            <path d={CARET} />
          </svg>

          {/* the finished, flat logo with one pass of light across it */}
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
            <g className="fl" fill={LOGO_COLOUR}>
              <path d={ARCH} />
              <path d={CARET} />
            </g>
            <g clipPath="url(#mkC)">
              <g transform="skewX(-20)">
                <rect className="sw" x="-280" y="-40" width="170" height="440" fill="url(#mkS)" />
              </g>
            </g>
          </svg>

          {/* the two pieces (arch and caret) that fly in while the camera swings round */}
          <div className="cam">
            <div className="rig">
              <Piece className="pc-a" d={ARCH} />
              <Piece className="pc-c" d={CARET} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
