# pedro-serrano-web

Portfolio site for Pedro Serrano: a [Next.js](https://nextjs.org/) (Pages Router) site with a scroll-driven [react-three-fiber](https://r3f.docs.pmnd.rs/) scene and two photo galleries.

## Getting started

Use the Node version in `.nvmrc` (`nvm use`), then:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Add `?debug=true` to the URL for orbit controls and the Leva tuning panel.

## Adding or reordering photos

All gallery content lives in [`content/projects.json`](content/projects.json), with one array per gallery (`built` and `experiments`). **Array order is display order.**

1. Put the image in `public/uploads/`.
2. Add an entry at the position where it should appear:

   ```json
   {
     "id": "kkd-7",
     "image": "/uploads/kkd-7.jpg",
     "alt": "Short description of the photo",
     "body": "**KKD**\\\nYear: 2022\\\nLocation: Berlin, Germany"
   }
   ```

   - `id`: any unique string.
   - `body`: markdown, shown on hover. `**bold**`, `[links](https://…)` and line breaks (a `\` at the end of a line, written `\\\n` in JSON) all work.

The image's width and height are read at build time to pick a landscape, square or portrait card.
