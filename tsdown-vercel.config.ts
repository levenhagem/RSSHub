import { createRequire } from 'node:module';

import { defineConfig } from 'tsdown';

const require = createRequire(import.meta.url);

export default defineConfig({
    entry: ['./lib/server.ts'],
    // Wait for https://github.com/vercel/vercel/pull/14429
    // Then we can set outDir to outputDirectory in vercel.json
    outDir: 'src',
    minify: true,
    shims: true,
    clean: true,
    // copy: [{ from: 'lib/assets', to: 'dist' }],
    // Ensure CJS packages that require ESM dependencies use a compatible entry.
    alias: {
        zod: require.resolve('zod'),
    },
    deps: {
        onlyBundle: false,
        alwaysBundle: [/^(sanitize-html|htmlparser2|entities|domhandler|domutils|dom-serializer|domelementtype|header-generator|zod)(\/|$)/],
    },
});
