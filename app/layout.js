import './globals.css';

export const metadata = {
  title: 'Realm — Coming Soon',
  description:
    'Realm, real estate wealth: portfolio intelligence, legal health and tax planning in one clear view. Coming soon.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#D5DAE0',
};

export default function RootLayout({ children }) {
  return (
    // Motion.jsx adds a "mobile" class to <html> on upright screens, after the page has loaded.
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        {/* Without JavaScript nothing can call "play" or fit the phone scene to the window, so: let the opening
            animation run by itself, show the finished headline, and leave out the phone scene. */}
        <noscript>
          <style>{`
            html:not(.play) *, html:not(.play) *::before, html:not(.play) *::after { animation-play-state: running !important; }
            .hl .hfull, .hl .hglow { visibility: visible !important; }
            .hl .hglow { opacity: .6 !important; }
            .scenebox { display: none !important; }
            .stage { left: 0 !important; top: 0 !important; width: 100% !important; height: auto !important; transform: none !important; }
            .brand { left: 3vw !important; top: 20px !important; }
          `}</style>
        </noscript>
      </body>
    </html>
  );
}
