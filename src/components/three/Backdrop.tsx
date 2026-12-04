'use client';
import dynamic from 'next/dynamic';
import { Component, useEffect, useState, type ReactNode } from 'react';

const CityScene = dynamic(() => import('./CityScene'), { ssr: false });

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

/** CSS skyline is always underneath, so unsupported devices still get a city. */
export default function Backdrop() {
  const [mode, setMode] = useState<{ ok: boolean; still: boolean }>({ ok: false, still: false });
  const [active, setActive] = useState(true);
  useEffect(() => {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setMode({ ok: !!gl && !saver, still: mq.matches });
    const t = window.setTimeout(apply, 150);
    const vis = () => setActive(!document.hidden);
    mq.addEventListener('change', apply); document.addEventListener('visibilitychange', vis);
    return () => { clearTimeout(t); mq.removeEventListener('change', apply); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return (
    <div aria-hidden="true" className="backdrop pointer-events-none fixed inset-0 -z-10">
      <div className="skyline absolute inset-0" />
      {mode.ok && <Boundary><div className="absolute inset-0"><CityScene still={mode.still} active={active} /></div></Boundary>}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(7,8,12,.85))]" />
    </div>
  );
}
