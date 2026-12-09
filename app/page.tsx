import Image from "next/image";
import { en, site } from "@/content/en";
import heroImage from "@/public/images/hero.jpg";
import { BookingForm } from "@/components/booking-form";

const t = en;

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="type-heading text-sm text-mist/90 hover:text-mist">
            {site.name}
          </a>
          <a
            href="#book"
            className="rounded-full border border-mist/30 px-4 py-1.5 text-sm text-mist backdrop-blur-sm transition-colors hover:border-dawn hover:text-dawn"
          >
            {t.nav.book}
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero: photo on top, name overlapping its lower edge. Same layout at every size, the crop changes. */}
        <section aria-labelledby="name">
          <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10] md:aspect-[2.26/1] md:max-h-[88vh]">
            <Image
              src={heroImage}
              alt={t.meta.heroAlt}
              priority
              placeholder="blur"
              sizes="100vw"
              className="h-full w-full object-cover object-[43%_50%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-night/50 via-transparent to-night" />
          </div>
          <div className="relative mx-auto -mt-24 max-w-6xl px-5 md:-mt-40 md:px-8">
            <h1 id="name" className="type-display rise text-[clamp(3.25rem,11vw,9.5rem)] text-mist">
              Chapman
              <br />
              After Hours
            </h1>
            <p className="rise-late mt-5 max-w-xl text-lg text-haze md:text-xl">{t.hero.tagline}</p>
            <div className="rise-late mt-7 flex flex-wrap gap-3">
              <a
                href="#listen"
                className="rounded-full bg-dawn px-6 py-3 font-semibold text-night transition-colors hover:bg-mist"
              >
                {t.hero.listen}
              </a>
              <a
                href="#book"
                className="rounded-full border border-mist/40 px-6 py-3 font-semibold text-mist transition-colors hover:border-dawn hover:text-dawn"
              >
                {t.hero.book}
              </a>
            </div>
          </div>
        </section>

        <section id="listen" aria-labelledby="listen-heading" className="mx-auto max-w-6xl scroll-mt-8 px-5 pt-28 md:px-8 md:pt-36">
          <h2 id="listen-heading" className="type-heading text-4xl md:text-5xl">
            {t.listen.heading}
          </h2>

          {site.mixUrl ? (
            <p className="mt-5">
              <a href={site.mixUrl} className="text-dawn underline underline-offset-4">
                {t.listen.mixReady}
              </a>
            </p>
          ) : (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-haze">{t.listen.mixPending}</p>
          )}

          <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {site.tiktokIds.map((id) => (
              <li key={id} className="w-[72vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none">
                <div className="aspect-[9/16] overflow-hidden rounded-2xl bg-dusk">
                  <iframe
                    src={`https://www.tiktok.com/player/v1/${id}?music_info=0&description=0&rel=0`}
                    title={t.listen.clipTitle}
                    loading="lazy"
                    allow="fullscreen; encrypted-media; picture-in-picture"
                    className="h-full w-full border-0"
                  />
                </div>
                <a
                  href={`${site.tiktok.url}/video/${id}`}
                  className="mt-3 inline-block text-sm text-haze underline-offset-4 hover:text-dawn hover:underline"
                >
                  {t.listen.watchOn}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 pt-24 md:px-8 md:pt-32">
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <h2 id="about-heading" className="type-heading text-4xl md:text-5xl">
              {t.about.heading}
            </h2>
            <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
              {t.about.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-mist" : "text-mist/85"}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section
          id="book"
          aria-labelledby="book-heading"
          className="mx-auto max-w-6xl scroll-mt-8 px-5 pt-24 pb-24 md:px-8 md:pt-32 md:pb-32"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <h2 id="book-heading" className="type-heading text-4xl md:text-5xl">
                {t.book.heading}
              </h2>
            </div>
            <div className="max-w-[62ch]">
              <p className="text-lg leading-relaxed text-mist/85">{t.book.intro}</p>
              <BookingForm t={t.book} email={site.email} />
              <p className="mt-6 text-haze">
                {t.book.direct}{" "}
                <a href={`mailto:${site.email}`} className="text-mist underline decoration-dawn underline-offset-4 hover:text-dawn">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pb-10 md:px-8">
        <div className="flex flex-col gap-6 border-t border-mist/20 pt-8 md:flex-row md:items-end md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href={site.instagram.url} className="text-mist hover:text-night">
                {en.footer.instagram} <span className="text-mist/70">{site.instagram.handle}</span>
              </a>
            </li>
            <li>
              <a href={site.tiktok.url} className="text-mist hover:text-night">
                {en.footer.tiktok} <span className="text-mist/70">{site.tiktok.handle}</span>
              </a>
            </li>
          </ul>
          <a href={site.credit.url} className="text-sm text-mist/80 hover:text-night">
            {site.credit.label}
          </a>
        </div>
      </footer>
    </>
  );
}
