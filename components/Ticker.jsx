// The strip along the bottom edge. Wording follows the Realm deck.
const ITEMS = [
  'Portfolio intelligence',
  'Investment intelligence',
  'Legal & title management',
  'Tax & structuring',
  'ReO, your real estate oracle',
  'Exclusive opportunities',
];

export default function Ticker() {
  // The list is repeated so the strip can loop without a visible seam.
  const loop = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="tk">
        {loop.map((label, i) => (
          <span key={i}>
            {label}
            <svg width="11" height="10" viewBox="0 0 26 24">
              <path d="M0 24 L10 0 L16 0 L26 24 L20 24 L13 7 L6 24 Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
