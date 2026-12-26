# Portfolio

A static site with no dependencies. All text lives in `content.mjs`.

1. Run `npm run dev` and open http://localhost:4321.
2. Edit `content.mjs`, then refresh. The bar at the top lists what is left.
3. Put screenshots and `resume.pdf` in `public/`. Large projects go in `projects`, smaller ones in `more`.
4. Remove `draft: true` from each project that is ready. Drafts never go live.
5. Run `npm run build`. It stops if anything is still a TODO, a file is missing, or no project is ready.

## Put it online

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository. If it is inside a larger repository, set Root Directory to this folder. The build settings are in `vercel.json`.
3. In the Vercel project, open Settings, then Domains, and add your domain. Create the DNS records Vercel shows you at your registrar.
4. Set `siteUrl` in `content.mjs` to the final address and push again.
