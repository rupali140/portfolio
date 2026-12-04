import { base } from '@/data/profile';
export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col justify-center">
      <p className="eyebrow">404</p>
      <h1 className="font-display text-6xl font-bold md:text-9xl">Wrong turn.</h1>
      <a href={`${base}/`} className="btn btn-solid mt-8 self-start">Back to the portfolio</a>
    </main>
  );
}
