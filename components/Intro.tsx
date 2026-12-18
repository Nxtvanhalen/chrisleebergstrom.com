import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// "A little about me": the first thing under the name. One reading column,
// no cards or buttons; the last two lines get room to land.

const BODY = 'font-body text-lg md:text-xl leading-relaxed';
const SOFT = `${BODY} text-cream/88`;
const LOUD = `${BODY} text-white`;

export default function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="relative px-6 py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeading id="intro-heading">A little about me</SectionHeading>

        <Reveal as="p" duration={0.7} delay={0.15} className={`${SOFT} mt-10`}>
          I've spent more than twenty years in live entertainment, much of it behind a mixing
          console, on a tour bus, or somewhere backstage trying to make an unreasonable idea happen
          by eight o'clock.
        </Reveal>

        <Reveal as="p" duration={0.7} delay={0.2} className={`${SOFT} mt-6`}>
          Along the way, I've developed a rather consuming interest in acoustics, artificial
          intelligence, human behavior and the possibilities that emerge when seemingly unrelated
          disciplines collide.
        </Reveal>

        <Reveal as="p" duration={0.7} delay={0.25} className={`${SOFT} mt-6`}>
          I build things. I write. I experiment. I occasionally disappear down extraordinarily deep
          rabbit holes.
        </Reveal>

        <Reveal as="p" duration={0.7} delay={0.2} className={`${LOUD} mt-12`}>
          Some of those have become businesses.
        </Reveal>

        <Reveal as="p" duration={0.8} delay={0.6} className={`${LOUD} mt-3`}>
          Others are still rabbit holes.
        </Reveal>
      </div>
    </section>
  );
}
