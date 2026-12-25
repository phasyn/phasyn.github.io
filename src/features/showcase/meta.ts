import type { Copy } from '../../i18n/locale.tsx';

export const SHOWCASE_META: Copy<{ title: string; description: string }> = {
  'zh-hant': {
    title: '雪夜信號 · 製作解析 — Phasyn Studio',
    description:
      'RTX 5080 單層注意力重測，自研核心中位加速 1.83 倍。查看單張 H200 的 11 次實測、七個鏡頭的剪輯位置，下載參數與數據。',
  },
  ja: {
    title: '雪夜のシグナル · 制作の裏側 — Phasyn Studio',
    description:
      'RTX 5080 のアテンション実測で独自カーネルの速度比は中央値 1.83 倍。H200 1 基での 11 回の実測値、7 カットの編集位置、設定データを公開します。',
  },
  en: {
    title: 'Night Signal · Making of — Phasyn Studio',
    description:
      'See the 1.83× median H3 attention speedup on RTX 5080, inspect 11 runs on one H200, and download the settings and measurements behind the seven-shot edit.',
  },
};
