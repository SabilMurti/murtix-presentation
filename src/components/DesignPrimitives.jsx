import { ArrowUpRight, MagnifyingGlassPlus, X } from '@phosphor-icons/react';

const PASTEL_STYLES = {
  sage: 'bg-[#EDF3EC] text-[#346538] ring-1 ring-[#346538]/12',
  sky: 'bg-[#E1F3FE] text-[#1F6C9F] ring-1 ring-[#1F6C9F]/12',
  ochre: 'bg-[#FBF3DB] text-[#956400] ring-1 ring-[#956400]/15',
  rose: 'bg-[#FDEBEC] text-[#9F2F2D] ring-1 ring-[#9F2F2D]/12',
  neutral: 'bg-[#F7F6F3] text-[#2F3437] ring-1 ring-[#111111]/8',
};

export function PastelTag({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex max-w-full shrink-0 sm:whitespace-nowrap items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] leading-snug ${PASTEL_STYLES[tone] || PASTEL_STYLES.neutral} ${className}`}
    >
      {children}
    </span>
  );
}

export function DoubleBezel({
  children,
  className = '',
  innerClassName = '',
  highlighted = false,
  outerRadius = 'rounded-[1.5rem]',
  innerRadius = 'rounded-[calc(1.5rem-0.375rem)]',
}) {
  return (
    <div
      className={`min-w-0 p-1.5 ${outerRadius} transition-transform duration-500 ease-haptic ${
        highlighted
          ? 'bg-[#111111]/[0.06] ring-1 ring-[#111111]/20'
          : 'bg-[#111111]/[0.03] ring-1 ring-[#111111]/[0.07]'
      } ${className}`}
    >
      <div
        className={`h-full min-w-0 bg-[#FFFFFF] ring-1 ring-[#EAEAEA] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] ${innerRadius} ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

export function FauxOsWindow({
  url,
  title,
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/10]',
  compactChrome = false,
  onInspect,
  className = '',
}) {
  return (
    <DoubleBezel className={className} innerClassName="overflow-hidden flex flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-[#EAEAEA] bg-[#FBFBFA] px-3 py-2">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D9D8D4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D9D8D4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D9D8D4]" />
        </div>
        <div className="min-w-0 flex-1 max-w-[75%] text-center truncate rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] text-[#787774]">
          {url}
        </div>
        {onInspect ? (
          <button
            type="button"
            onClick={() => onInspect({ src, alt, title: title || url, caption })}
            className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-medium text-[#2F3437] transition-colors duration-300 ease-haptic hover:bg-[#111111] hover:text-[#FFFFFF] cursor-pointer shrink-0"
            title="Perbesar tampilan"
            aria-label={`Perbesar ${title || url}`}
          >
            <MagnifyingGlassPlus size={13} weight="bold" />
            {!compactChrome && <span className="hidden sm:inline">Perbesar</span>}
          </button>
        ) : (
          <div className="w-7 shrink-0" />
        )}
      </div>

      <div
        className={`group relative w-full ${aspectClass} overflow-hidden bg-[#F7F6F3] ${
          onInspect ? 'cursor-zoom-in' : ''
        }`}
        onClick={() => onInspect?.({ src, alt, title: title || url, caption })}
      >
        <img
          src={src}
          alt={alt}
          loading="eager"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-haptic group-hover:scale-[1.02]"
        />
      </div>

      {caption && (
        <div className="border-t border-[#EAEAEA] bg-[#FFFFFF] px-3.5 py-2 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#2F3437] truncate">{title}</span>
          {!compactChrome && (
            <span className="hidden sm:inline text-[11px] text-[#787774] truncate shrink-0">
              {caption}
            </span>
          )}
        </div>
      )}
    </DoubleBezel>
  );
}

export function MobileFrame({ src, alt, label, onInspect, className = '' }) {
  return (
    <DoubleBezel
      className={className}
      outerRadius="rounded-[2rem]"
      innerRadius="rounded-[calc(2rem-0.375rem)]"
      innerClassName="overflow-hidden flex flex-col bg-[#111111]"
    >
      <div className="flex items-center justify-center bg-[#181817] py-2">
        <span className="h-1.5 w-14 rounded-full bg-[#3A3A38]" aria-hidden="true" />
      </div>
      <div
        className={`group relative aspect-[9/17.5] w-full overflow-hidden bg-[#FDFBF7] ${
          onInspect ? 'cursor-zoom-in' : ''
        }`}
        onClick={() => onInspect?.({ src, alt, title: label || alt, caption: 'Tampilan layar HP pembeli' })}
      >
        <img
          src={src}
          alt={alt}
          loading="eager"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-haptic group-hover:scale-[1.03]"
        />
      </div>
      {label && (
        <div className="bg-[#FFFFFF] border-t border-[#EAEAEA] px-3 py-2 text-center font-mono text-[10px] font-medium text-[#787774]">
          {label}
        </div>
      )}
    </DoubleBezel>
  );
}

export function KbdKey({ children }) {
  return (
    <kbd className="inline-flex min-w-[1.5rem] items-center justify-center rounded border border-[#EAEAEA] bg-[#F7F6F3] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#2F3437]">
      {children}
    </kbd>
  );
}

export function EditorialButton({
  href,
  onClick,
  children,
  variant = 'dark',
  external = false,
  className = '',
}) {
  const isDark = variant === 'dark';
  const baseClass = `group inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 text-sm font-semibold transition-all duration-500 ease-haptic active:scale-[0.98] cursor-pointer ${
    isDark
      ? 'bg-[#111111] text-[#FDFBF7] hover:bg-[#262624]'
      : 'bg-[#FFFFFF] text-[#111111] ring-1 ring-[#111111]/15 hover:bg-[#F7F6F3]'
  } ${className}`;

  const iconBubbleClass = `flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-500 ease-haptic group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${
    isDark ? 'bg-[#FFFFFF]/14 text-[#FDFBF7]' : 'bg-[#111111]/[0.06] text-[#111111]'
  }`;

  const content = (
    <>
      <span>{children}</span>
      <span className={iconBubbleClass} aria-hidden="true">
        <ArrowUpRight size={15} weight="bold" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}

export function ScreenshotLightbox({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/75 backdrop-blur-md p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-6xl w-full overflow-hidden rounded-2xl bg-[#FDFBF7] ring-1 ring-[#FFFFFF]/20 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#EAEAEA] bg-[#FFFFFF] px-4 sm:px-5 py-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#111111] truncate">{item.title}</p>
            {item.caption && <p className="text-xs text-[#787774] truncate">{item.caption}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#EAEAEA] bg-[#F7F6F3] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] cursor-pointer"
            aria-label="Tutup tampilan perbesar"
          >
            <X size={16} weight="bold" />
          </button>
        </div>
        <div className="overflow-auto bg-[#F7F6F3] p-4 flex items-center justify-center">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[76vh] w-auto rounded-lg border border-[#EAEAEA] object-contain"
          />
        </div>
      </div>
    </div>
  );
}
