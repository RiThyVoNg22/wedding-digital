import Image from 'next/image';
import { wedding } from '@/config/wedding';

export function Location() {
  return (
    <section id="map" className="px-4 pt-8">
      <article className="glass-card rounded-[1.75rem] px-5 py-7 text-center">
        <h2 className="section-title text-xl">ទីតាំងកម្មវិធី / LOCATION</h2>
        <p className="mt-3 font-khmer text-sm leading-6 text-blush-700">{wedding.venue.nameKm}</p>
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#c9a36a]/40">
          <Image
            src={wedding.venue.photo}
            alt={wedding.venue.nameEn}
            width={1200}
            height={755}
            className="h-auto w-full object-cover"
            loading="eager"
          />
        </div>
        <p className="mt-5 font-khmer text-sm text-blush-600">សូមស្កេនដើម្បីមើលទីតាំង</p>
        <div className="mx-auto mt-3 w-44 rounded-2xl bg-[#f7f8f2] p-3 shadow-sm">
          <Image src={wedding.venue.qr} alt="Venue map QR code" width={370} height={370} loading="eager" />
        </div>
        <p className="mt-4 font-display text-sm tracking-[0.08em] text-blush-700">{wedding.venue.nameEn}</p>
        <a href={wedding.venue.mapUrl} target="_blank" rel="noreferrer" className="mt-2 block">
          <Image
            src="/theme/view-location.png"
            alt="Click to View Location"
            width={840}
            height={281}
            className="theme-button"
          />
        </a>
      </article>
    </section>
  );
}
