# Chloe & Paul Wedding Website

A simple React + Vite wedding website with five pages:
- Home
- Reception Details
- Travel & Accommodations
- FAQ
- RSVP

The design uses the wedding palette: Wisteria, Sky Blue, Sage Green, Cream, and Champagne.

## Run locally

1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

To make a production build:

```bash
npm run build
```

The built site will be in `dist/`.

## Customize the placeholder information

Edit `src/siteConfig.js` to update:
- Names
- Wedding date and month
- Venue and address
- Reception time
- RSVP deadline
- Google Forms RSVP URL
- Contact information

The website intentionally does **not** display ceremony time or location. Ceremony details can be shared directly with guests who are invited to the ceremony.

## RSVP setup

This starter uses a link to an external Google Form rather than a custom backend or database.

1. Create your Google Form.
2. Copy its responder link.
3. Replace `https://forms.gle/REPLACE_WITH_YOUR_GOOGLE_FORM` in `src/siteConfig.js` with your actual link.

The current link is only a placeholder. No RSVP responses are collected until you connect your Google Form.

## GitHub Pages

This project uses `HashRouter` and a relative Vite base path to work with GitHub Pages project sites.

1. Create a GitHub repository and upload these project files.
2. In the repository settings, enable GitHub Pages using GitHub Actions (or configure a Vite deployment workflow).
3. Build the project with `npm run build`; deploy the contents of `dist/`.

You can add a GitHub Actions workflow later if you want deployment to happen automatically whenever you push changes.
