import Link from 'next/link';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// "The Road So Far": the touring credits in plain words. The ledger of credits
// lives on /about. Keeps the #history id for incoming links.

export default function History() {
  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="relative px-6 py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeading id="history-heading">The Road So Far</SectionHeading>

        <Reveal
          as="p"
          duration={0.7}
          delay={0.15}
          className="font-body text-lg md:text-xl mt-10 leading-relaxed text-white"
        >
          I've mixed shows for The Dandy Warhols, Black Rebel Motorcycle Club and Macklemore. I've
          managed tours internationally and worked on the venue side as a technical director.
        </Reveal>

        <Reveal
          as="p"
          duration={0.7}
          delay={0.25}
          className="font-body text-lg md:text-xl mt-6 leading-relaxed text-cream/88"
        >
          You learn a lot about a building when you're the one bringing a show into it. You learn a
          few more things when you're the one who has to open it again tomorrow.
        </Reveal>

        <Reveal margin="-60px" delay={0.3} className="mt-10">
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/70 transition-colors hover:text-white"
          >
            <span>More about me</span>
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 text-mauve"
            >
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
