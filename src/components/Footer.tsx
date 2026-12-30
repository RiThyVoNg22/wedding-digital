import { wedding } from '@/config/wedding';

export function Footer() {
  return (
    <footer className="px-4 pb-8 pt-10 text-center">
      <p className="font-script text-3xl text-blush-700">
        {wedding.groom.nameEn.split(' ').slice(-1)} & {wedding.bride.nameEn.split(' ').slice(-1)}
      </p>
      <p className="mt-2 font-cinzel text-sm tracking-[0.16em] text-blush-600">
        {wedding.date.monthEn} {wedding.date.day}, {wedding.date.year}
      </p>
      <p className="mt-4 font-khmer text-xs text-blush-500">សូមអរគុណសម្រាប់ការចូលរួម</p>
    </footer>
  );
}
