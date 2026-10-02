# More Good Things

The parent company website for More Good Things LLP, featuring InviteStory, WonderKind, CloseList, WebTally (wedtally.com), and Vowvel.

## Local development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist` folder to any static host. Brand details and links are in `src/main.jsx`; styles are in `src/styles.css`.

The contact button currently opens an email draft to `support@amnasahamed.com`, the public support address listed on WonderKind. Replace it with the preferred parent company inbox when available. No messages are sent by the website itself.

Company logos were provided in the project. Product artwork and descriptions are based on the five brand websites supplied by the owner. Wedtally.com currently displays the brand name WebTally; the website follows that on-page spelling. Its description only covers the visible wedding-planning setup. The parent company positioning and philosophy are draft copy for review.

## Generated artwork

Ten original PNGs are saved in `public/generated/`, created with the built-in image_gen tool in a coordinated paper-and-clay style. Full prompts are recorded in `asset-prompts.json`. Original logos remain unchanged. The website serves smaller responsive WebP derivatives, with PNG fallbacks.

Open `/generated/index.html` in the local preview for the downloadable asset gallery. `more-good-things-png-assets.zip` contains all ten PNGs and the prompt set.
