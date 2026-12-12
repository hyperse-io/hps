import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { defineDocs } from 'fumadocs-mdx/macro';

/**
 * Fumadocs MDX 16 defines collections in app code through the Macro API.
 * The bundler plugin reads this call statically, so `dir` must stay a literal.
 *
 * Docs are async by default, so content is loaded on demand. The pages of this
 * site are small, and keeping them upfront avoids reworking every page to await
 * `page.data.load()`.
 */
export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: false,
  },
});

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  // Resolves the `icon` frontmatter field into a Lucide React element for the
  // sidebar. Without this the value stays a string and renders as nothing.
  plugins: [lucideIconsPlugin()],
});
