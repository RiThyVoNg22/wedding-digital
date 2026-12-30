export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    (process.env.NODE_ENV === 'production'
      ? 'https://wedding-rith-liya.onrender.com'
      : 'http://localhost:3000');

  return raw.replace(/\/$/, '');
}
