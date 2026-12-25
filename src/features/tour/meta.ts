import type { Copy } from '../../i18n/locale.tsx';

export const TOUR_META: Copy<{ title: string; description: string }> = {
  'zh-hant': {
    title: '分鏡、試拍與剪輯 · 操作導覽 — Phasyn Studio 1.2',
    description:
      '想讓角色晚兩格落地？用原畫軌調整時間，保留機位和走位。跟著 Phasyn Studio 1.2 的操作導覽試拍有聲短鏡，逐格對照分鏡，檢查渲染耗時再剪輯匯出。',
  },
  ja: {
    title: '絵コンテ、試し撮り、編集 · 操作ガイド — Phasyn Studio 1.2',
    description:
      'カメラの動きはそのままに、着地の原画を 2 コマ後ろへ。Phasyn Studio 1.2 で音声付きの試し撮りを絵コンテと見比べ、生成時間を確認して編集と書き出しに進みます。',
  },
  en: {
    title: 'Storyboards, Trials and Editing · Tour — Phasyn Studio 1.2',
    description:
      'Move a landing two frames later and keep the camera move. Try a shot with sound, compare it with the storyboard, check render times and edit the cut in Phasyn Studio 1.2.',
  },
};
