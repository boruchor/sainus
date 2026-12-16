# Сайн ус

Next.js (App Router), TypeScript, CSS Modules. No animation library.

    npm install
    npm run dev

Structure

    app/                      layout, global tokens, page
    components/Preloader      rising water intro and split curtain
    components/Navbar         header, links, full screen menu
    components/Hero           headline, water canvas, bubbles, services
    components/Roll           shared rolling text hover
    hooks/useMagnetic.ts      magnetic buttons

Brand tokens live in app/globals.css (:root). Change the wordmark in Navbar.tsx (BRAND) and Preloader.tsx (WORD).
