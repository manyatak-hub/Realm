import Intro from '../components/Intro';
import Background from '../components/Background';
import Brand from '../components/Brand';
import PhoneScene from '../components/PhoneScene';
import Ticker from '../components/Ticker';
import Motion from '../components/Motion';
import Consent from '../components/Consent';

export default function Page() {
  return (
    <>
      {/* 1. The opening screen: the logo assembles, then the screen lifts away. */}
      <Intro />

      {/* 2. The page itself. It stays hidden until just before the opening screen lifts. */}
      <div className="viewport">
        <Background />
        <main className="stage" id="stage">
          <Brand />
          <h1 className="sr-only">Coming Soon</h1>
          <PhoneScene />
        </main>
      </div>

      <Ticker />

      {/* 3. Everything that needs JavaScript: fitting the window, the phone's loop, the headline build. */}
      <Motion />

      {/* 4. Cookie notice. Google Analytics starts only for visitors who press Accept. */}
      <Consent />
    </>
  );
}
