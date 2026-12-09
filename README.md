# `Astro.request.headers` warning on every prerendered page with a Solid island

Static output, no adapter, one Solid island rendered from two pages. Nothing
in `src/` touches `Astro.request`.

```sh
npm install
npm run build
```

Both pages log:

```
[WARN] `Astro.request.headers` was used when rendering the route `src/pages/index.astro'`.
`Astro.request.headers` is not available on prerendered pages. [...]
```

Remove `<Island client:load />` from both pages, or drop the `solid()`
integration, and the build is silent.
