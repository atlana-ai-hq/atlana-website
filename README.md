<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/atlana-ai-hq/.github/main/brand/primary-dark.svg">
    <img src="https://raw.githubusercontent.com/atlana-ai-hq/.github/main/brand/primary-light.svg" alt="Atlana" width="96">
  </picture>
</p>

# atlana-website

The website for the Atlana ecosystem: [Atlana Station](https://github.com/atlana-ai-hq/atlana-station), [moons](https://github.com/atlana-ai-hq/atlana-moons) and [Constellations](https://github.com/atlana-ai-hq/constellations).

Built with Next.js and deployed on Vercel.

## Develop

```sh
pnpm install
pnpm dev            # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm build && pnpm check-links
```

Every command shown on the site must exist in the release the page names (`lib/site.ts` holds the atlana version).

## License

MIT
