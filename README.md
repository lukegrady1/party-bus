# Cape Cod Party Bus

Luxury party bus rental website built with Next.js, Tailwind CSS v4, and Framer Motion. Dark maritime-inspired design with Bricolage Grotesque + Sora typography.

![Cape Cod Party Bus Hero](public/images/hero-preview.PNG)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

Copy `.env.local` and fill in your values:

```
GHL_WEBHOOK_URL=              # GoHighLevel contact form webhook
GHL_ESTIMATE_WEBHOOK_URL=     # GoHighLevel estimate webhook (optional)
NEXT_PUBLIC_PRIMARY_DOMAIN=   # Production domain (e.g. capecodpartybus.com)
NEXT_PUBLIC_GOOGLE_REVIEW_LINK= # Google review link
NEXT_PUBLIC_GTM_ID=           # Google Tag Manager container ID
```

## Deploy on Netlify

1. Connect this repo to [Netlify](https://app.netlify.com)
2. Set the build command to `npm run build`
3. Set the publish directory to `.next`
4. Add your environment variables in the Netlify dashboard
5. Deploy

## Project Structure

- `src/lib/site-config.ts` — Single source of truth for all client data
- `src/components/` — Layout, sections, UI, forms, and motion components
- `src/app/` — 8 pages: Home, Fleet, Occasions, Pricing, Gallery, About, FAQ, Contact
- `public/images/` — All site imagery organized by page
