import type { Copy } from '../../i18n/locale.tsx';

export interface ShowcaseCopy {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    /** Under the stage while no work is published yet. */
    pending: string;
    jump: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    lead: string;
    filterLabel: string;
    all: string;
    landscape: string;
    portrait: string;
    empty: string;
  };
  notes: { title: string; items: readonly string[] };
  closing: { title: string; lead: string; tour: string };
}

export const SHOWCASE: Copy<ShowcaseCopy> = {
  'zh-hant': {
    hero: {
      eyebrow: 'SHOWCASE',
      title: '雪夜信號',
      lead: '山間小站的鐘響了，車燈照亮金髮少女的臉。月台上，藍髮少女迎來一列紅色夜車。群山那頭，極光正亮起。',
      pending: '第一批作品還在渲染，渲染完、檢查過就會放上來。',
      jump: '看七個鏡頭',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: '從站鐘到極光',
      lead: '車廂裡，黑髮少女剛睡醒，橘髮少女望向窗外。雪中的舞者緩緩放下雙臂。白髮龍女掠過山巔，貓耳少女抬頭望著極光。',
      filterLabel: '依類型篩選',
      all: '全部',
      landscape: '橫式',
      portrait: '直式',
      empty: '目前沒有這個類型的作品。',
    },
    notes: {
      title: '《雪夜信號》怎麼做',
      items: [
        '七個鏡頭各用一張原始角色設定圖，搭配文字描述角色的動作與場景。',
        '在 Phasyn Studio v1.2.0 中選用 MiniMax H3 的 Ref2VA 模式，採用 FP8 精度與 PAI 8 步設定。',
        '每個鏡頭都以 1344×768、每秒 24 格生成，畫面和環境聲來自同一次生成。',
        '七個鏡頭剪成 23 秒的短片。這次在 CPU 上匯出用時 4.5 秒，含準備與驗證共 7.6 秒，另計鏡頭生成時間。',
        '全片沒有另加配樂。在這裡可以單獨聽每個鏡頭的聲音，也可以回首頁看完整短片。',
      ],
    },
    closing: {
      title: '下一步，走進剪輯室。',
      lead: '從實際操作畫面看分鏡、挑選鏡頭版本、剪輯與匯出設定。',
      tour: '看操作導覽',
    },
  },
  ja: {
    hero: {
      eyebrow: 'SHOWCASE',
      title: '雪夜のシグナル',
      lead: '山あいの駅で鐘が鳴り、列車のライトが金髪の少女の顔を照らす。ホームでは青い髪の少女が赤い列車を出迎える。山の向こうにオーロラが浮かび始める。',
      pending: '最初の作品はまだレンダリング中です。レンダリングとチェックが終わったら公開します。',
      jump: '七つのカットを見る',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: '駅の鐘からオーロラまで',
      lead: '車内でひとりが目を覚まし、もうひとりは窓の外を眺めている。雪の中、踊り子が両腕を下ろす。白髪の竜の少女が峰を越え、猫耳の少女がオーロラを見上げる。',
      filterLabel: 'ジャンルで絞り込む',
      all: 'すべて',
      landscape: '横長',
      portrait: '縦型',
      empty: 'このジャンルの作品はまだありません。',
    },
    notes: {
      title: '『雪夜のシグナル』の制作工程',
      items: [
        '七つのカットにそれぞれ元のキャラクター設定画を 1 枚ずつ使い、動きや場面を文章で指定しました。',
        'Phasyn Studio v1.2.0 で MiniMax H3 の Ref2VA を選び、FP8 精度、PAI 8 ステップに設定しました。',
        '各カットの解像度は 1344×768、フレームレートは 24 fps です。映像と環境音を同時に生成しました。',
        '7 カットをつないだ 23 秒の短編です。今回の CPU での書き出しは 4.5 秒、準備と検証を含めて 7.6 秒でした。各カットの生成時間は別です。',
        '音楽は加えていません。ここではカットごとの音を、トップページでは短編全体をお楽しみください。',
      ],
    },
    closing: {
      title: '編集画面をのぞいてみませんか？',
      lead: '絵コンテの確認、テイクの選択、編集、書き出しの設定まで、実際の画面で紹介します。',
      tour: '操作ガイドを見る',
    },
  },
  en: {
    hero: {
      eyebrow: 'SHOWCASE',
      title: 'Night Signal',
      lead: 'A bell rings at a mountain station. A headlight catches a blonde girl’s face. On the platform, a blue-haired girl greets a red train. Beyond the peaks, the northern lights begin to glow.',
      pending: 'The first works are still rendering. They go up here once they finish and pass review.',
      jump: 'Explore all seven shots',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: 'From the Station Bell to the Aurora',
      lead: 'One passenger wakes as another gazes out the window. A dancer lowers her arms in the snow. A white-haired dragon girl sweeps over the peaks, and a girl with cat ears looks up at the aurora.',
      filterLabel: 'Filter by genre',
      all: 'All',
      landscape: 'Landscape',
      portrait: 'Vertical',
      empty: 'No scenes in this genre yet.',
    },
    notes: {
      title: 'Making Night Signal',
      items: [
        'For each of the seven shots, I paired one original character design with a description of the action and setting.',
        'In Phasyn Studio v1.2.0, I chose MiniMax H3 in Ref2VA mode with FP8 precision and 8 PAI steps.',
        'H3 generated the animation and ambient sound together for each shot at 1344×768 and 24 fps.',
        'I cut the seven shots into a 23-second film. The CPU export took 4.5 seconds, or 7.6 seconds including setup and verification. These times exclude shot generation.',
        'I kept the ambient sound without adding a score. Listen to each shot here or watch the full film on the home page.',
      ],
    },
    closing: {
      title: 'Step Into the Edit',
      lead: 'Explore the Studio screens for storyboards, take selection, editing and export.',
      tour: 'Take the Tour',
    },
  },
};
