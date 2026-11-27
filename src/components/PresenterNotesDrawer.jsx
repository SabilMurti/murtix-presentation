import { ArrowRight, Clock, Lightning, X } from '@phosphor-icons/react';
import { KbdKey, PastelTag } from './DesignPrimitives.jsx';

export default function PresenterNotesDrawer({
  open,
  onClose,
  slideMeta,
  nextSlideMeta,
  onJumpToSlide,
}) {
  if (!open || !slideMeta) return null;

  return (
    <aside
      aria-label="Catatan Pembicara"
      className="fixed inset-x-3 sm:left-auto sm:right-4 top-3 sm:top-4 bottom-20 z-40 sm:w-[calc(100%-2rem)] max-w-md rounded-2xl bg-[#FFFFFF]/96 backdrop-blur-xl ring-1 ring-[#111111]/12 shadow-[0_12px_40px_rgba(17,17,17,0.08)] flex flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#EAEAEA] bg-[#F7F6F3] px-4 sm:px-5 py-3.5">
        <div className="flex items-center gap-2 min-w-0">
          <PastelTag tone="ochre" className="shrink-0">
            <Clock size={12} weight="bold" />
            <span>{slideMeta.timeCue}</span>
          </PastelTag>
          <span className="font-mono text-xs font-medium text-[#787774] truncate">
            {slideMeta.shortTitle}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup catatan pembicara"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] text-[#2F3437] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <X size={14} weight="bold" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#787774] mb-2.5">
            Poin Bicara Utama
          </p>
          <ul className="space-y-3">
            {slideMeta.speakerNotes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#2F3437]">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F7F6F3] font-mono text-[11px] font-semibold text-[#111111] ring-1 ring-[#EAEAEA]">
                  {idx + 1}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#EAEAEA] bg-[#EDF3EC]/60 p-3.5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#346538]">
            <Lightning size={13} weight="bold" />
            <span>Aksi Panggung</span>
          </div>
          <p className="text-xs leading-relaxed text-[#2F3437]">{slideMeta.stageAction}</p>
          {slideMeta.stageNextSlideId && onJumpToSlide && (
            <button
              type="button"
              onClick={() => onJumpToSlide(slideMeta.stageNextSlideId - 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] px-3 py-1.5 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#2F3437] cursor-pointer"
            >
              <span>{slideMeta.stageNextLabel}</span>
              <ArrowRight size={13} weight="bold" />
            </button>
          )}
        </div>

        {nextSlideMeta && (
          <div className="border-t border-[#EAEAEA] pt-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#787774]">
              Slide Urutan Berikutnya
            </p>
            <p className="mt-1 text-sm font-semibold text-[#111111]">
              {String(nextSlideMeta.id).padStart(2, '0')} — {nextSlideMeta.shortTitle}
              <span className="ml-2 font-mono text-xs font-normal text-[#787774]">
                ({nextSlideMeta.timeCue})
              </span>
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-[#EAEAEA] bg-[#FBFBFA] px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#787774]">
        <span className="flex items-center gap-1.5">
          <KbdKey>N</KbdKey> Catatan
          <KbdKey>G</KbdKey> Kisi
          <KbdKey>F</KbdKey> Penuh
        </span>
        <span className="flex items-center gap-1.5">
          <KbdKey>PgUp</KbdKey>
          <KbdKey>PgDn</KbdKey> Clicker
        </span>
      </div>
    </aside>
  );
}
