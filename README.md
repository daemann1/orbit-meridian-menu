# Orbit Meridian Leisure and Suites – Digital Menu

React + Vite static site. Routes: `/` (home), `/food`, `/drinks`. No cart, checkout or accounts.

## Run locally
```
npm install
npm run fetch-assets   # downloads the Figma images (see "Images" below)
npm run dev            # http://localhost:5173
```

## Where to edit things (then redeploy)
| What | File |
|---|---|
| Food items, prices, descriptions, categories, category chips | `src/data/food.json` |
| Drinks items, prices, descriptions, categories, chips | `src/data/drinks.json` |
| Home page text, hamburger menu entries, About / Find Us / Contact details, hotel name | `src/data/site.json` |
| Colours, fonts, spacing | `src/styles.css` (tokens at the top) |
| Item / section layout | `src/components/MenuParts.jsx` |

- **Add an item:** copy one `{ "name", "description", "price", "image" }` block inside a section's `items` list.
- **Add a category:** add a section (`id`, `title`, `description`, `items`) and a matching entry in that file's `chips` list: `["id", "Chip label"]`.
- **About / Find Us / Contact:** fill the empty fields in `site.json` (`about.text`, `findUs.address`, `findUs.mapUrl`, `contact.phone`, `contact.whatsapp` (a full wa.me link), `contact.email`, `contact.instagram`). Empty fields show "Details coming soon."

## Images
All images live in `public/images/` (`home/`, `food/`, `drinks/`). Each item's `image` field is a path inside that folder, e.g. `"food/d89a8775883054fb.png"`.
- To replace a photo: drop a new file into the folder (any name) and change the item's `image` value to match. Square photos (at least 480×480) work best.
- `npm run fetch-assets` downloads the original Figma images. Figma's links expire after about 7 days, so if it reports failures, ask Claude to retrieve fresh links (update `scripts/asset-prefixes.json`) or export the images from Figma into the folders above.
- A missing image shows as an empty tile; the layout does not break.

## Deploy (Vercel)
1. Put this folder in a GitHub repository (`git init`, commit, push) – include `public/images`.
2. Go to vercel.com → **Add New… → Project** → import the repository. Vercel detects Vite automatically (build `npm run build`, output `dist`). Click **Deploy**.
3. You get a public URL like `https://your-project.vercel.app`. Turn that URL into a QR code with any QR generator.
4. To publish changes later: edit the files, commit and push – Vercel redeploys automatically. (Without GitHub: `npm i -g vercel`, then `vercel --prod` in this folder.)
`vercel.json` already makes `/food` and `/drinks` work when opened directly or from a QR code.
