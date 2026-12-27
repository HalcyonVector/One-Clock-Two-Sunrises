import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
// Astryx has literal U+FFFD characters in template strings; hosts can mistake them for broken UTF-8.
const escapeFFFD = {
  name: 'escape-fffd',
  enforce: 'post',
  generateBundle: {
    order: 'pre',
    handler(_, bundle) {
      for (const f of Object.values(bundle))
        if (f.type === 'chunk') f.code = f.code.replaceAll('\uFFFD', '\\uFFFD');
    },
  },
};
// the second build, for prerender.js, only makes a script for Node
export default defineConfig(({ isSsrBuild }) => ({
  plugins: isSsrBuild ? [react()] : [react(), escapeFFFD, viteSingleFile()],
  ssr: { noExternal: [/^@astryxdesign/, /^@stylexjs/] },
  build: { assetsInlineLimit: 1e8 },
}));
