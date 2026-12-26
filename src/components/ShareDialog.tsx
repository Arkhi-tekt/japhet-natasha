import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Share2, X } from 'lucide-react';
import { buildShareMessage, copyTextToClipboard, WEDDING } from '../data/wedding';

interface ShareDialogProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
}

export function ShareDialog({ open, onClose, shareUrl }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setCopied(false);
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

  const message = buildShareMessage(shareUrl);
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(
    `Wedding Invitation: ${WEDDING.title}`
  )}&body=${encodeURIComponent(message)}`;
  const canUseNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: `${WEDDING.coupleShort} – Wedding Invitation`,
        text: `You are cordially invited to the wedding of ${WEDDING.title} on ${WEDDING.dateDisplay} at ${WEDDING.venueFull}.`,
        url: shareUrl,
      });
    } catch {
      // User cancelled native share sheet
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share wedding invitation"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#141A14]/55 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-md border border-[#DEDAD0] bg-[#F9F8F4] p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-[#DEDAD0] pb-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#555E53] uppercase">
              Share Link
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#1D241C]">
              Send this invitation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#555E53] transition-colors hover:bg-[#EFECE3] hover:text-[#1D241C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#555E53]">
          Copy the clickable link below or send it directly to family and friends so they can view and download the card.
        </p>

        <div className="mt-4 flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={shareUrl}
            aria-label="Invitation link"
            onFocus={(event) => event.currentTarget.select()}
            className="min-h-[44px] flex-1 truncate rounded-md border border-[#DEDAD0] bg-white px-3 text-sm text-[#1D241C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#234F21] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1A3C19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5 grid gap-2.5 border-t border-[#DEDAD0] pt-5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-md border border-[#234F21]/30 bg-white px-4 text-sm font-medium text-[#1D241C] transition-colors hover:border-[#234F21] hover:bg-[#F1EFE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
          >
            <MessageCircle className="h-4 w-4 text-[#234F21]" aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </a>

          <a
            href={emailHref}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-md border border-[#DEDAD0] bg-white px-4 text-sm font-medium text-[#1D241C] transition-colors hover:bg-[#F1EFE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
          >
            <Mail className="h-4 w-4 text-[#555E53]" aria-hidden="true" />
            <span>Send by Email</span>
          </a>

          {canUseNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-md border border-[#DEDAD0] bg-transparent px-4 text-sm font-medium text-[#1D241C] transition-colors hover:bg-[#F1EFE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] cursor-pointer"
            >
              <Share2 className="h-4 w-4 text-[#555E53]" aria-hidden="true" />
              <span>More sharing options</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
