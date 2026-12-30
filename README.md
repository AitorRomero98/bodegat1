# Restaurant site (Astro + Pages CMS)

## Run locally
Needs Node 22.23.4 or newer.

    npm install
    npm run dev

## Publish
1. Push this folder to a new GitHub repository.
2. In Netlify or Cloudflare, import the repo. Build command: `npm run build`. Output folder: `dist`.
3. Go to https://app.pagescms.org, sign in with GitHub, install the app on the repo and open it.
4. Invite the client by email from the project's collaborators.

## Finish
- Paste the reservation iframe URL into `src/config.js`.
- Test a photo upload (cover and inside the text) and a PDF upload, then check the live site.
