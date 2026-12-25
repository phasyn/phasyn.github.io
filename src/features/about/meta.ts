import type { Copy } from '../../i18n/locale.tsx';

export const ABOUT_META: Copy<{ title: string; description: string }> = {
  'zh-hant': {
    title: '為什麼要自己做？ · 關於 — Phasyn Studio 1.2',
    description:
      'DennySORA 談為什麼想自己決定角色落地的那一格，以及如何在 Phasyn Studio 1.2 用分鏡引導動作，自己寫 CUDA 核心加速 H3 注意力運算。',
  },
  ja: {
    title: 'なぜ自分で作るのか · このプロジェクトについて — Phasyn Studio 1.2',
    description:
      '着地の瞬間を自分で決めたい。DennySORA が Phasyn Studio 1.2 の絵コンテガイドと、H3 のアテンション計算を高速化する自作 CUDA カーネルについて語ります。',
  },
  en: {
    title: 'Why Build It Myself? · About — Phasyn Studio 1.2',
    description:
      'DennySORA on choosing the exact frame for a landing, guiding motion with storyboards and writing a CUDA kernel to speed up H3 attention in Phasyn Studio 1.2.',
  },
};
