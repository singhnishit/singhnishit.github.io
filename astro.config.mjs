// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build/config
export default defineConfig({
  site: 'https://nishitsingh.in',
  base: '',
  redirects: {
    '/blog/1_heros-journey/': '/blog/reading-watching-listening/',
    '/blog/3_swarms2/': '/blog/how-does-an-smat-kill-itself/',
    '/blog/4_decisiontheory/': '/blog/decision-theory/',
    '/blog/5_modellingmodel/': '/blog/could-a-model-model-a-model/',
    '/blog/6_eliza/': '/blog/talking-to-eliza/',
    '/blog/7_corrigibility/': '/blog/termination-ambivalence/',
    '/blog/8_eigenism/': '/blog/source-code-identities/',
    '/blog/9_connected-welfare/': '/blog/connected-welfare/',
    '/blog/10_adaptivity/': '/blog/adaptive-vs-non-adaptive-queries/',
    '/blog/11_abstractions/': '/blog/concepts-and-random-walks/',
    '/blog/heros-journey/': '/blog/reading-watching-listening/',
    '/blog/swarms2/': '/blog/how-does-an-smat-kill-itself/',
    '/blog/decisiontheory/': '/blog/decision-theory/',
    '/blog/modellingmodel/': '/blog/could-a-model-model-a-model/',
    '/blog/eliza/': '/blog/talking-to-eliza/',
  },
  markdown: {
    shikiConfig: { theme: "css-variables", langAlias: { python3: "python" } },
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
