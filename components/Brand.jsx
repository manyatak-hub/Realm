import { ARCH, CARET, LOGO_COLOUR, LOGO_VIEWBOX } from '../lib/logo';

// The logo lockup in the top-left corner: the mark beside the name, the descriptor underneath.
export default function Brand() {
  return (
    <div className="brand">
      <span className="bl">
        <svg width="46" height="38" viewBox={LOGO_VIEWBOX} aria-hidden="true">
          <path fill={LOGO_COLOUR} d={ARCH} />
          <path fill={LOGO_COLOUR} d={CARET} />
        </svg>
        <b>Realm</b>
      </span>
      <small>Real Estate Wealth</small>
    </div>
  );
}
