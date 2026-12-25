# Shreeyansh Janu — Portfolio

Next.js + TypeScript + Tailwind CSS + Motion + Lucide.

## Production

[Open the portfolio](https://shreeyansh-portfolio-amber.vercel.app/)

Vercel is connected to the `main` branch of `Shreeyanshjanu/shreeyansh-portfolio`.
Saving a local file only changes the development preview. Push a commit to
`main` to update production, or merge a pull request into `main`.
Vercel updates the public URL after a successful build.

For example, after editing the portfolio content on `main`:

```sh
git status
git add src/data/portfolio.ts
git commit -m "Update portfolio content"
git push origin main
```

Stage any new images or component changes alongside the content. Check the
[Vercel project](https://vercel.com/arthurmorgan5984-3393s-projects/shreeyansh-portfolio)
for build logs and deployment status. See [Vercel for GitHub](https://vercel.com/docs/git/vercel-for-github).

## Run
    npm install
    npm run dev      # http://localhost:3000

## Edit content
All text, links and images live in `src/data/portfolio.ts`. Empty links ("") show as "coming soon".

- Profile photo: replace `public/profile-main.png` with a square portrait, or edit `profile.image`.
- Project screenshots: put them in `/public/projects/`, set each project's `image`.
- Resume: edit `profile.resumeUrl` to point to a shareable link or a PDF in `public/`.
- Anything in `public/` can be downloaded by visitors. Keep private files out of the repository.
- Favicon: replace `public/icon.svg`.
