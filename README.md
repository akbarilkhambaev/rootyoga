# ROOT Yoga

ROOT is a bilingual Next.js website for an online yoga brand focused on recorded practices, live classes, membership and a future member platform.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- shadcn/ui-style component layer with Radix primitives

## Included pages

- Home
- About
- Practices
- Live classes
- Membership
- Account
- Blog
- Contact

The site is available under `/ru` and `/en` with a locale-aware navigation and language switcher.

## Product scope covered

- Brand-first landing page for ROOT
- Practice catalog cards with duration, level, price and purchase CTA
- Live class schedule UI with booking CTA
- Membership overview with monthly and yearly plans
- Personal account UI shell for purchases, subscriptions and payment history
- Blog teaser grid for SEO-oriented content
- Contact section with social links and a contact form layout
- Free practice offer for new users

## Current limitations

The project currently implements the frontend experience and content architecture. These integrations are intentionally left for the next step:

- Authentication and registration
- Payment providers such as cards, Apple Pay and Google Pay
- Subscription billing and renewals
- Protected video streaming and anti-download delivery
- CMS integration with Webflow, WordPress or headless content source
- Live event delivery and post-purchase Zoom link automation

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
