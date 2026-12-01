import { useEffect, useRef, useState } from 'react';
import DreamyBackground from './components/DreamyBackground';
import FloatingMusicPlayer from './components/music/MusicPlayer';
import LandingSection from './sections/LandingSection';
import ChapterOneSection from './sections/ChapterOneSection';
import ChapterTwoSection from './sections/ChapterTwoSection';
import ChapterThreeSection from './sections/ChapterThreeSection';
import ChapterFourSection from './sections/ChapterFourSection';
import ChapterFiveSection from './sections/ChapterFiveSection';
import ChapterSixSection from './sections/ChapterSixSection';
import ChapterSevenSection from './sections/ChapterSevenSection';

const TRANSITION_DURATION_MS = 520;

export default function App() {
  const [activeSection, setActiveSection] = useState('landing');
  const [isExiting, setIsExiting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const transitionTo = (targetSection) => {
    if (isExiting || targetSection === activeSection) {
      return;
    }

    setIsExiting(true);
    timerRef.current = setTimeout(() => {
      setActiveSection(targetSection);
      setIsExiting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, TRANSITION_DURATION_MS);
  };

  const isWideStage =
    activeSection === 'chapter-1' ||
    activeSection === 'chapter-2' ||
    activeSection === 'chapter-3' ||
    activeSection === 'chapter-4' ||
    activeSection === 'chapter-5' ||
    activeSection === 'chapter-6' ||
    activeSection === 'chapter-7-placeholder';

  return (
    <>
      <DreamyBackground burst={activeSection !== 'landing'} />
      {/* Floating music player — always visible, never re-mounts */}
      <FloatingMusicPlayer />
      <main className="app-shell">
        <div
          key={activeSection}
          className={`section-stage ${
            isWideStage ? 'section-stage--wide' : ''
          } ${isExiting ? 'section-stage--exiting' : 'section-stage--entering'}`}
        >
          {activeSection === 'landing' && (
            <LandingSection onOpenSurprise={() => transitionTo('chapter-1')} />
          )}

          {activeSection === 'chapter-1' && (
            <ChapterOneSection
              onBackToCover={() => transitionTo('landing')}
              onContinueStory={() => transitionTo('chapter-2')}
            />
          )}

          {activeSection === 'chapter-2' && (
            <ChapterTwoSection
              onBackToChapterOne={() => transitionTo('chapter-1')}
              onBackToCover={() => transitionTo('landing')}
              onContinueStory={() => transitionTo('chapter-3')}
            />
          )}

          {activeSection === 'chapter-3' && (
            <ChapterThreeSection
              onBackToChapterTwo={() => transitionTo('chapter-2')}
              onBackToCover={() => transitionTo('landing')}
              onContinueStory={() => transitionTo('chapter-4')}
            />
          )}

          {activeSection === 'chapter-4' && (
            <ChapterFourSection
              onBackToChapterThree={() => transitionTo('chapter-3')}
              onBackToCover={() => transitionTo('landing')}
              onContinueStory={() => transitionTo('chapter-5')}
            />
          )}

          {activeSection === 'chapter-5' && (
            <ChapterFiveSection
              onBackToChapterFour={() => transitionTo('chapter-4')}
              onBackToCover={() => transitionTo('landing')}
              onContinueStory={() => transitionTo('chapter-6')}
            />
          )}

          {activeSection === 'chapter-6' && (
            <ChapterSixSection
              onBackToChapterFive={() => transitionTo('chapter-5')}
              onBackToCover={() => transitionTo('landing')}
              onContinueStory={() => transitionTo('chapter-7-placeholder')}
            />
          )}

          {activeSection === 'chapter-7-placeholder' && (
            <ChapterSevenSection
              onBackToChapterSix={() => transitionTo('chapter-6')}
              onBackToCover={() => transitionTo('landing')}
            />
          )}
        </div>
      </main>
    </>
  );
}
