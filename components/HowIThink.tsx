import Link from 'next/link';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// "How I Think". Keeps the old Method section's id so incoming #method links
// still land here; the method itself now lives on /technical.

const BODY = 'font-body text-lg md:text-xl leading-relaxed';

export default function HowIThink() {
  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="relative px-6 py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeading id="method-heading">How I Think</SectionHeading>

        <Reveal as="p" duration={0.7} delay={0.15} className={`${BODY} mt-10 text-white`}>
          How loud is the show?
        </Reveal>

        <Reveal as="p" duration={0.7} delay={0.3} className={`${BODY} mt-3 text-white`}>
          Depends. Where are you standing?
        </Reveal>

        <Reveal as="p" duration={0.7} delay={0.2} className={`${BODY} mt-8 text-cream/88`}>
          That second question is usually where I get interested. The person mixing the band, the
          bartender working an eight-hour shift and the neighbor trying to put a kid to bed can all
          give you an honest answer. They're listening to three very different shows.
        </Reveal>

        <Reveal as="p" duration={0.7} delay={0.25} className={`${BODY} mt-6 text-cream/88`}>
          I like figuring out what we'd have to measure, who we'd have to ask and what might change
          our minds.
        </Reveal>

        <Reveal margin="-60px" delay={0.3} className="mt-10">
          <Link
            href="/technical"
            className="group inline-flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/70 transition-colors hover:text-white"
          >
            <span>How I build and test things</span>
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
