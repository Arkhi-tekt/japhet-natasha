export const WEDDING = {
  groom: 'Japhet Hanabuluba',
  bride: 'Natasha Mambo',
  coupleShort: 'Japhet & Natasha',
  title: 'Japhet Hanabuluba & Natasha Mambo',
  invitationLine: 'You are cordially invited to the wedding of',
  dateDisplay: 'Sunday, 03 January 2027',
  dayNumber: '03',
  monthYear: 'January, 2027',
  weekday: 'Sunday',
  timeDisplay: 'Four o’clock in the afternoon',
  timeShort: '4:00 PM CAT',
  venue: 'Unique Events',
  area: 'Chalala, Lusaka',
  venueFull: 'Unique Events, Chalala, Lusaka',
  giftNote: 'Presents in monetary form will be highly appreciated',
  directionsText:
    'Shantumbo Road. Turn right at ZESCO, then take the immediate first right. The venue will be on your right.',
  directionsSteps: [
    'Take Shantumbo Road toward Chalala, Lusaka.',
    'Turn right at ZESCO.',
    'Take the immediate first right.',
    'The venue, Unique Events, will be on your right.',
  ],
  cardImagePath: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20261224-WA0000.jpg_079baa66.jpeg`,
  downloadFileName: 'Japhet-and-Natasha-Wedding-Invitation.jpg',
  // Sunday, 03 January 2027 at 16:00 Africa/Lusaka (UTC+2) = 14:00 UTC
  startUtcIso: '2027-01-03T14:00:00Z',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Unique+Events+Chalala+Shantumbo+Road+Lusaka+Zambia',
  googleCalendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=Wedding+of+Japhet+Hanabuluba+%26+Natasha+Mambo' +
    '&dates=20270103T140000Z/20270103T180000Z' +
    '&details=' +
    encodeURIComponent(
      'You are cordially invited to the wedding of Japhet Hanabuluba and Natasha Mambo.\n\n' +
        'Directions: Shantumbo Road. Turn right at ZESCO, then take the immediate first right. The venue will be on your right.\n\n' +
        '“Presents in monetary form will be highly appreciated”'
    ) +
    '&location=' +
    encodeURIComponent('Unique Events, Chalala, Lusaka, Zambia'),
};

export function buildShareMessage(shareUrl: string): string {
  return [
    `You are cordially invited to the wedding of ${WEDDING.groom} & ${WEDDING.bride}.`,
    '',
    `Date: ${WEDDING.dateDisplay}`,
    `Time: ${WEDDING.timeShort} (${WEDDING.timeDisplay})`,
    `Venue: ${WEDDING.venueFull}`,
    '',
    `View and download the invitation card:`,
    shareUrl,
  ].join('\n');
}

export async function downloadInvitationCard(): Promise<'downloaded' | 'error'> {
  try {
    const response = await fetch(WEDDING.cardImagePath);
    if (!response.ok) {
      throw new Error('Failed to load invitation image');
    }
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = WEDDING.downloadFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
    return 'downloaded';
  } catch {
    // Fallback direct anchor download
    try {
      const link = document.createElement('a');
      link.href = WEDDING.cardImagePath;
      link.download = WEDDING.downloadFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return 'downloaded';
    } catch {
      return 'error';
    }
  }
}

export function downloadCalendarInvite(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Japhet & Natasha Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:japhet-natasha-20270103@wedding-invitation',
    'DTSTAMP:20261226T000000Z',
    'DTSTART:20270103T140000Z',
    'DTEND:20270103T180000Z',
    'SUMMARY:Wedding of Japhet Hanabuluba & Natasha Mambo',
    'LOCATION:Unique Events\\, Chalala\\, Lusaka\\, Zambia',
    'DESCRIPTION:You are cordially invited to the wedding of Japhet Hanabuluba and Natasha Mambo.\\n\\nDirections: Shantumbo Road. Turn right at ZESCO\\, then take the immediate first right. The venue will be on your right.\\n\\n"Presents in monetary form will be highly appreciated"',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Japhet-and-Natasha-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 2500);
}

export function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export interface CountdownState {
  phase: 'upcoming' | 'today' | 'past';
  days: number;
  hours: number;
  minutes: number;
}

export function computeCountdown(nowMs: number = Date.now()): CountdownState {
  const targetMs = new Date(WEDDING.startUtcIso).getTime();
  const diffMs = targetMs - nowMs;

  if (diffMs > 0) {
    const totalMinutes = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const minutes = totalMinutes % 60;
    return { phase: 'upcoming', days, hours, minutes };
  }

  // Within the wedding day window (up to 10 hours after start)
  if (diffMs > -10 * 60 * 60 * 1000) {
    return { phase: 'today', days: 0, hours: 0, minutes: 0 };
  }

  return { phase: 'past', days: 0, hours: 0, minutes: 0 };
}
