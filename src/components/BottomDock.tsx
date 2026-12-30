'use client';

import { GalleryIcon, InfoIcon, MapIcon, MessagesIcon } from '@/components/InviteIcons';

const items = [
  { id: 'information', label: 'Information', Icon: InfoIcon },
  { id: 'gallery', label: 'Gallery', Icon: GalleryIcon },
  { id: 'map', label: 'Map', Icon: MapIcon },
  { id: 'messages', label: 'Messages', Icon: MessagesIcon },
];

export function BottomDock() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto flex w-full max-w-[430px] items-center justify-center gap-3 px-4 pb-[calc(1.15rem+env(safe-area-inset-bottom))]">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          aria-label={`Scroll to ${item.label}`}
          onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
          className="dock-button"
          style={{ animationDelay: `${index * 0.18}s` }}
        >
          <item.Icon className="dock-icon" />
        </button>
      ))}
    </nav>
  );
}
