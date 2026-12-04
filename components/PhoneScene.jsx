// The phone and what moves around it: scattered properties fly in, the portfolio fills up, features pop out.
// Motion.jsx drives the loop by adding the classes "p1" (gathered) and "p2" (insight) to the stage.

function Icon({ size, strokeWidth, round = true, children, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap={round ? 'round' : undefined}
    >
      {children}
    </svg>
  );
}

const PROPERTIES = [
  { label: 'Residence', icon: <><path d="M7 21V4h10v17" /><path d="M4 21h16M10 8h4M10 12h4M10 16h4" /></> },
  { label: 'Villa', icon: <><path d="M4 21V9l8-5 8 5v12" /><path d="M3 21h18M9 21v-6h6v6" /></> },
  { label: 'Office', icon: <><path d="M4 21V7h9v14M13 11h7v10" /><path d="M3 21h18M7 11h3M7 15h3M16 15h1" /></> },
  { label: 'Holiday home', icon: <><circle cx="16" cy="7" r="3" /><path d="M3 15c3-2 5-2 8 0s5 2 10 0M3 20c3-2 5-2 8 0s5 2 10 0" /></> },
  { label: 'Land', icon: <><path d="M3 18l5-11 5 3 5-4 3 12z" /><path d="M8 7v11M13 10v8" /></> },
];

const FEATURES = [
  { label: 'Live valuation', icon: <Icon size={18} strokeWidth={2}><path d="M4 17l5-5 4 3 7-8" /><path d="M15 7h5v5" /></Icon> },
  { label: 'Legal health', icon: <Icon size={18} strokeWidth={2}><path d="M12 3l8 3v6c0 4.5-3.2 7.800-8 9-4.800-1.200-8-4.500-8-9V6z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></Icon> },
  { label: 'Ask ReO anything', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.200 6.800L21 11l-6.800 2.200L12 20l-2.200-6.800L3 11l6.800-2.200z" /></svg> },
];

// Realm brand palette: Realm Copper, Rose Gold, Deep Copper and Warm Grey (Champagne is too pale on the light screen).
const SLICES = [
  { name: 'Residential', className: 's-a', offset: 0, colours: ['#D69C78', '#C58968', '#B37656'], dot: '#C58968' },
  { name: 'Commercial', className: 's-b', offset: -40, colours: ['#EBBE9E', '#E1AB88', '#D69B76'], dot: '#E1AB88' },
  { name: 'Holiday homes', className: 's-c', offset: -70, colours: ['#AA7252', '#9A6447', '#86553B'], dot: '#9A6447' },
  { name: 'Land', className: 's-d', offset: -88, colours: ['#867C73', '#766D65', '#655D56'], dot: '#766D65' },
];

export default function PhoneScene() {
  return (
    <div className="scenebox" aria-hidden="true">
      <div className="scene">
        <div className="halo" />
        <div className="ripple" />

        <div className="dv">
          <div className="tilt">
            <div className="device">
              <div className="display">
                <span className="notch" />
                <div className="st">My portfolio</div>
                <div className="val">
                  ₹<span id="pv">11</span>Cr
                </div>
                <div className="cagr">
                  <svg width="10" height="10" viewBox="0 0 10 10">
                    <path d="M5 1 L9 8 H1 Z" fill="currentColor" />
                  </svg>
                  CAGR +3.5%
                </div>

                <svg className="donut" viewBox="0 0 120 120">
                  <defs>
                    {SLICES.map((s, i) => (
                      <linearGradient key={s.name} id={`dg${i + 1}`} gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="110" y2="110">
                        <stop offset="0" stopColor={s.colours[0]} />
                        <stop offset=".5" stopColor={s.colours[1]} />
                        <stop offset="1" stopColor={s.colours[2]} />
                      </linearGradient>
                    ))}
                  </defs>
                  <circle className="ring" cx="60" cy="60" r="45" />
                  <g transform="rotate(-90 60 60)">
                    {SLICES.map((s) => (
                      <circle key={s.name} className={`sg ${s.className}`} cx="60" cy="60" r="45" pathLength="100" strokeDashoffset={s.offset} />
                    ))}
                  </g>
                  <text className="big" x="60" y="62">5</text>
                  <text x="60" y="76">properties</text>
                </svg>

                <div className="lg">
                  {SLICES.map((s) => (
                    <span key={s.name}>
                      <i style={{ background: s.dot }} />
                      {s.name}
                    </span>
                  ))}
                </div>

                <div className="tabs">
                  <Icon size={19} strokeWidth={1.8} round={false}><path d="M4 11l8-7 8 7v9H4z" /></Icon>
                  <Icon size={19} strokeWidth={1.8} round={false} className="act"><path d="M12 3a9 9 0 1 0 9 9h-9z" /><path d="M15 3.500A8 8 0 0 1 20.500 9H15z" /></Icon>
                  <Icon size={19} strokeWidth={1.8} round={false}><path d="M12 3l2 6.200L20 11l-6 1.800L12 19l-2-6.200L4 11l6-1.800z" /></Icon>
                  <Icon size={19} strokeWidth={1.8}><path d="M5 20v-6M12 20V6M19 20v-10" /></Icon>
                  <Icon size={19} strokeWidth={1.8} round={false}><circle cx="12" cy="12" r="8.500" /><path d="M3.500 12h17" /></Icon>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="floor" />

        {/* the scattered properties, each tied to the phone by a dotted line */}
        <div className="lt">
          <svg className="links" width="700" height="700" viewBox="0 0 700 700">
            <path d="M134 116 L200 168" />
            <path d="M96 226 L200 246" />
            <path d="M160 346 L200 338" />
            <path d="M560 160 L500 196" />
            <path d="M598 304 L500 300" />
          </svg>
          {PROPERTIES.map((p, i) => (
            <div className={`tile t${i + 1}`} key={p.label}>
              <div className="tf">
                <Icon size={30} strokeWidth={1.6}>{p.icon}</Icon>
                <span>{p.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* what Realm gives back */}
        <div className="lc">
          {FEATURES.map((f, i) => (
            <div className={`chip c${i + 1}`} key={f.label}>
              <div className="cf">
                <i>{f.icon}</i>
                {f.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
