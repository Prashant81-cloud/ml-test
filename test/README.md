# ShopNest homepage

A responsive React storefront built with Vite. The homepage includes product
search, category filters, a demo bag counter, and an email signup interaction.
The `/new` route renders `src/pages/New.tsx`.

## Run locally

From this directory:

```bash
npm install
npm run dev
```

## Deploy to Vercel without Git

The project is configured in `vercel.json` to install dependencies, run the
Vite production build, publish the `dist/` output directory, and serve client
routes such as `/new` on direct visits and refreshes. You can deploy the local
project folder directly with the Vercel CLI; no Git repository or GitHub
connection is needed.

1. Install [Node.js](https://nodejs.org/) if it is not already installed.
2. Open a terminal in this project folder (the folder containing `package.json`
   and `vercel.json`).
3. Optional: verify the project locally:

   ```bash
   npm install
   npm run build
   ```

4. Deploy the folder to production:

   ```bash
   npx vercel --prod
   ```

5. On the first run, sign in to Vercel when prompted and confirm the project
   setup. Vercel will build the app and print the live deployment URL.

For later updates, make your changes in this folder and run `npx vercel --prod`
again. The app uses remote Unsplash images and Google Fonts.
