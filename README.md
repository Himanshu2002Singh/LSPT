# Laccho Solutions website

Website for lsptfin.com, built with React and Vite.

    npm install
    npm run dev      # local preview
    npm test
    npm run build    # output in dist/

- Phone, WhatsApp, email, address and CIN: copy `.env.example` to `.env` and fill it in. On Vercel, add the same names under Settings > Environment Variables, then redeploy.
- Loans, photos and homepage text: `src/data/content.js`. Founders, vision and mission: `src/data/about.js`.
- Pages: `src/pages/index.jsx`. A new page also needs its address in `vercel.json`.
- Call-back requests go to `api/lead.js` (a Vercel function), which emails them once `SMTP_USER` and `SMTP_PASS` are set. Until then the form offers to send the request by email.
