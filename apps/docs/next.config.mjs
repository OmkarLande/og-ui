/** Static export: `next build` writes out/, served as plain files (nginx, Docker, any host). */
export default {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
