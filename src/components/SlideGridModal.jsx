import { Clock, X } from '@phosphor-icons/react';

export default function SlideGridModal({ open, onClose, slides, currentIndex, onSelectSlide }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/65 backdrop-blur-md p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Ikhtisar Seluruh Slide"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[86vh] overflow-hidden rounded-2xl bg-[#FDFBF7] ring-1 ring-[#EAEAEA] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#EAEAEA] bg-[#FFFFFF] px-4 sm:px-6 py-4">
          <div className="min-w-0">
            <h2 className="font-editorial text-xl sm:text-2xl font-medium text-[#111111]">
              Ikhtisar Presentasi 45 Menit
            </h2>
            <p className="text-xs text-[#787774] mt-0.5">
              Klik slide mana saja untuk lompat langsung — berguna saat sesi Live Demo atau Q&amp;A.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup kisi slide"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#EAEAEA] bg-[#F7F6F3] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X size={15} weight="bold" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {slides.map((s, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
                className={`text-left rounded-xl p-4 transition-all duration-300 ease-haptic cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FDFBF7] ring-1 ring-[#111111]'
                    : 'bg-[#FFFFFF] text-[#111111] ring-1 ring-[#EAEAEA] hover:ring-[#111111]/30 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums-strict ${
                      active ? 'text-[#FDFBF7]/70' : 'text-[#787774]'
                    }`}
                  >
                    {String(s.id).padStart(2, '0')}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[11px] ${
                      active ? 'text-[#FDFBF7]/75' : 'text-[#787774]'
                    }`}
                  >
                    <Clock size={11} weight="bold" />
                    {s.timeCue}
                  </span>
                </div>
                <p className="font-semibold text-sm">{s.shortTitle}</p>
                <p
                  className={`mt-1.5 text-xs line-clamp-2 leading-relaxed ${
                    active ? 'text-[#FDFBF7]/80' : 'text-[#787774]'
                  }`}
                >
                  {s.speakerNotes[0]}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
