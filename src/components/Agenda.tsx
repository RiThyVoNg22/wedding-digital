import { wedding } from '@/config/wedding';
import { Divider } from '@/components/Ornaments';

function Timeline({
  items,
}: {
  items: readonly { time: string; text: string }[];
}) {
  return (
    <ol className="relative ml-3 space-y-5 border-l border-[#c9a36a]/60 pl-5">
      {items.map((item) => (
        <li key={`${item.time}-${item.text}`} className="relative">
          <span className="absolute -left-[1.55rem] top-1.5 h-2.5 w-2.5 rounded-full bg-blush-500" />
          <p className="text-sm font-semibold text-blush-700">{item.time}</p>
          <p className="mt-1 text-sm leading-6 text-ink">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Agenda() {
  return (
    <section className="px-4 pt-8">
      <article className="glass-card rounded-[1.75rem] px-5 py-7">
        <h2 className="section-title text-center text-xl">របៀបវារៈកម្មវិធី / EVENT AGENDA</h2>
        <p className="mt-3 text-center font-khmer text-sm text-blush-700">{wedding.agendaKm.title}</p>
        <p className="text-center font-khmer text-sm text-blush-600">{wedding.agendaKm.subtitle}</p>
        <p className="mb-5 text-center font-khmer text-sm text-blush-600">{wedding.agendaKm.venue}</p>
        <Timeline items={wedding.agendaKm.items} />
        <Divider />
        <h3 className="text-center font-cinzel text-2xl tracking-[0.12em] text-blush-700">
          {wedding.agendaEn.title}
        </h3>
        <p className="mt-2 text-center font-cinzel text-sm tracking-[0.12em] text-blush-600">
          {wedding.agendaEn.subtitle}
        </p>
        <p className="mb-5 text-center font-cinzel text-sm tracking-[0.08em] text-blush-600">
          {wedding.agendaEn.venue}
        </p>
        <Timeline items={wedding.agendaEn.items} />
        <p className="mt-6 text-center font-display text-sm leading-6 text-blush-700">
          {wedding.agendaEn.thanks}
        </p>
      </article>
    </section>
  );
}
