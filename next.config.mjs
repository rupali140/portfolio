/** Static export: works on Vercel, Netlify or GitHub Pages. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export default { output: 'export', basePath, images: { unoptimized: true }, reactStrictMode: true, devIndicators: false };
