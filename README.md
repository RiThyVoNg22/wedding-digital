# Wedding Digital

Bilingual Khmer-English wedding invitation for Yoen Sokthearith and Chea Thaliya.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Guest names

- Shared invite: `/?to=Ms.%20Liya%20and%20Rith`
- Unique guest link: create one in [`/admin`](http://localhost:3000/admin)

Default admin password: `wedding-admin` (override with `ADMIN_PASSWORD`).

If Supabase keys are not set, guests and greetings are saved in `data/store.json`.

## Supabase (optional)

1. Create a project and run [`supabase/schema.sql`](supabase/schema.sql).
2. Copy [`.env.example`](.env.example) to `.env.local` and add the URL plus service role key.
