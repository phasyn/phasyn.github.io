import type { Copy } from '../../i18n/locale.tsx';

export const HOME_META: Copy<{ title: string; description: string }> = {
  'zh-hant': {
    title: 'Phasyn Studio 1.2｜自研 CUDA 加速，逐格安排有聲動畫',
    description:
      '用走位圖排反打機位，先做有聲試拍，再把關鍵姿勢排到指定格。RTX 5080 實測 41 組 H3 注意力運算，自研核心中位加速 1.83 倍。原始碼和實測資料已公開。',
  },
  ja: {
    title: 'Phasyn Studio 1.2｜独自の CUDA カーネルとコマ単位の演出',
    description:
      '立ち位置とカメラを決めて、音声付きでテスト撮影。ポーズのタイミングをコマ単位で指定できます。RTX 5080 で H3 アテンション 41 組を計測し、独自カーネルの速度比中央値は 1.83 倍でした。',
  },
  en: {
    title: 'Phasyn Studio 1.2 · A native CUDA kernel and frame-level control',
    description:
      'Block a scene, try it with sound and pin a pose to a frame. Our CUDA kernel delivered a 1.83× median speedup across 41 paired H3 attention tests on an RTX 5080. Explore the data and source.',
  },
};
