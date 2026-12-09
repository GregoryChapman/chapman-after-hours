// All site copy lives here. To add French later, create content/fr.ts with the
// same shape (typed as SiteContent) and pick one based on the route or a toggle.

export const site = {
  url: "https://www.chapmanafterhours.ca",
  name: "Chapman After Hours",
  email: "chapmanafterhours@gmail.com",
  instagram: { handle: "@chapmanafterhours", url: "https://www.instagram.com/chapmanafterhours/" },
  tiktok: { handle: "@chapmanafterhours", url: "https://www.tiktok.com/@chapmanafterhours" },
  credit: { label: "Site by Chapman Digital Services", url: "https://chapmandigitalservices.com" },
  // Newest first. Only the numeric video id is needed.
  tiktokIds: ["7710078753954614549", "7699283561844624658", "7683737183085202706"],
  // Paste a SoundCloud or Mixcloud URL here when the full mix is up.
  mixUrl: null as string | null,
};

export const en = {
  meta: {
    title: "Chapman After Hours | Melodic house and techno DJ in Montreal",
    description:
      "Chapman After Hours is Greg, a Montreal DJ playing melodic house and techno. Listen to recent sets and get in touch about bookings.",
    heroAlt: "Greg DJing in a dark room lit blue and green, speakers on either side",
  },
  nav: { book: "Book" },
  hero: {
    tagline: "Melodic house and techno from Montreal.",
    listen: "Listen",
    book: "Book a set",
  },
  listen: {
    heading: "Listen",
    mixPending:
      "A full mix is on the way. Until then, here are a few recent clips from the apartment.",
    mixReady: "Full mix",
    watchOn: "Watch on TikTok",
    clipTitle: "Chapman After Hours clip",
  },
  about: {
    heading: "About",
    paragraphs: [
      "I'm Greg. I play melodic house and techno out of Montreal.",
      "I've been DJing for about a year, but I've been a musician for most of my life. I grew up on sax, piano, guitar and drums, and played in the Ontario Provincial Honour Band. That background shapes how I build a set: I think in keys and melodies, not just beats.",
      "The sound I chase is the emotional end of the genre, the long build and the release. RÜFÜS DU SOL is the north star. Right now I'm recording sets at home and posting them on TikTok and Instagram, and I'm looking for my first rooms in Montreal. If you run a night and this sounds like a fit, send me a note.",
    ],
  },
  book: {
    heading: "Book a set",
    intro:
      "Tell me about the night: the date, the room and the sound you're after. I'll get back to you within a couple of days.",
    fields: {
      name: "Your name",
      email: "Email",
      date: "Date (if you have one)",
      message: "About the night",
    },
    submit: "Send message",
    sending: "Sending",
    success: "Message sent. I'll be in touch soon.",
    errorFallback: "That didn't go through. Email me directly at",
    direct: "Or email me directly at",
  },
  footer: {
    instagram: "Instagram",
    tiktok: "TikTok",
    email: "Email",
  },
};

export type SiteContent = typeof en;
