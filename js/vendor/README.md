# Vendored libraries

Third-party code copied into the repo so the game makes no requests to outside servers. It loads on filtered networks and is fully cached offline from the first visit.

**Don't edit these files.** CI checks their hashes.

## inkjs 2.4.0

| | |
| --- | --- |
| File | `ink-full.js` (runtime + compiler, UMD build, exposes `window.inkjs`) |
| Source | npm package [`inkjs@2.4.0`](https://www.npmjs.com/package/inkjs/v/2.4.0), `dist/ink-full.js` |
| Package integrity (npm) | `sha512-EoPCYESIbMtfI8SqEDZCJwn+A5is0QozMLw250iic1ReJCgZpRKIezWj0VqgRUzAx0f3MmEbsUjY/ILe2815JQ==` |
| File SHA-256 | see `ink-full.js.sha256` |
| License | MIT, see `inkjs-LICENSE.md` |

We ship `ink-full.js` rather than the smaller runtime-only `ink.js` because the game falls back to compiling the `.ink` sources in the browser when no precompiled `narrative/main.ink.json` exists.

The file ends with a `sourceMappingURL` comment, but the `.map` file isn't included. DevTools may warn that it can't load the source map. That warning is harmless.

### Updating

1. Download and check the package:
   ```bash
   npm pack inkjs@<version>
   npm view inkjs@<version> dist.integrity   # must match the downloaded .tgz
   ```
2. Extract it and copy `package/dist/ink-full.js` and `package/LICENSE.md` here, replacing the old files. Rename the license file to `inkjs-LICENSE.md`.
3. Regenerate the hash: `sha256sum ink-full.js > ink-full.js.sha256`
4. Update the version **everywhere it appears**:
   - this file
   - the compile step in `.github/workflows/ci.yml`
   - the root `README.md`
   - `docs/getting-started.md`
   - `docs/roles/narrative-designer.md`
   - `.github/pull_request_template.md`

   The CLI compiler and the browser runtime must be the same version.
5. Bump `CACHE_VERSION` in `sw.js`.
6. Play the whole story, and check that a save made before the update still loads.
