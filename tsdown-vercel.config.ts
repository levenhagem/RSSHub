import { defineConfig } from 'tsdown';

export default defineConfig({
    entry: ['./lib/server.ts'],
    // Wait for https://github.com/vercel/vercel/pull/14429
    // Then we can set outDir to outputDirectory in vercel.json
    outDir: 'src',
    minify: true,
    shims: true,
    clean: true,
    // copy: [{ from: 'lib/assets', to: 'dist' }],
    deps: {
        onlyBundle: false,
        // Keep zod external: the bundled CommonJS header-generator must resolve
        // zod's CommonJS export (index.cjs) through Node's require condition.
        // Inlining zod selects its ESM entry (index.js), causing ERR_REQUIRE_ESM.
        neverBundle: ['zod'],
        alwaysBundle: [/^(sanitize-html|htmlparser2|entities|domhandler|domutils|dom-serializer|domelementtype|header-generator)(\/|$)/],
    },
});
