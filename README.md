# Laccho Solutions website

Website for lsptfin.com, built with React and Vite.

    npm install
    npm run dev      # local preview
    npm test
    npm run build    # output in dist/

- Phone, WhatsApp, email, address and CIN: copy `.env.example` to `.env` and fill it in. On Vercel, add the same names under Settings > Environment Variables, then redeploy.
- Text, loans and photos: `src/content.js`.
- Call-back requests go to `api/lead.js` (a Vercel function), which emails them once `SMTP_USER` and `SMTP_PASS` are set. Until then the form offers to send the request by email.
