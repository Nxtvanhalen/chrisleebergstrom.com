import { CONTACT_EMAIL, mailto } from '@/lib/site';
import AskEveButton from './AskEveButton';
import { CTA_PRIMARY, CTA_SECONDARY } from './PageCta';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// "Let's Talk": the email, then a small invitation to EVE. The consulting line
// lives on the FAQ now. Keeps the #contact id.

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-6 py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <SectionHeading id="contact-heading">Let's Talk</SectionHeading>

        <Reveal
          as="p"
          duration={0.7}
          delay={0.2}
          className="font-body text-lg md:text-xl mt-8 leading-relaxed text-cream/88"
        >
          I have a particular fondness for difficult problems, impossible ideas and the people
          willing to entertain them.
        </Reveal>

        <Reveal
          as="p"
          duration={0.7}
          delay={0.3}
          className="font-body text-lg md:text-xl mt-6 leading-relaxed text-white"
        >
          What are you working on?
        </Reveal>

        <Reveal y={10} delay={0.35} className="mt-12 flex justify-center">
          <a href={mailto('Hello')} className={CTA_PRIMARY}>
            Send me an email
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </Reveal>

        <Reveal
          as="p"
          delay={0.4}
          className="mt-6 font-mono text-xs tracking-[0.3em] uppercase text-white/55"
        >
          {CONTACT_EMAIL}
        </Reveal>

        <Reveal margin="-80px" delay={0.3} className="mt-20 flex flex-col items-center gap-6">
          <p className="font-body text-base md:text-lg leading-relaxed text-cream/70">
            If you're wondering what I'm up to, ask EVE. She knows her way around here.
          </p>
          <AskEveButton className={CTA_SECONDARY} />
        </Reveal>
      </div>
    </section>
  );
}
