import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// "Areas of Interest": a few open questions, linked to published work where
// some exists. Keeps the old Skills section's id so incoming #skills links
// still land on the page.

const LINK =
  'text-white underline decoration-1 decoration-mauve/60 underline-offset-4 transition-colors hover:text-mauve';

export default function Interests() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative px-6 py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeading id="skills-heading">Areas of Interest</SectionHeading>

        <Reveal
          as="p"
          duration={0.7}
          delay={0.15}
          className="font-body text-lg md:text-xl mt-10 leading-relaxed text-cream/88"
        >
          I keep coming back to a few questions. What makes a room sound extraordinary?{' '}
          <a href="https://firstlyte.co" target="_blank" rel="noopener noreferrer" className={LINK}>
            How much of a good assistant's intelligence comes down to what it remembers?
          </a>{' '}
          <a
            href="https://underground-venue-manager.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            className={LINK}
          >
            What would it take for an independent venue to outlive the people who opened it?
          </a>
        </Reveal>
      </div>
    </section>
  );
}
