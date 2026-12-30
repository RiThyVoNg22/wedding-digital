'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { wedding } from '@/config/wedding';

type Tile = {
  index: number;
  span: 'full' | 'half';
};

const PORTRAIT = new Set([3, 5, 8, 9, 11, 12, 13, 14, 15, 17, 18]);

const TILES: Tile[] = [
  { index: 0, span: 'full' },
  { index: 1, span: 'half' },
  { index: 2, span: 'half' },
  { index: 3, span: 'half' },
  { index: 5, span: 'half' },
  { index: 4, span: 'full' },
  { index: 6, span: 'full' },
  { index: 8, span: 'half' },
  { index: 9, span: 'half' },
  { index: 7, span: 'full' },
  { index: 10, span: 'full' },
  { index: 11, span: 'half' },
  { index: 12, span: 'half' },
  { index: 13, span: 'half' },
  { index: 14, span: 'half' },
  { index: 15, span: 'half' },
  { index: 17, span: 'half' },
  { index: 16, span: 'full' },
  { index: 18, span: 'full' },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  function show(delta: number) {
    setActive((current) => {
      if (current === null) return current;
      const total = wedding.gallery.length;
      return (current + delta + total) % total;
    });
  }

  return (
    <section id="gallery" className="px-4 pt-8">
      <h2 className="section-title mb-4 text-center text-xl">វិចិត្រសាល / PHOTO GALLERY</h2>
      <div className="gallery-grid">
        {TILES.map((tile, order) => {
          const src = wedding.gallery[tile.index];
          const portrait = PORTRAIT.has(tile.index);
          return (
            <button
              key={src}
              type="button"
              onClick={() => setActive(tile.index)}
              className={`gallery-tile gallery-tile-${tile.span}`}
            >
              <span className={`gallery-frame ${portrait ? 'is-portrait' : 'is-landscape'}`}>
                <Image
                  src={src}
                  alt={`Gallery ${tile.index + 1}`}
                  fill
                  sizes={tile.span === 'full' ? '430px' : '215px'}
                  className="object-cover"
                  loading={order < 5 ? 'eager' : 'lazy'}
                />
              </span>
            </button>
          );
        })}
      </div>

      {active !== null &&
        createPortal(
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm"
            onClick={() => setActive(null)}
          >
            Close
          </button>
          <button
            type="button"
            className="gallery-nav gallery-nav-prev"
            onClick={(event) => {
              event.stopPropagation();
              show(-1);
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <Image
            src={wedding.gallery[active]}
            alt={`Gallery ${active + 1}`}
            width={1280}
            height={1280}
            className="max-h-[85svh] w-auto max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="gallery-nav gallery-nav-next"
            onClick={(event) => {
              event.stopPropagation();
              show(1);
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>,
        document.body,
      )}
    </section>
  );
}
