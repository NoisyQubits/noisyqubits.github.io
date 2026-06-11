import Eyebrow from "@/components/Eyebrow";
import BentoWave from "@/components/BentoWave";
import ProbeOverlay from "@/components/ProbeOverlay";
import Reveal from "@/components/Reveal";

/**
 * Ambient noise -> signal interlude. The interactive wave as a quiet full-width
 * band between sections - disturb it, watch it settle. No theater.
 */
export default function SignalBand() {
  return (
    <section className="shell py-20 lg:py-28">
      <Reveal className="flex flex-col items-center gap-6 text-center">
        <Eyebrow>Noise → signal</Eyebrow>
        <p className="text-ink-soft max-w-xl font-serif text-2xl leading-snug lg:text-3xl">
          Everything starts as noise. The work is finding the signal.
        </p>
        <div className="relative mt-2 h-28 w-full max-w-3xl sm:h-32">
          <BentoWave className="h-full w-full" />
          <ProbeOverlay />
        </div>
        <span className="text-ink-faint font-sans text-[0.7rem] tracking-[0.18em] uppercase">
          drag across to disturb the signal
        </span>
      </Reveal>
    </section>
  );
}
