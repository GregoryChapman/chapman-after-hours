"use client";

import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Mail,
  MapPin,
  Music2,
  PlayCircle,
  Instagram,
  Facebook,
  Youtube,
  Phone,
} from "lucide-react";

/* ---------------------------
   Data
---------------------------- */
const MIXES = [
  {
    title: "Late Night Lift – Vol. 1",
    desc: "House / Tech House sampler recorded live.",
    url: "https://www.mixcloud.com/", // replace
  },
  {
    title: "Golden Hour Grooves",
    desc: "Funky, disco-leaning feel-good set.",
    url: "https://soundcloud.com/", // replace
  },
  {
    title: "After Hours Energy",
    desc: "Peak-time club energy with seamless transitions.",
    url: "https://www.youtube.com/", // replace
  },
];

const SERVICES = [
  {
    icon: <Music2 className="h-6 w-6" />,
    title: "Clubs & Bars",
    bullets: [
      "Beat-matched, story-driven sets",
      "Reading the room & elevating energy",
      "Branded night residencies",
    ],
    blurb:
      "Unique voice in the Canadian club space—rooted in years of musicianship and refined on local dancefloors.",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Private & Corporate",
    bullets: [
      "Curated playlists for your crowd",
      "Pro-grade sound & logistics",
      "MC + announcements on request",
    ],
    blurb:
      "From boutique launches to team parties—clean transitions, tasteful curation, and professional hosting.",
  },
  {
    icon: <PlayCircle className="h-6 w-6" />,
    title: "Weddings",
    bullets: [
      "Ceremony, cocktail, reception sound",
      "Requests handled with care",
      "Timeline coordination with vendors",
    ],
    blurb:
      "Elegant, energetic, and organized—from aisle walk to last dance.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Chapman After Hours brought the exact vibe we needed—classy early, electric late. Zero stress, pure dancing.",
    name: "Alex R.",
    role: "Event Organizer",
  },
  {
    quote:
      "Professional, punctual, and the transitions were butter. Our team is still talking about the set.",
    name: "Monique P.",
    role: "Corporate Client",
  },
  {
    quote:
      "He read the room perfectly and kept the floor full all night. Book him before someone else does.",
    name: "Jordan D.",
    role: "Venue Manager",
  },
];

const GIGS = [
  { date: "Oct 18, 2025", title: "Downtown Lounge (Guest Set)", where: "Guelph, ON", url: "#" },
  { date: "Nov 01, 2025", title: "Private – Corporate Holiday", where: "Kitchener, ON", url: "#" },
  { date: "Dec 31, 2025", title: "NYE – After Hours", where: "Guelph, ON", url: "#" },
];

/* ---------------------------
   Site Palette (utility)
---------------------------- */
const PALETTE = {
  bg: "bg-neutral-950",
  card: "bg-neutral-900/70",
  stroke: "border-neutral-800",
  text: "text-neutral-200",
};

