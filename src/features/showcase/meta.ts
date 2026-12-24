import type { Copy } from '../../i18n/locale.tsx';

export const SHOWCASE_META: Copy<{ title: string; description: string }> = {
  'zh-hant': {
    title: '雪夜信號 · 製作解析 — Phasyn Studio',
    description:
      '從架構圖看 MiniMax H3 和 PAI 八步 LoRA 如何生成畫面與聲音。查看單張 H200 的 11 次實測、七個鏡頭的剪輯位置，下載參數與數據。',
  },
  ja: {
    title: '雪夜のシグナル · 制作の裏側 — Phasyn Studio',
    description:
      'MiniMax H3 と PAI 8 ステップ LoRA による映像と音声の生成工程を図解。H200 1 基での 11 回の実測値、7 カットの編集位置、設定データを公開します。',
  },
  en: {
    title: 'Night Signal · Making of — Phasyn Studio',
    description:
      'Explore the MiniMax H3 pipeline and PAI eight-step LoRA, inspect 11 runs on one H200, and download the settings and measurements behind the seven-shot edit.',
  },
};
