// Injected by vite.config.ts from scripts/site-assets.ts: the optional captures and stills that exist in public/.
declare const __SIGNAL_RUNS__: (typeof import('../public/data/night-signal.json'))['runs'];
declare const __SITE_ASSETS__: {
  nightSignal: boolean;
  ui: Record<string, { width: number; height: number }>;
  art: Record<string, { width: number; height: number; hidpi: boolean }>;
  tour: Record<string, { width: number; height: number }>;
};
