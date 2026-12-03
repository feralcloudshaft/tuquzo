// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Optional Pine Script execution runtime entry.
 * Bundled into dist/pine-engine.js when user runs `npm run add:pine`.
 */
import { PineWorkerEngine } from '@luxalgo/vela-pinets';

if (typeof window !== 'undefined') {
  window.PineWorkerEngine = PineWorkerEngine;
}
