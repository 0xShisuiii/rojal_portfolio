# rojal_portfolio

Video portfolio for Rojal, built with Next.js.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Edit it

- `data/portfolio.js` holds all the text: bio, Reels, process steps, services, contact details.
- Reels link to the Instagram profile for now. Put a single Reel address in its `link` field to open that Reel instead.
- `public/assets/` holds the short preview clips (`r1.mp4`) and poster images (`r1.jpg`) plus `profile.jpg`.
  To change a Reel, replace its `.mp4` and `.jpg` and keep the same names, or add a new id to `data/portfolio.js`.
- Colours and fonts are CSS variables at the top of `app/globals.css`. Dark mode follows the visitor's system setting.

## Make a preview clip

```bash
ffmpeg -ss 0 -t 12 -i original.mp4 -an -vf "scale=360:640,fps=24" -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart public/assets/r6.mp4
ffmpeg -ss 5 -i original.mp4 -frames:v 1 -vf scale=540:960 public/assets/r6.jpg
```

## Deploy

Push to GitHub and import the repo in Vercel. No settings are needed.
