# nudge-docs

The pages of [Nudge](https://apps.apple.com/app/id6817124230) that the App Store asks for: `nudge.zenoova.com`.

A static Next.js site, light only, published on GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

## Pages

Each Markdown file of `content/` is a page: `support.md` is `/support/`, and `index.md` is the home page. `Title` and
`Description` in the front matter are those of the page. HTML written in the Markdown is kept. Pictures are in `public/`.

| File | Address | In the App Store listing |
|---|---|---|
| `content/marketing.md` | `/marketing/` | Marketing URL |
| `content/privacy-policy.md` | `/privacy-policy/` | Privacy policy URL |
| `content/support.md` | `/support/` | Support URL |
| `content/user-privacy.md` | `/user-privacy/` | Privacy choices URL |
| `content/user-policy.md` | `/user-policy/` | |

The store listing and old links use `nudge.gumbraise.com`, with addresses such as `/?support`. That domain has to redirect to
`nudge.zenoova.com`, keeping what follows the domain; a script in `src/app/layout.tsx` then sends `/?support` on to `/support/`.
Keep both.

The project menu of the navbar reads `database/projects.json` of [Zenoova/zenoova](https://github.com/Zenoova/zenoova).
