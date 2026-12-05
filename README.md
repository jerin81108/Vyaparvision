# VyaparVision

A premium, scroll-driven single-page pitch experience for VyaparVision. Its ten story sections move from the Kirana digitization gap to the product vision, followed by an interactive ledger-to-catalog demo. Built with Vite, vanilla JavaScript, Three.js, GSAP/ScrollTrigger, and Lenis.

## Local development

Requires Node.js 20.19+ (or a current LTS release). Run `npm install`, then `npm run dev`; Vite prints the local URL. Create a production bundle with `npm run build` and inspect it with `npm run preview`.

## Demo and Gemini Vision

The upload demo renders sample catalog entries when extraction is unavailable. The Vercel serverless endpoint `api/extract.js` returns mock JSON without a key; to enable Gemini 2.5 Flash Vision, add `GEMINI_API_KEY` as a Vercel project environment variable and redeploy. Endpoint shape: `{ items: [{ item, qty, price, language }] }`.

## Deploy to Vercel

Import this directory into Vercel, select the Vite framework preset, then deploy. `vercel.json` configures the extraction function. The WhatsApp button builds an encoded order link; set a store number in `main.js` if you want orders routed to a specific store.

## Accessibility and performance

Includes semantic landmarks, visible keyboard focus, mobile layouts, reduced-motion support, a capped-DPR instanced Three.js scene with low-core fallback, scroll-linked scene arrangements, and a labeled image/camera input.  