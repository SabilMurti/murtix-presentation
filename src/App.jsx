import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SLIDES_META } from './data/slidesData.js';
import ControlIsland from './components/ControlIsland.jsx';
import PresenterNotesDrawer from './components/PresenterNotesDrawer.jsx';
import SlideGridModal from './components/SlideGridModal.jsx';
import { ScreenshotLightbox } from './components/DesignPrimitives.jsx';
import {
  SlideCover,
  SlideOriginStory,
  SlidePhilosophy,
  SlideRealityBento,
  SlideShowcaseAdmin,
  SlideShowcaseEcosystem,
  SlideShowcaseStorefront,
} from './slides/SlidesPart1.jsx';
import {
  SlideClosing,
  SlideComparisonTable,
  SlideLiveDemo,
  SlidePricing,
  SlideRegisterTrial,
  SlideTrialCollective,
} from './slides/SlidesPart2.jsx';

function parseInitialSlide() {
  if (typeof window === 'undefined') return 0;
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (!match) return 0;
  const parsed = Number(match[1]) - 1;
  if (Number.isInteger(parsed) && parsed >= 0 && parsed < SLIDES_META.length) {
    return parsed;
  }
  return 0;
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(parseInitialSlide);
  const [direction, setDirection] = useState(1);
  const [notesOpen, setNotesOpen] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const stageRef = useRef(null);
  const currentIndexRef = useRef(currentIndex);
  const touchStart = useRef(null);

  const totalSlides = SLIDES_META.length;

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const goToSlide = useCallback(
    (targetIdx) => {
      const prev = currentIndexRef.current;
      const clamped = Math.max(0, Math.min(totalSlides - 1, targetIdx));
      if (clamped !== prev) {
        currentIndexRef.current = clamped;
        setDirection(clamped > prev ? 1 : -1);
        setCurrentIndex(clamped);
      }
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    goToSlide(currentIndexRef.current + 1);
  }, [goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(currentIndexRef.current - 1);
  }, [goToSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Browser may deny fullscreen outside direct gesture; ignore gracefully
    }
  }, []);

  // Sync URL hash (outbound + inbound hashchange)
  useEffect(() => {
    const hash = `#slide-${currentIndex + 1}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  }, [currentIndex]);

  useEffect(() => {
    const onHashChange = () => {
      goToSlide(parseInitialSlide());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [goToSlide]);

  // Listen to fullscreen state changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // 45-Minute Presenter Timer
  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Keyboard & Wireless Clicker shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'Escape') {
        if (lightboxItem) {
          setLightboxItem(null);
        } else if (gridOpen) {
          setGridOpen(false);
        } else if (notesOpen) {
          setNotesOpen(false);
        }
        return;
      }

      if (lightboxItem) return;

      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setGridOpen((v) => !v);
        return;
      }

      if (gridOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (e.key === ' ' && tag === 'button') return;
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesOpen((v) => !v);
      } else if (/^[1-9]$/.test(e.key)) {
        const target = Number(e.key) - 1;
        if (target < totalSlides) {
          e.preventDefault();
          goToSlide(target);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, goToSlide, gridOpen, lightboxItem, notesOpen, toggleFullscreen, totalSlides]);

  // GSAP staggered entry transition (GPU-safe transform & opacity only)
  useLayoutEffect(() => {
    const root = stageRef.current;
    if (!root) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const items = root.querySelectorAll('.stagger-item');
      if (!items.length) return;
      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 14,
          x: direction * 8,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.55,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, root);

    return () => ctx.revert();
  }, [currentIndex, direction]);

  const handleTouchStart = (e) => {
    if (notesOpen || gridOpen || lightboxItem) {
      touchStart.current = null;
      return;
    }
    if (e.target?.closest?.('[data-scroll-x="true"]')) {
      touchStart.current = null;
      return;
    }
    const touch = e.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (e) => {
    if (!touchStart.current) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      touchStart.current = null;
      return;
    }
    const dx = touchStart.current.x - touch.clientX;
    const dy = touchStart.current.y - touch.clientY;
    touchStart.current = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx > 0) goNext();
      else goPrev();
    }
  };

  const renderActiveSlide = () => {
    switch (currentIndex) {
      case 0:
        return <SlideCover onGoToSlide={goToSlide} />;
      case 1:
        return <SlideOriginStory />;
      case 2:
        return <SlideRealityBento />;
      case 3:
        return <SlidePhilosophy />;
      case 4:
        return <SlideShowcaseStorefront onInspect={setLightboxItem} />;
      case 5:
        return <SlideShowcaseAdmin onInspect={setLightboxItem} />;
      case 6:
        return <SlideShowcaseEcosystem onInspect={setLightboxItem} />;
      case 7:
        return <SlideTrialCollective />;
      case 8:
        return <SlidePricing />;
      case 9:
        return <SlideComparisonTable />;
      case 10:
        return <SlideLiveDemo />;
      case 11:
        return <SlideRegisterTrial />;
      case 12:
        return <SlideClosing />;
      default:
        return <SlideCover onGoToSlide={goToSlide} />;
    }
  };

  const activeMeta = SLIDES_META[currentIndex];
  const nextMeta = SLIDES_META[currentIndex + 1] || null;

  return (
    <div
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#FDFBF7] text-[#111111]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="ambient-warmth" aria-hidden="true" />
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* Main Projector 16:9 Stage (responsive vertical stack on mobile) */}
      <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[1360px] flex-col justify-center px-4 sm:px-8 lg:px-10 pt-4 sm:pt-5 lg:pt-6 pb-20">
        <div
          ref={stageRef}
          key={currentIndex}
          data-testid={`slide-stage-${currentIndex + 1}`}
          className="w-full min-h-[calc(100dvh-7.5rem)] lg:min-h-[600px] flex flex-col justify-between"
        >
          {renderActiveSlide()}
        </div>
      </main>

      <ControlIsland
        currentIndex={currentIndex}
        totalSlides={totalSlides}
        onPrev={goPrev}
        onNext={goNext}
        notesOpen={notesOpen}
        onToggleNotes={() => setNotesOpen((v) => !v)}
        gridOpen={gridOpen}
        onToggleGrid={() => setGridOpen((v) => !v)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        elapsedSeconds={elapsedSeconds}
        timerRunning={timerRunning}
        onToggleTimer={() => setTimerRunning((v) => !v)}
        onResetTimer={() => {
          setTimerRunning(false);
          setElapsedSeconds(0);
        }}
      />

      <PresenterNotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        slideMeta={activeMeta}
        nextSlideMeta={nextMeta}
        onJumpToSlide={goToSlide}
      />

      <SlideGridModal
        open={gridOpen}
        onClose={() => setGridOpen(false)}
        slides={SLIDES_META}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
      />

      <ScreenshotLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
