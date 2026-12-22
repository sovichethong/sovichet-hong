# Hong Sovichet

Portfolio and backend handbook, live at https://sovichethong.github.io/sovichet-hong/

Built with Next.js as a static export and published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000/sovichet-hong/

## Edit it

- `src/data/portfolio.ts`: profile, experience, projects, and the resume. After changing them, run `npm run cv` to rebuild the resume PDF (needs Google Chrome)
- `src/data/handbook/`: handbook guides, one file each

Everything here is public. Keep employer systems, hosts, partner names, and personal contact details out of it.

The base path must match the repository name. Change `BASE_PATH` in `src/data/portfolio.ts` if you rename the repository.
