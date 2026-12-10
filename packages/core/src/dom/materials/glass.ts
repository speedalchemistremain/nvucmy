// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { renderGlass } from '../glass/renderer.ts';
import type { CanvasMaterial } from './material.ts';

/** Opt-in glass finish. No WebGL context is created until the first render. */
export const glass: CanvasMaterial = {
  id: 'glass',
  margin: 3,
  render: (...args) => renderGlass(...args),
};
