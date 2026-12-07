<p align="center">
  <img src="content/media/tailless-logo.png" alt="tailless" width="720" />
</p>

# tailless-website

Official project website for the **tailless** ecosystem (`tail-editor`, `tailless-core`, `tailless-spec`, and `tailless-github-publish`), authored directly as [`content-graph/0.1`](https://github.com/jcklpe/tailless-spec) JSON documents and published statically to GitHub Pages.

- **Live site**: https://jcklpe.github.io/tailless-website/
- **Compiler**: [`jcklpe/tailless-github-publish`](https://github.com/jcklpe/tailless-github-publish)

## Structure

- `content/` — `content-graph/0.1` JSON pages, `site-settings.json`, and `media/` assets (directly editable with [`tail-editor`](https://github.com/jcklpe/tail-editor))
- `editor-theme.json` — `tail-editor-theme/0.1` Warm Paper & Blueprint light/dark palette
- `frontend/` — local static build entrypoint (`npm --prefix frontend run build`)
- `.github/workflows/pages.yml` — automated GitHub Pages build and deploy

## Local Build & Validation

```sh
# Validate content graph JSON
../tailless-core/target/debug/tailless-cli validate content/site-settings.json content/pages/*.json

# Build static output into ./dist
npm --prefix frontend run build
```

## License

`AGPL-3.0-only` (see [LICENSE](LICENSE)).
