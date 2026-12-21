import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ExternalLink } from "lucide-react";
import { getProfile } from "@/lib/content";
import ProfileLinksRow from "@/components/ProfileLinksRow";
import BioParagraph from "@/components/BioParagraph";

export default function Home() {
  const profile = getProfile();
  const [intro, career, education] = profile.bio.split("\n\n");

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <Image
            src="/images/modis-aqua-ship-tracks-2012.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.42] dark:opacity-[0.32]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/85 to-background" />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 pt-10 pb-16">
          <div className="max-w-2xl text-center">
            <span className="relative mx-auto block h-36 w-36 overflow-hidden rounded-full sm:h-60 sm:w-60">
              <Image
                src="/images/logo.png"
                alt="Steven Platnick's personal logo: Earth with a satellite in orbit, wreathed in roses"
                fill
                sizes="(min-width: 640px) 240px, 128px"
                className="object-cover scale-[0.92]"
                priority
              />
            </span>

            <div className="mt-5">
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
                {profile.name}
              </h1>
              <p className="mt-3 text-lg text-accent font-medium">{profile.tagline}</p>
            </div>
          </div>

          <div className="mt-8 max-w-2xl space-y-8 text-base leading-relaxed text-foreground/90">
            <BioParagraph text={intro} />
            <BioParagraph text={education} />

            <details className="group">
              <summary className="list-none [&::-webkit-details-marker]:hidden inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-accent">
                Further information
                <ChevronDown
                  size={15}
                  className="transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="mt-3">
                <BioParagraph text={career} />
              </div>
            </details>
          </div>

          <div className="mt-8">
            <ProfileLinksRow profile={profile} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/cv",
              title: "Curriculum Vitae",
              desc: "Positions, education, awards, and full professional record.",
            },
            {
              href: "/publications",
              title: "Publications",
              desc: "159 journal articles, book chapters, and other publications.",
            },
            {
              href: "/projects",
              title: "Projects",
              desc: "Code repositories at GitHub.",
            },
            {
              href: "/gallery",
              title: "Gallery",
              desc: "Satellite and field-campaign imagery.",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <h2 className="font-serif text-lg font-semibold text-foreground flex items-center justify-between">
                {card.title}
                <ArrowRight
                  size={18}
                  className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </h2>
              <p className="mt-2 text-sm text-muted">{card.desc}</p>
            </Link>
          ))}
        </section>

        <a
          href="https://platnickremotesensing.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 block rounded-lg border border-border border-l-4 border-l-accent bg-surface p-5 transition-colors hover:border-accent"
        >
          <h2 className="font-serif text-lg font-semibold text-foreground flex items-center justify-between">
            Platnick Remote Sensing &amp; Science, LLC
            <ExternalLink
              size={18}
              className="text-muted group-hover:text-accent"
              aria-hidden
            />
          </h2>
          <p className="mt-2 text-sm text-muted">
            Independent scientific consulting and research collaboration in
            satellite remote sensing, cloud and aerosol physics, and
            atmospheric radiative transfer.
          </p>
        </a>
      </div>
    </div>
  );
}
