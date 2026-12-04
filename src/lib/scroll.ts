import type Lenis from 'lenis';
/** Shared mutable state read by the 3D scene without causing React renders. */
export const view = { progress: 0, velocity: 0, x: 0, y: 0 };
export const lenisRef: { current: Lenis | null } = { current: null };
