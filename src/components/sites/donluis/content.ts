// Copy and media for Don Luis Cigars (Luis Martínez · Phoenix, Arizona · handmade cigars since 1999).

export const IMG = "/sites/donluis/img";
export const VIDEO = "/sites/donluis/video";

export const BRAND = "Don Luis Cigars";

export const CONTACT = {
  email: "cigars.donluis@gmail.com",
  // Instagram handle without @; the link only shows once it is filled in
  instagram: "",
  phones: [
    { label: "(623) 666-1790", tel: "+16236661790", language: "English" },
    { label: "(786) 538-1114", tel: "+17865381114", language: "Español" },
  ],
};

// Web3Forms key for the contact form; submissions go to CONTACT.email.
// It is public by design (it only allows sending to that inbox).
export const WEB3FORMS_ACCESS_KEY = "d53ae814-7d8d-474f-801a-0b9adc823b2a";

export const emailLabel = CONTACT.email;
export const emailHref = `mailto:${CONTACT.email}`;
export const instagramHref = CONTACT.instagram ? `https://www.instagram.com/${CONTACT.instagram}/` : null;

// Navigation points to homepage sections ("/#…" so links also work from /privacy).
export const links = {
  home: "/",
  services: "/#services",
  about: "/#about",
  gallery: "/#gallery",
  inquire: "/#inquire",
} as const;

export const privacyHref = "/privacy";

// Age gate: shown on every full page load (the answer is not saved). While unconfirmed,
// <html> carries AGE_GATE_ATTR, set before first paint by this script in app/layout.tsx.
export const AGE_GATE_ATTR = "data-age-gate";
export const ageGateScript = `document.documentElement.setAttribute("${AGE_GATE_ATTR}","")`;

export const menuLinks = [
  { no: "01", label: "Home", href: links.home },
  { no: "02", label: "Services", href: links.services },
  { no: "03", label: "About", href: links.about },
  { no: "04", label: "Gallery", href: links.gallery },
  { no: "05", label: "Inquire", href: links.inquire },
];

export const marqueeItems = [
  "Handmade Cigars",
  "Live Cigar Rolling",
  "Weddings",
  "Corporate Events",
  "Private Celebrations",
  "Phoenix, Arizona",
];

// ── Media library ──
type Photo = { src: string; alt: string; width: number; height: number };
const photo = (file: string, alt: string): Photo => ({ src: `${IMG}/${file}`, alt, width: 1448, height: 1086 });

export const photos = {
  handmade: photo("handmade-cigar-rolling.webp", "A cigar being rolled by hand from whole tobacco leaves"),
  live: photo("live-cigar-rolling.webp", "A cigar being rolled live from tobacco leaves at a networking reception"),
  wedding: photo("wedding-live-rolling.webp", "A bride and groom watching a cigar being rolled live at their wedding reception"),
  reception: photo("networking-reception.webp", "Luis Martínez rolling a cigar by hand at an evening reception"),
  midnight: photo("midnight-demonstration.webp", "A cigar being rolled by hand at an outdoor night event"),
};

// Square moments (1254×1254): framed rotator + gallery
const square = (file: string, alt: string): Photo => ({ src: `${IMG}/${file}`, alt, width: 1254, height: 1254 });

export const moments = {
  weddingPortrait: square("wedding-portrait.webp", "Newlyweds enjoying cigars together on their wedding day"),
  share: square("cigar-share.webp", "Two guests sharing a cigar at a night celebration"),
  lighting: square("lounge-lighting.webp", "A guest lighting a cigar with a torch in a cigar lounge"),
  stillLife: square("lounge-still-life.webp", "Premium cigars resting in an ashtray beside an open humidor"),
  amber: square("amber-light.webp", "A guest enjoying a cigar in warm evening light"),
};

export const heroMedia = {
  video: `${VIDEO}/hero.mp4`,
  poster: `${IMG}/hero-poster.webp`,
};

export const founderPhoto = photos.reception;

// Background of the "Perfect Match" panel, split into four strips (4:3 or square)
export const slatsImage = moments.stillLife.src;

export type Experience = {
  no: string;
  title: string;
  body: string;
  note: string;
  cta: string;
  href: string;
  img: Photo;
};

export const experiences: Experience[] = [
  {
    no: "01",
    title: "Handmade Cigars",
    body: "Cigars rolled entirely by hand, with the care and precision Luis Martínez has devoted to his craft since 1999.",
    note: "Since 1999",
    cta: "Inquire",
    href: links.inquire,
    img: photos.handmade,
  },
  {
    no: "02",
    title: "Live Cigar Rolling",
    body: "Your guests watch each cigar take shape, leaf by leaf, in a live experience that becomes part of the celebration.",
    note: "Rolled on site",
    cta: "Inquire",
    href: links.inquire,
    img: photos.live,
  },
  {
    no: "03",
    title: "Weddings & Events",
    body: "Handmade cigars and live rolling for weddings, corporate events, and private celebrations, shaped around your occasion.",
    note: "For every occasion",
    cta: "Inquire",
    href: links.inquire,
    img: photos.wedding,
  },
];

const all = [photos.handmade, photos.live, photos.wedding, photos.reception, photos.midnight];

const allMoments = [moments.weddingPortrait, moments.share, moments.lighting, moments.stillLife, moments.amber];

// Decorative background behind the statement band (10 tiles)
export const collageImages = [...all, ...allMoments].map((p) => p.src.replace(`${IMG}/`, `${IMG}/collage/`));

// Framed photo that crossfades next to the statement
export const rotatorImages = allMoments.map((p) => p.src);

export type NightCard =
  | { kind: "video"; src: string; poster: string; label: string; caption: string }
  | { kind: "image"; src: string; alt: string; width: number; height: number; caption: string };

export const nights: NightCard[] = [
  { kind: "video", src: heroMedia.video, poster: heroMedia.poster, label: "A cigar being lit with a torch", caption: "The Torch" },
  { kind: "image", ...moments.weddingPortrait, caption: "The Portraits" },
  { kind: "image", ...moments.share, caption: "Smoke & Conversation" },
  { kind: "image", ...moments.lighting, caption: "The First Light" },
  { kind: "image", ...photos.midnight, caption: "After Dark" },
  { kind: "image", ...moments.stillLife, caption: "The Lounge" },
  { kind: "image", ...moments.amber, caption: "Golden Hour" },
];

// Films in the "Rolled live" section: muted loops that open with sound in the player.
// `ratio` is width/height; the two players share one height, so widths follow it.
export type Film = { src: string; poster: string; tag: string; title: string; label: string; ratio: number };

export const films: Film[] = [
  {
    src: `${VIDEO}/live-rolling-event.mp4`,
    poster: `${IMG}/live-rolling-event-poster.webp`,
    tag: "Live at an Event",
    title: "Live Rolling",
    label: "Luis Martínez rolling cigars live at an evening event",
    ratio: 368 / 464,
  },
  {
    src: `${VIDEO}/hand-rolling-closeup.mp4`,
    poster: `${IMG}/hand-rolling-closeup-poster.webp`,
    tag: "By Hand",
    title: "The Craft",
    label: "Close-up of a cigar being rolled by hand",
    ratio: 854 / 480,
  },
];
