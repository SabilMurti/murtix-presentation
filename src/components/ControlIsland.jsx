import {
  ArrowLeft,
  ArrowRight,
  CornersIn,
  CornersOut,
  NotePencil,
  Pause,
  Play,
  ArrowCounterClockwise,
  SquaresFour,
} from '@phosphor-icons/react';

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function ControlIsland({
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
  notesOpen,
  onToggleNotes,
  gridOpen,
  onToggleGrid,
  isFullscreen,
  onToggleFullscreen,
  elapsedSeconds,
  timerRunning,
  onToggleTimer,
  onResetTimer,
}) {
  const progressPct = ((currentIndex + 1) / totalSlides) * 100;
  const isNearEnd = elapsedSeconds >= 40 * 60;
  const isOvertime = elapsedSeconds > 45 * 60;

  return (
    <nav
      aria-label="Kontrol Presentasi"
      className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex justify-center px-2 sm:px-3 pointer-events-none"
    >
      <div className="pointer-events-auto isolate w-full max-w-2xl rounded-full bg-[#FFFFFF]/98 ring-1 ring-[#111111]/10 px-2 sm:px-2.5 py-1.5 shadow-[0_8px_28px_rgba(17,17,17,0.08)]">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Navigation prev / counter / next */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              aria-label="Slide sebelumnya"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FDFBF7] text-[#111111] transition-all duration-300 ease-haptic hover:bg-[#111111] hover:text-[#FFFFFF] disabled:opacity-35 disabled:hover:bg-[#FDFBF7] disabled:hover:text-[#111111] cursor-pointer"
            >
              <ArrowLeft size={14} weight="bold" />
            </button>

            <div className="flex flex-col items-center px-1.5 sm:px-2 min-w-[3.75rem] sm:min-w-[4.5rem]">
              <span className="font-mono text-xs font-semibold text-[#111111] tabular-nums-strict">
                {String(currentIndex + 1).padStart(2, '0')}
                <span className="text-[#787774]"> / {String(totalSlides).padStart(2, '0')}</span>
              </span>
              <div className="mt-1 h-[2px] w-12 overflow-hidden rounded-full bg-[#EAEAEA]">
                <div
                  className="h-full bg-[#111111] transition-all duration-500 ease-editorial"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="Slide berikutnya"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-[#FDFBF7] transition-all duration-300 ease-haptic hover:bg-[#2F3437] active:scale-95 disabled:opacity-35 cursor-pointer"
            >
              <ArrowRight size={14} weight="bold" />
            </button>
          </div>

          {/* 45-Minute Stage Timer */}
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#F7F6F3] px-2.5 py-1">
            <span
              className={`font-mono text-xs font-semibold tabular-nums-strict ${
                isOvertime
                  ? 'text-[#9F2F2D]'
                  : isNearEnd
                  ? 'text-[#956400]'
                  : 'text-[#111111]'
              }`}
              title="Timer Presentasi 45 Menit"
            >
              {formatClock(elapsedSeconds)}
              <span className="text-[#787774] font-normal"> / 45:00</span>
            </span>
            <button
              type="button"
              onClick={onToggleTimer}
              aria-label={timerRunning ? 'Jeda timer' : 'Mulai timer'}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFFFFF] border border-[#EAEAEA] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              {timerRunning ? <Pause size={11} weight="bold" /> : <Play size={11} weight="bold" />}
            </button>
            <button
              type="button"
              onClick={onResetTimer}
              aria-label="Reset timer"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFFFFF] border border-[#EAEAEA] text-[#787774] hover:text-[#111111] transition-colors cursor-pointer"
            >
              <ArrowCounterClockwise size={11} weight="bold" />
            </button>
          </div>

          {/* Presenter Utilities: Notes (N), Grid (G), Fullscreen (F) */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleNotes}
              aria-label="Toggle Catatan Pembicara (N)"
              title="Catatan Pembicara (N)"
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-300 ease-haptic cursor-pointer ${
                notesOpen
                  ? 'bg-[#111111] text-[#FDFBF7]'
                  : 'border border-[#EAEAEA] bg-[#FDFBF7] text-[#2F3437] hover:bg-[#F7F6F3]'
              }`}
            >
              <NotePencil size={14} weight="bold" />
              <span className="hidden md:inline">Catatan</span>
            </button>

            <button
              type="button"
              onClick={onToggleGrid}
              aria-label="Ikhtisar Slide (G)"
              title="Ikhtisar Slide (G)"
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-300 ease-haptic cursor-pointer ${
                gridOpen
                  ? 'bg-[#111111] text-[#FDFBF7]'
                  : 'border border-[#EAEAEA] bg-[#FDFBF7] text-[#2F3437] hover:bg-[#F7F6F3]'
              }`}
            >
              <SquaresFour size={14} weight="bold" />
              <span className="hidden md:inline">Kisi</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label="Layar Penuh (F)"
              title="Layar Penuh (F)"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FDFBF7] text-[#2F3437] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] cursor-pointer"
            >
              {isFullscreen ? (
                <CornersIn size={14} weight="bold" />
              ) : (
                <CornersOut size={14} weight="bold" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
