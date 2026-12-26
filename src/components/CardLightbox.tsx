import { useEffect, useState } from 'react';
import { Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import { WEDDING } from '../data/wedding';

interface CardLightboxProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
  isDownloading: boolean;
}

export function CardLightbox({
  open,
  onClose,
  onDownload,
  isDownloading,
}: CardLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) {
      setZoomed(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full screen wedding invitation card"
      className="no-print fixed inset-0 z-50 flex flex-col bg-[#141A14]/94 text-[#F9F8F4] backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/12 px-4 py-3 sm:px-6">
        <p className="truncate font-serif text-lg tracking-wide text-[#F9F8F4] sm:text-xl">
          {WEDDING.coupleShort} — {WEDDING.dateDisplay}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/20 px-3 py-2 text-xs font-medium text-[#F9F8F4] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {zoomed ? (
              <>
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
                <span>Fit</span>
              </>
            ) : (
              <>
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
                <span>Zoom</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={isDownloading}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#F9F8F4] px-3.5 py-2 text-xs font-medium text-[#1D241C] transition-colors hover:bg-[#EBE8DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{isDownloading ? 'Saving…' : 'Download'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full screen viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-[#F9F8F4] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className={`flex-1 overflow-auto p-4 sm:p-8 ${
          zoomed ? 'flex items-start justify-center' : 'flex items-center justify-center'
        }`}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <img
          src={WEDDING.cardImagePath}
          alt={`Wedding invitation card for ${WEDDING.title}`}
          referrerPolicy="no-referrer"
          onClick={() => setZoomed((prev) => !prev)}
          className={`rounded-sm shadow-2xl transition-transform duration-200 ease-out ${
            zoomed
              ? 'w-[900px] max-w-none cursor-zoom-out'
              : 'max-h-full max-w-full object-contain cursor-zoom-in'
          }`}
        />
      </div>
    </div>
  );
}
