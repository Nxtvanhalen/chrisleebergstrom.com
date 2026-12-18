import Image from 'next/image';
import Link from 'next/link';
import { SUBSTACK_URL } from '@/lib/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// "Other Pursuits": the writing gets its own space. EVE moved to a small
// invitation in Let's Talk. Keeps the old Off the Clock section's #offclock id.
// Hover is CSS only, the same as ProjectCard; Reveal runs the fade-in.

export default function OtherPursuits() {
  return (
    <section
      id="offclock"
      aria-labelledby="offclock-heading"
      className="relative px-6 py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="offclock-heading">Other Pursuits</SectionHeading>

        <Reveal y={16} margin="-80px" className="mt-12">
          <a
            href={`${SUBSTACK_URL}/p/the-archivist`}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-1 overflow-hidden rounded-xs border border-mauve/22 bg-black/40 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-mauve/70 hover:shadow-[0_0_28px_rgba(147,112,219,0.22)] md:grid-cols-2"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-black md:aspect-auto md:min-h-80">
              <Image
                src="/images/SciFi-Chroma-Moonscape-04.png"
                alt="The Archivists — surreal moonscape with twin moons rising over a chroma-streaked desert horizon"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>

            <div className="flex flex-col justify-center p-7 lg:p-12">
              <p className="font-mono text-xs tracking-[0.35em] uppercase mb-6 text-mauve">
                Substack · Serialized novella
              </p>
              <h3 className="font-heading text-2xl md:text-3xl uppercase tracking-tight text-white">
                The Archivists
              </h3>
              <p className="font-body text-base md:text-lg mt-5 leading-relaxed text-cream/85">
                I'm writing a science fiction novella called <em>The Archivists</em>. You can follow
                along on Substack as I publish it, one installment at a time.
              </p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.25em] uppercase text-white/70 transition-colors group-hover:text-white">
                Read on Substack <span aria-hidden="true">→</span>
              </p>
            </div>
          </a>
        </Reveal>

        <Reveal margin="-60px" delay={0.2} className="mt-8 flex justify-center md:justify-end">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/70 transition-colors hover:text-white"
          >
            <span>Notes and works in progress: Musings</span>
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
