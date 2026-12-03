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
        {/* Without JavaScript nothing can call "play", so let the page run and show the finished headline. */}
        <noscript>
          <style>{`html *, html *::before, html *::after { animation-play-state: running !important; } .cam { visibility: visible !important; } .hl .hfull { visibility: visible !important; }`}</style>
        </noscript>
      </body>
    </html>
  );
}
