import skyline from '../assets/skyline.webp';
import { DUST } from '../lib/dust';
import { ARCH, CARET, LOGO_VIEWBOX } from '../lib/logo';
import Headline from './Headline';

// Outlines of the logo, stacked so they recede into the distance behind everything.
// Each copy is a little smaller, fainter and further to the right than the one in front of it.
const AMBIENT_LAYERS = [0, 1, 2, 3, 4].map((k) => ({
  transform: `translate(${212 + 12 * k} ${176 - 3 * k}) scale(${0.91 * (1 - 0.02 * k)} ${1 - 0.02 * k}) skewY(-3) translate(-212 -176)`,
  opacity: 1 - 0.17 * k,
}));

// Back to front: soft lights, a faint grid, the logo in depth, the headline, the skyline photo, dust, floor haze.
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <i className="glow g1" />
      <i className="glow g2" />
      <div className="grid" />

      <svg className="amb" viewBox={LOGO_VIEWBOX}>
        {AMBIENT_LAYERS.map((layer, i) => (
          <g key={i} transform={layer.transform} opacity={layer.opacity}>
            <path d={ARCH} />
            <path d={CARET} />
          </g>
        ))}
      </svg>

      <Headline />

      {/* a real photograph with its sky cut away, so the words can stand behind the towers */}
      <img className="city" id="city" alt="" decoding="async" src={skyline.src} width={skyline.width} height={skyline.height} />

      <div className="dust">
        {DUST.map((d, i) => (
          <i
            key={i}
            style={{ left: `${d.left}%`, width: d.size, height: d.size, '--t': `${d.t}s`, '--w': `${d.w}s`, '--x': `${d.x}vw` }}
          />
        ))}
      </div>
      <i className="vig" />
    </div>
  );
}
