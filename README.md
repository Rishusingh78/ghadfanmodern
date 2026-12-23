# Ghadfan Modern website

Responsive Next.js App Router site for Ghadfan Modern Trad. Projects Asstd.

## Pages

- `/` — corporate homepage with company, services, client preview and contact links
- `/about` — company overview and working approach
- `/services` — service areas
- `/clients` — official logo portfolio and text-only client names where no suitable logo is available
- `/contact` — company contact details, enquiry form and Sohar location map

## Run locally

```bash
npm install
npm run dev
```

## Contact form setup

Copy `.env.example` to `.env.local` and configure `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `RESEND_API_KEY`. The destination defaults to `projectsgadhfan@gmail.com`; set `CONTACT_FROM_EMAIL` to a sender verified with Resend. The API key is used only by the server-side `/api/contact` route and must never be exposed as a `NEXT_PUBLIC_` variable. The route validates submissions, limits each client address to five requests per ten minutes per server process, and sets the visitor's email as the reply-to address. Until Resend is configured, the site prompts visitors to call the company and the API returns an error rather than reporting a false success.

Contact details: projectsgadhfan@gmail.com, +968 97007 448, Rakesh P. Raj, Manager (Mechanical), Sohar, Sultanate of Oman.

## Imagery and portfolio

The available Ghadfan logo asset is used in the shared header, footer and homepage welcome popup; the supplied refinery scene is used for the homepage and page banners. Other industrial photographs are illustrative Unsplash images, not representations of completed Ghadfan projects; replace them with approved original imagery when available. Client names are displayed after confirmation by Ghadfan. The official Arabian Industries and Orbital International logos appear in the portfolio grid. The available official Jindal Steel wordmark is white, so the related client names are listed as text rather than placing the mark on a light background or recoloring it. Sohar Steel LLC and Basheer Gulf are also listed as text until trusted logo sources are available.