/* ---------------------------
   Components
---------------------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-neutral-950/60 border-b border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight text-neutral-100">
            Chapman After Hours
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-white text-neutral-300">About</a>
            <a href="#services" className="hover:text-white text-neutral-300">Services</a>
            <a href="#mixes" className="hover:text-white text-neutral-300">Mixes</a>
            <a href="#gigs" className="hover:text-white text-neutral-300">Gigs</a>
            <a href="#contact" className="hover:text-white text-neutral-300">Contact</a>
            <a href="#epk" className="hover:text-white text-neutral-300">EPK</a>
            <a href="#book" className="ml-2">
              <Button size="sm" className="rounded-2xl">Book Now</Button>
            </a>
          </nav>
          <button
            className="md:hidden text-neutral-300"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-3 text-sm">
            {[
              ["About", "#about"],
              ["Services", "#services"],
              ["Mixes", "#mixes"],
              ["Gigs", "#gigs"],
              ["Contact", "#contact"],
              ["EPK", "#epk"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-neutral-300 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a href="#book" onClick={() => setOpen(false)}>
              <Button size="sm" className="rounded-2xl w-full">Book Now</Button>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className={`${PALETTE.bg} ${PALETTE.text} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-fuchsia-600/5 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1]">
              Chapman After Hours
            </h1>
            <p className="mt-4 text-lg md:text-xl text-neutral-300 max-w-xl">
              Guelph-based DJ delivering seamless, story-driven sets for clubs, weddings, and private events.
              A lifetime of musicianship meets modern technology—and a people-first approach to reading the room.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#book"><Button className="rounded-2xl">Book Your Date</Button></a>
              <a href="#mixes"><Button variant="secondary" className="rounded-2xl">Listen to Mixes</Button></a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-neutral-400">
              <a aria-label="Instagram" href="#"><Instagram className="h-5 w-5" /></a>
              <a aria-label="Facebook" href="#"><Facebook className="h-5 w-5" /></a>
              <a aria-label="YouTube" href="#"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] w-full rounded-3xl bg-gradient-to-br from-indigo-600/30 via-fuchsia-600/30 to-pink-600/30 p-1 shadow-2xl">
              <div className="h-full w-full rounded-[calc(1.5rem-4px)] bg-neutral-900/70 border border-neutral-800 flex items-center justify-center">
                <div className="p-8 text-center">
                  <Music2 className="h-12 w-12 mx-auto" />
                  <p className="mt-4 text-neutral-300">Add a hero image of you at the decks here.</p>
                  <p className="text-xs text-neutral-500">(Replace this card with an actual photo)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-neutral-950 text-neutral-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="secondary" className="rounded-full">About</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Musician. Technologist. Crowd Curator.</h2>
            <p className="mt-4 text-neutral-300">
              I grew up in music—piano, drums, and tenor saxophone—with extensive experience in jazz bands,
              concert bands, samba band, and the Ontario Provincial Honour Band. At the University of Guelph,
              I studied Computer Engineering and fell in love with electronic dance music at local clubs.
              I apply deep music & technology theory and my tech sales background to craft sets that connect,
              energize, and move people.
            </p>
            <p className="mt-4 text-neutral-300">
              From classic rock and metal to pop, dance, and electronic, my influences span decades and genres.
              That range lets me read the room and build a journey—smooth transitions, tasteful drops, and the right
              record at the right time.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              {["Jazz", "Funk/Disco", "House", "Tech House", "EDM Classics", "Open Format"].map((t) => (
                <span key={t} className="px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/60">{t}</span>
              ))}
            </div>
          </div>
          <div>
            <Card className={`${PALETTE.card} border ${PALETTE.stroke}`}>
              <CardHeader>
                <CardTitle>Why book Chapman After Hours?</CardTitle>
                <CardDescription>What you can expect</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-neutral-300">
                <p><strong>Prepared & Professional</strong> – Clear comms, on-time setup, and backup plans.</p>
                <p><strong>Musicianship-first Mixing</strong> – Key-aware, beat-matched, and story-driven.</p>
                <p><strong>People Skills</strong> – Confident MC when needed; vendor-friendly.</p>
                <p><strong>Local Insight</strong> – A unique creative voice shaped by Canadian clubs and Guelph’s scene.</p>
              </CardContent>
              <CardFooter>
                <a href="#book"><Button className="rounded-2xl w-full">Check Availability</Button></a>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="secondary" className="rounded-full">Services</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <Card key={s.title} className={`${PALETTE.card} border ${PALETTE.stroke} rounded-3xl`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-neutral-800/70 border border-neutral-700">{s.icon}</div>
                  <CardTitle>{s.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-neutral-300">
                <p className="mb-3">{s.blurb}</p>
                <ul className="space-y-2 list-disc pl-5">
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </CardContent>
              <CardFooter>
                <a href="#book" className="w-full">
                  <Button variant="secondary" className="rounded-2xl w-full">Request a Quote</Button>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mixes() {
  return (
    <section id="mixes" className="py-20 bg-neutral-950 text-neutral-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <Badge variant="secondary" className="rounded-full">Mixes</Badge>
          <span className="text-sm text-neutral-400">Add SoundCloud / Mixcloud / YouTube links</span>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {MIXES.map((m) => (
            <Card key={m.title} className={`${PALETTE.card} border ${PALETTE.stroke}`}>
              <CardHeader>
                <CardTitle>{m.title}</CardTitle>
                <CardDescription>{m.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <a href={m.url} target="_blank" rel="noreferrer">
                  <div className="aspect-video w-full rounded-xl bg-neutral-800 border border-neutral-700 grid place-items-center">
                    <PlayCircle className="h-10 w-10" />
                  </div>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gigs() {
  return (
    <section id="gigs" className="py-20 bg-neutral-950 text-neutral-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="secondary" className="rounded-full">Upcoming</Badge>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {GIGS.map((g, i) => (
            <Card key={i} className={`${PALETTE.card} border ${PALETTE.stroke}`}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {g.title}
                  <span className="text-sm font-normal text-neutral-400">{g.date}</span>
                </CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {g.where}
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <a href={g.url}><Button variant="secondary" className="rounded-2xl">Details</Button></a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function EPK() {
  return (
    <section id="epk" className="py-20 bg-neutral-950 text-neutral-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="secondary" className="rounded-full">EPK</Badge>
        </div>
        <Card className={`${PALETTE.card} border ${PALETTE.stroke}`}>
          <CardHeader>
            <CardTitle>Electronic Press Kit</CardTitle>
            <CardDescription>Quick facts, tech specs, and booking info</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-8 text-neutral-300">
            <div className="space-y-3">
              <p><strong>Home Base:</strong> Guelph, Ontario</p>
              <p><strong>Genres:</strong> House, Tech House, Open Format</p>
              <p><strong>Notable:</strong> Ontario Provincial Honour Band alum</p>
              <p><strong>Background:</strong> Piano, drums, tenor sax; jazz & concert bands</p>
            </div>
            <div className="space-y-3">
              <p><strong>Approach:</strong> Key-aware, story-driven mixing; crowd-first curation</p>
              <p><strong>Strengths:</strong> Music + tech theory, sound design, MC capability</p>
              <p><strong>Equipment:</strong> Club-standard controllers/media players; PA on request</p>
              <p><strong>Insurance:</strong> Available on request</p>
            </div>
            <div className="space-y-3">
              <p><strong>Availability:</strong> Evenings/weekends; advance holds welcomed</p>
              <p><strong>Social:</strong> @ChapmanAfterHours</p>
              <p><strong>Contact:</strong> <a href="mailto:bookings@chapmanafterhours.com" className="underline">bookings@chapmanafterhours.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+12260000000" className="underline">+1 (226) 000-0000</a></p>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-3">
            <a href="#" download><Button className="rounded-2xl">Download 1-Page EPK (PDF)</Button></a>
            <a href="#contact"><Button variant="secondary" className="rounded-2xl">Request a Hold</Button></a>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 bg-neutral-950 text-neutral-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="secondary" className="rounded-full">Kind Words</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i} className={`${PALETTE.card} border ${PALETTE.stroke}`}>
              <CardContent className="pt-6">
                <p className="text-neutral-300 leading-relaxed">“{t.quote}”</p>
                <p className="mt-4 text-sm text-neutral-400">— {t.name}, {t.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 bg-neutral-950 text-neutral-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="secondary" className="rounded-full">Contact</Badge>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className={`${PALETTE.card} border ${PALETTE.stroke}`}>
            <CardHeader>
              <CardTitle>Let’s talk about your event</CardTitle>
              <CardDescription>Share a few details and I’ll get back within 24 hours.</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Swap the action with your Formspree/Netlify Forms endpoint */}
              <form action="mailto:bookings@chapmanafterhours.com" method="post" encType="text/plain" className="space-y-4">
                <Input name="name" placeholder="Your name" required />
                <Input name="email" type="email" placeholder="Email" required />
                <div className="grid grid-cols-2 gap-3">
                  <Input name="date" type="date" placeholder="Event date" />
                  <Input name="location" placeholder="City / Venue" />
                </div>
                <Textarea name="details" placeholder="Tell me about your event (vibe, size, schedule)" rows={5} />
                <Button type="submit" className="rounded-2xl">Send Inquiry</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-6">
            <Card className={`${PALETTE.card} border ${PALETTE.stroke}`}>
              <CardHeader>
                <CardTitle>Direct</CardTitle>
                <CardDescription>Prefer to chat right away?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-neutral-300">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a className="underline" href="mailto:bookings@chapmanafterhours.com">bookings@chapmanafterhours.com</a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <a className="underline" href="tel:+12260000000">+1 (226) 000-0000</a>
                </p>
              </CardContent>
            </Card>
            <Card className={`${PALETTE.card} border ${PALETTE.stroke}`}>
              <CardHeader>
                <CardTitle>Based in Guelph</CardTitle>
                <CardDescription>Proudly serving Southwestern Ontario</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-neutral-800">
                  <iframe
                    title="Guelph Map"
                    src="https://www.google.com/maps?q=Guelph,ON&output=embed"
                    className="h-full w-full"
                    loading="lazy"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingCTA() {
  return (
    <section id="book" className="relative py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-600/10 via-fuchsia-600/10 to-pink-600/10" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl md:text-4xl font-semibold text-neutral-100">Ready to lock in your date?</h3>
        <p className="mt-3 text-neutral-300 max-w-2xl mx-auto">
          Let’s design the soundtrack to your night—club, private, or wedding. Professional, prepared, and people-first.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a href="#contact"><Button className="rounded-2xl">Request Availability</Button></a>
          <a href="#epk"><Button variant="secondary" className="rounded-2xl">View EPK</Button></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-neutral-950 text-neutral-400 border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">© {new Date().getFullYear()} Chapman After Hours. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a aria-label="Instagram" href="#"><Instagram className="h-5 w-5" /></a>
          <a aria-label="Facebook" href="#"><Facebook className="h-5 w-5" /></a>
          <a aria-label="YouTube" href="#"><Youtube className="h-5 w-5" /></a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------
   Page (App Router export)
---------------------------- */
export default function Page() {
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "PerformingGroup",
      name: "Chapman After Hours",
      genre: ["House", "Tech House", "Open Format", "EDM"],
      areaServed: "Guelph, Ontario, Canada",
      sameAs: [
        "https://instagram.com/ChapmanAfterHours",
        "https://facebook.com/ChapmanAfterHours",
        "https://youtube.com/@ChapmanAfterHours",
      ],
      url: "https://chapmanafterhours.com",
      email: "bookings@chapmanafterhours.com",
      telephone: "+1-226-000-0000",
    }),
    []
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      {/* SEO schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <Hero />
      <About />
      <Services />
      <Mixes />
      <Gigs />
      <Testimonials />
      <BookingCTA />
      <EPK />
      <Contact />
      <Footer />
    </div>
  );
}
