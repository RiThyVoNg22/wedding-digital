import { wedding } from '@/config/wedding';
import { Divider, FloralCorners } from '@/components/Ornaments';

export function ThankYou() {
  return (
    <section className="px-4 pt-8">
      <article className="glass-card relative rounded-[1.75rem] px-5 py-8 text-center">
        <FloralCorners />
        <div className="space-y-3 font-khmer text-[13px] leading-7 text-blush-700">
          {wedding.gratitudeKm.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <Divider />
        <h2 className="font-cinzel text-xl tracking-[0.12em] text-blush-700">
          {wedding.gratitudeEn.title}
        </h2>
        <p className="mt-4 font-display text-sm leading-7 tracking-[0.04em] text-blush-700">
          {wedding.gratitudeEn.body}
        </p>
        <p className="mt-3 font-display text-sm leading-7 tracking-[0.04em] text-blush-700">
          {wedding.gratitudeEn.apology}
        </p>
      </article>
    </section>
  );
}
