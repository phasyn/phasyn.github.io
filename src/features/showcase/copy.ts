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
      title: '傳星',
      lead: '清晨，港口的浪尖捲起一顆金星。它穿過藏書殿，掠過夜車的窗，最後落向星庭裡一隻攤開的手。',
      pending: '第一批作品還在渲染，渲染完、檢查過就會放上來。',
      jump: '看七個鏡頭',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: '星光經過的七個地方',
      lead: '依序從晨港、日晷藏書殿、水鏡、夜車、冰川、月蝕走到星庭。點選一幕，聽聽這裡的聲音。',
      filterLabel: '依類型篩選',
      all: '全部',
      landscape: '橫式',
      portrait: '直式',
      empty: '目前沒有這個類型的作品。',
    },
    notes: {
      title: '《傳星》怎麼做',
      items: [
        '七位角色各有一張參考圖。先用 OpenAI Image 畫出每一幕的原畫，再用 LTX-Video 0.9.8 13B 製作動畫。',
        '月蝕裡的星光軌跡是後製特效。配樂與音效由 Sound 生成，再依剪點混音。',
        '把這些外部素材匯入 Phasyn Studio 1.2.0，在多軌時間軸上剪成首頁的短片並匯出。',
        '單鏡影片以每秒 24 格播放，依螢幕與連線狀況選用 1280×736 網頁版或 2560×1472 升頻版。',
      ],
    },
    closing: {
      title: '下一步，走進剪輯室。',
      lead: '操作導覽以實際介面和示範專案，帶你看 Phasyn Studio 怎麼挑選鏡頭、剪輯和匯出。',
      tour: '看操作導覽',
    },
  },
  ja: {
    hero: {
      eyebrow: 'SHOWCASE',
      title: '星のリレー',
      lead: '夜明けの港で、波頭から金色の星がひとつ舞い上がる。書庫を抜け、夜行列車の窓をかすめ、星の庭で待つ手のひらへ。',
      pending: '最初の作品はまだレンダリング中です。レンダリングとチェックが終わったら公開します。',
      jump: '七つのカットを見る',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: '星が巡る七つの場所',
      lead: '夜明けの港、日時計の書庫、水鏡、夜行列車、氷河、月食、そして星の庭。気になる場面を選んで、その場所の音に耳を澄ませてみてください。',
      filterLabel: 'ジャンルで絞り込む',
      all: 'すべて',
      landscape: '横長',
      portrait: '縦型',
      empty: 'このジャンルの作品はまだありません。',
    },
    notes: {
      title: '『星のリレー』の制作工程',
      items: [
        '七人それぞれのキャラクター画像を参照し、OpenAI Image で各場面の原画を制作しました。原画に動きをつけたのは LTX-Video 0.9.8 13B です。',
        '月食の場面の光跡は後から合成しました。音楽と効果音は Sound で生成し、映像に合わせてミックスしました。',
        '外部で制作した素材を Phasyn Studio 1.2.0 に取り込み、マルチトラックタイムラインで編集してトップページの短編を書き出しました。',
        '各カットは 24 fps です。画面と通信状況に合わせて、1280×736 の Web 版か 2560×1472 のアップスケール版を再生します。',
      ],
    },
    closing: {
      title: '編集画面をのぞいてみませんか？',
      lead: '操作ガイドでは、デモプロジェクトを使ってテイクの選択から編集、書き出しまでを Phasyn Studio の実際の画面で紹介します。',
      tour: '操作ガイドを見る',
    },
  },
  en: {
    hero: {
      eyebrow: 'SHOWCASE',
      title: 'Star Relay',
      lead: 'At dawn, a golden star lifts off the crest of a wave. It slips through a library, streaks past a night train and drifts toward an open palm in a garden of stars.',
      pending: 'The first works are still rendering. They go up here once they finish and pass review.',
      jump: 'Explore all seven shots',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: 'Seven Stops Along the Way',
      lead: 'Follow the star from the harbor to the sundial library, across still water, past a night train, a glacier and an eclipse, and into the garden. Pick a scene to hear it.',
      filterLabel: 'Filter by genre',
      all: 'All',
      landscape: 'Landscape',
      portrait: 'Vertical',
      empty: 'No scenes in this genre yet.',
    },
    notes: {
      title: 'Making Star Relay',
      items: [
        'Each of the seven characters had a reference image. I created the key art with OpenAI Image and animated it with LTX-Video 0.9.8 13B.',
        'I composited the starlight trail in Eclipse Blade, then mixed music and effects generated with Sound to match the cuts.',
        'I imported those assets into Phasyn Studio 1.2.0, cut the short film on its multitrack timeline and exported it for the home page.',
        'The shots play at 24 fps. Screen size and connection determine whether you see the 1280×736 web version or the 2560×1472 upscale.',
      ],
    },
    closing: {
      title: 'Step Into the Edit',
      lead: 'See how to pick a take, cut a sequence and export it in Phasyn Studio. The tour uses the real interface and a demo project.',
      tour: 'Take the Tour',
    },
  },
};
