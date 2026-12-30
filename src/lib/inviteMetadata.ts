import type { Metadata } from 'next';
import { wedding } from '@/config/wedding';
import { guestInviteTitle } from '@/lib/guest';
import { getSiteUrl } from '@/lib/site';

export function guestInviteDescription(): string {
  return `ចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ របស់យើងខ្ញុំដែលនឹងប្រព្រឹត្តទៅនៅ ${wedding.date.weekdayKm} ទី${wedding.date.day} ${wedding.date.monthKm} ឆ្នាំ${wedding.date.year} នៅ${wedding.venue.nameKm} ${wedding.date.timeKm} សូមអរគុណ។`;
}

export function inviteMetadata(guestName: string, path = '/'): Metadata {
  const title = guestInviteTitle(guestName);
  const description = guestInviteDescription();
  const imageUrl = `${getSiteUrl()}${wedding.ogImage}`;
  const image = {
    url: imageUrl,
    secureUrl: imageUrl,
    width: 1672,
    height: 941,
    alt: title,
    type: 'image/jpeg',
  };

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      siteName: `${wedding.groom.nameEn} & ${wedding.bride.nameEn}`,
      locale: 'km_KH',
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}
