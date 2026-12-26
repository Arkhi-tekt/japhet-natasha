/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  CalendarPlus,
  Check,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  Printer,
  Share2,
} from 'lucide-react';
import { CardLightbox } from './components/CardLightbox';
import { ShareDialog } from './components/ShareDialog';
import {
  computeCountdown,
  copyTextToClipboard,
  downloadCalendarInvite,
  downloadInvitationCard,
  WEDDING,
} from './data/wedding';

export default function App() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [linkCopied, setLinkCopied] = useState(false);
  const [directionsCopied, setDirectionsCopied] = useState(false);
  const [calendarSaved, setCalendarSaved] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [countdown, setCountdown] = useState(() => computeCountdown());
  const [shareUrl, setShareUrl] = useState(() =>
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : ''
  );

  useEffect(() => {
    setShareUrl(`${window.location.origin}${window.location.pathname}`);
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const handleDownload = useCallback(async () => {
    if (isDownloading) {
      return;
    }
    setIsDownloading(true);
    setDownloadStatus('idle');
    const result = await downloadInvitationCard();
    setIsDownloading(false);
    setDownloadStatus(result === 'downloaded' ? 'done' : 'error');
    window.setTimeout(() => setDownloadStatus('idle'), 3000);
  }, [isDownloading]);

  const handleCopyLink = useCallback(async () => {
    const url = shareUrl || `${window.location.origin}${window.location.pathname}`;
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2600);
    }
  }, [shareUrl]);

  const handleCopyDirections = useCallback(async () => {
    const text = `${WEDDING.venueFull}\n${WEDDING.directionsText}`;
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setDirectionsCopied(true);
      window.setTimeout(() => setDirectionsCopied(false), 2600);
    }
  }, []);

  const handleCalendarDownload = useCallback(() => {
    downloadCalendarInvite();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 2600);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <>
      <div className="no-print flex min-h-screen flex-col bg-[#F9F8F4] text-[#1D241C]">
        {/* Top Bar Contract: 3 single-line zones */}
        <header className="sticky top-0 z-30 border-b border-[#DEDAD0]/90 bg-[#F9F8F4]/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            <a
              href="#invitation"
              className="font-serif text-xl font-semibold tracking-tight text-[#1D241C] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
            >
              {WEDDING.coupleShort}
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#555E53]"
            >
              <a
                href="#invitation"
                className="transition-colors hover:text-[#1D241C] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234F21]"
              >
                Invitation
              </a>
              <a
                href="#details"
                className="transition-colors hover:text-[#1D241C] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234F21]"
              >
                Details
              </a>
              <a
                href="#directions"
                className="transition-colors hover:text-[#1D241C] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234F21]"
              >
                Directions
              </a>
            </nav>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#234F21] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1A3C19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 disabled:opacity-65 cursor-pointer"
            >
              {downloadStatus === 'done' ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isDownloading ? 'Saving…' : 'Download Card'}</span>
                </>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero / Archival Invitation Showcase */}
          <section
            id="invitation"
            className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Focal Anchor: Framed Invitation Card */}
              <div className="lg:col-span-6">
                <figure className="mx-auto max-w-[490px] lg:max-w-none">
                  <div className="relative overflow-hidden border border-[#DEDAD0] bg-white p-2.5 card-mat-shadow sm:p-3.5">
                    {imageFailed ? (
                      <div className="flex aspect-[2/3] w-full flex-col items-center justify-center border border-[#DEDAD0] bg-[#F1EFE7] px-8 text-center">
                        <p className="text-xs tracking-widest text-[#555E53] uppercase">
                          {WEDDING.invitationLine}
                        </p>
                        <p className="mt-4 font-serif text-4xl font-medium text-[#1D241C]">
                          {WEDDING.groom}
                        </p>
                        <p className="my-2 font-serif text-lg text-[#A6853C]">and</p>
                        <p className="font-serif text-4xl font-medium text-[#1D241C]">
                          {WEDDING.bride}
                        </p>
                        <p className="mt-6 text-sm font-medium text-[#234F21]">
                          {WEDDING.dateDisplay} · {WEDDING.timeShort}
                        </p>
                        <p className="mt-1 text-sm text-[#555E53]">{WEDDING.venueFull}</p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label="Open full screen wedding invitation card"
                        className="group relative block w-full overflow-hidden bg-[#F4F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] cursor-zoom-in"
                      >
                        <img
                          src={WEDDING.cardImagePath}
                          alt={`Wedding invitation card for ${WEDDING.title} on ${WEDDING.dateDisplay} at ${WEDDING.venueFull}`}
                          referrerPolicy="no-referrer"
                          onError={() => setImageFailed(true)}
                          className="block h-auto w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.012]"
                        />
                      </button>
                    )}
                  </div>

                  <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#555E53]">
                    <span className="font-serif text-sm italic">
                      Official wedding invitation card
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-[#234F21] transition-colors hover:text-[#1A3C19] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View full screen</span>
                    </button>
                  </figcaption>
                </figure>
              </div>

              {/* Right Column: Editorial Summary & Primary Actions */}
              <div className="lg:col-span-6">
                <p className="text-xs font-medium tracking-[0.14em] text-[#555E53] uppercase">
                  Wedding Invitation <span aria-hidden="true">·</span> Lusaka, Zambia
                </p>

                <h1 className="mt-4 font-serif text-[clamp(2.35rem,4vw,3.65rem)] leading-[1.06] font-medium tracking-[-0.01em] text-[#1D241C]">
                  {WEDDING.groom}
                  <span className="mx-2.5 inline-block font-serif text-[0.6em] font-normal italic text-[#A6853C]">
                    &amp;
                  </span>
                  {WEDDING.bride}
                </h1>

                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#555E53]">
                  {WEDDING.invitationLine} {WEDDING.groom} and {WEDDING.bride}. Tap below to download a copy of the card, share this link, or save the date to your calendar.
                </p>

                {/* Accession Metadata List */}
                <dl className="mt-8 divide-y divide-[#DEDAD0] border-y border-[#DEDAD0]">
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-xs font-medium tracking-[0.1em] text-[#555E53] uppercase">
                      Date
                    </dt>
                    <dd className="text-sm font-medium text-[#1D241C] tabular-nums sm:col-span-2">
                      {WEDDING.dateDisplay}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-xs font-medium tracking-[0.1em] text-[#555E53] uppercase">
                      Time
                    </dt>
                    <dd className="text-sm font-medium text-[#1D241C] sm:col-span-2">
                      {WEDDING.timeDisplay} ({WEDDING.timeShort})
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-xs font-medium tracking-[0.1em] text-[#555E53] uppercase">
                      Venue
                    </dt>
                    <dd className="text-sm font-medium text-[#1D241C] sm:col-span-2">
                      {WEDDING.venueFull}
                    </dd>
                  </div>
                </dl>

                {/* Primary & Secondary Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#234F21] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1A3C19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 disabled:opacity-65 cursor-pointer"
                  >
                    {downloadStatus === 'done' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Card downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{isDownloading ? 'Downloading…' : 'Download Card'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShareOpen(true)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#1D241C]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#1D241C] transition-colors hover:border-[#234F21] hover:bg-[#F1EFE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Share2 className="h-4 w-4 text-[#234F21]" aria-hidden="true" />
                    <span>Share Link</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-3.5 py-2.5 text-sm font-medium text-[#234F21] transition-colors hover:bg-[#EFECE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {linkCopied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Link copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy link</span>
                      </>
                    )}
                  </button>
                </div>

                {downloadStatus === 'error' && (
                  <p role="alert" className="mt-3 text-xs text-[#9A3412]">
                    Could not start automatic download. Open the card full screen and long-press or right-click to save.
                  </p>
                )}

                {/* Quiet Tabular Countdown */}
                <div className="mt-8 border-t border-[#DEDAD0] pt-5">
                  {countdown.phase === 'upcoming' && (
                    <p className="text-sm text-[#555E53]">
                      <span className="font-medium text-[#1D241C] tabular-nums">
                        {String(countdown.days).padStart(2, '0')} {countdown.days === 1 ? 'day' : 'days'}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#A6853C]">·</span>
                      <span className="font-medium text-[#1D241C] tabular-nums">
                        {String(countdown.hours).padStart(2, '0')} {countdown.hours === 1 ? 'hour' : 'hours'}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#A6853C]">·</span>
                      <span className="font-medium text-[#1D241C] tabular-nums">
                        {String(countdown.minutes).padStart(2, '0')} min
                      </span>
                      <span className="ml-2">until the ceremony</span>
                    </p>
                  )}
                  {countdown.phase === 'today' && (
                    <p className="text-sm font-medium text-[#234F21]">
                      Today is the wedding day · Ceremony begins at {WEDDING.timeShort}
                    </p>
                  )}
                  {countdown.phase === 'past' && (
                    <p className="text-sm text-[#555E53]">
                      Thank you for celebrating {WEDDING.coupleShort} on {WEDDING.dateDisplay}.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Details & Gift Note Section */}
          <section
            id="details"
            className="border-t border-[#DEDAD0] bg-[#F3F1E9]/65 py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              {/* Centered Editorial Pull Quote for Gift Note */}
              <div className="mx-auto max-w-2xl border-y border-[#DEDAD0] py-8 text-center sm:py-10">
                <p className="text-xs font-medium tracking-[0.14em] text-[#555E53] uppercase">
                  A Note on Gifts
                </p>
                <blockquote className="mt-3 font-serif text-2xl leading-snug italic text-[#1D241C] sm:text-3xl">
                  “{WEDDING.giftNote}”
                </blockquote>
              </div>

              {/* Utility Grid: Calendar & Save Options */}
              <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#555E53] uppercase">
                    01. Save the Date
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-[#1D241C]">
                    Add to your calendar
                  </h2>
                  <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-[#555E53]">
                    Save {WEDDING.dateDisplay} at {WEDDING.timeShort} ({WEDDING.venueFull}) straight to your phone or computer calendar with directions included.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCalendarDownload}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#1D241C]/20 bg-white px-4 py-2 text-sm font-medium text-[#1D241C] transition-colors hover:border-[#234F21] hover:bg-[#F9F8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {calendarSaved ? (
                        <>
                          <Check className="h-4 w-4 text-[#234F21]" aria-hidden="true" />
                          <span>Calendar file saved</span>
                        </>
                      ) : (
                        <>
                          <CalendarPlus className="h-4 w-4 text-[#234F21]" aria-hidden="true" />
                          <span>Download .ics</span>
                        </>
                      )}
                    </button>

                    <a
                      href={WEDDING.googleCalendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#234F21] transition-colors hover:text-[#1A3C19] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
                    >
                      <span>Google Calendar</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#555E53] uppercase">
                    02. Keep a Copy
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-[#1D241C]">
                    Download or print
                  </h2>
                  <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-[#555E53]">
                    Download the full-resolution invitation image to keep offline on your phone or share in chats, or print a clean copy sized to fit a single page.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownload}
                      disabled={isDownloading}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#1D241C]/20 bg-white px-4 py-2 text-sm font-medium text-[#1D241C] transition-colors hover:border-[#234F21] hover:bg-[#F9F8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 disabled:opacity-65 cursor-pointer"
                    >
                      <Download className="h-4 w-4 text-[#234F21]" aria-hidden="true" />
                      <span>Save Image (JPG)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#DEDAD0] bg-transparent px-4 py-2 text-sm font-medium text-[#1D241C] transition-colors hover:bg-[#EFECE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Printer className="h-4 w-4 text-[#555E53]" aria-hidden="true" />
                      <span>Print / Save PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Directions Section */}
          <section
            id="directions"
            className="border-t border-[#DEDAD0] py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#555E53] uppercase">
                    Getting There
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-[#1D241C] sm:text-4xl">
                    {WEDDING.venue}
                  </h2>
                  <p className="mt-2 text-base text-[#555E53]">{WEDDING.area}</p>

                  <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-[#555E53]">
                    {WEDDING.directionsText}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={WEDDING.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#234F21] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1A3C19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDirections}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#DEDAD0] bg-white px-4 py-2.5 text-sm font-medium text-[#1D241C] transition-colors hover:border-[#234F21] hover:bg-[#F1EFE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {directionsCopied ? (
                        <>
                          <Check className="h-4 w-4 text-[#234F21]" aria-hidden="true" />
                          <span>Directions copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#555E53]" aria-hidden="true" />
                          <span>Copy directions</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ol className="divide-y divide-[#DEDAD0] border-y border-[#DEDAD0]">
                    {WEDDING.directionsSteps.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-baseline gap-5 py-5 sm:gap-8"
                      >
                        <span className="font-serif text-2xl font-medium text-[#A6853C] tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <p className="text-base leading-relaxed text-[#1D241C]">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#DEDAD0] bg-[#F3F1E9]/50 py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="text-xs text-[#555E53]">
              <span className="font-serif text-base font-medium text-[#1D241C]">
                {WEDDING.title}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{WEDDING.dateDisplay}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{WEDDING.area}</span>
            </p>

            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#234F21]">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="transition-colors hover:text-[#1A3C19] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
              >
                Share Link
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="transition-colors hover:text-[#1A3C19] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
              >
                Download Card
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="transition-colors hover:text-[#1A3C19] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F21]"
              >
                Full Screen
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Dedicated clean print-only invitation card */}
      <div className="print-only-card hidden">
        <img
          src={WEDDING.cardImagePath}
          alt={`Wedding invitation card for ${WEDDING.title}`}
        />
      </div>

      <CardLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onDownload={handleDownload}
        isDownloading={isDownloading}
      />

      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        shareUrl={shareUrl}
      />
    </>
  );
}
