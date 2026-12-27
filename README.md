# urps.in

Website of Urban And Rural Protection Services. A static site built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Everyday changes

| To change | Edit |
| --- | --- |
| Clients | `src/data/clients.yaml` (logos go in `src/assets/clients`) |
| Jobs on the Careers page | `src/data/jobs.yaml` |
| Phone, email, address, services, licence numbers, FAQs | `src/data/company.ts` |
| Page text and photos | `src/pages/`, one file per page |
| Colours and layout | `src/styles/global.css` |

Instructions for adding a client are at the top of `clients.yaml`. You can edit it directly on GitHub. The build stops with an error if a sector is misspelled or a logo file is missing, so a bad entry never reaches the live site.

## Run it locally

Needs Node 24 (`brew install node@24`).

```bash
npm install
npm run dev
```

## Publishing

Pushing to `main` builds and deploys through `.github/workflows/site.yml`. In the repository settings, **Pages > Build and deployment > Source** must be set to **GitHub Actions**.
