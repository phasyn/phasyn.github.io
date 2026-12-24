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
      title: '花火之前',
      lead: '河岸的金魚風鈴響了。藍髮女僕回過頭，太鼓聲從燈籠下傳來。白龍掠過夜空，煙火在河面上綻開。',
      pending: '第一批作品還在渲染，渲染完、檢查過就會放上來。',
      jump: '看七個鏡頭',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: '煙火升空前的七個身影',
      lead: '選一個鏡頭單獨播放。看看黑狐狸剛睡醒的表情，再跟著鼓聲欣賞一段夏祭舞。',
      filterLabel: '依類型篩選',
      all: '全部',
      landscape: '橫式',
      portrait: '直式',
      empty: '目前沒有這個類型的作品。',
    },
    notes: {
      title: '《花火之前》怎麼做',
      items: [
        '以七位角色的參考圖為基礎，用 OpenAI ImageGen 畫出夏祭原畫，用 LTX-Video 0.9.8 13B 讓角色動起來。鼓槌落下與河岸煙火另用程式繪製。',
        '配樂與音效由 Sound 生成。混音時，再把風鈴、太鼓和煙火聲對準畫面。',
        '把動畫與配好的聲軌匯入 Phasyn Studio v1.2.0，在多軌時間軸剪成 24 秒的短片。',
        '首頁的完整版以河畔煙火收尾。繁中、日文和英文三版都以 1080p、每秒 24 格匯出。',
      ],
    },
    closing: {
      title: '下一步，走進剪輯室。',
      lead: '在操作導覽裡，看看怎麼調整太鼓出場的時間、選用回眸的鏡頭，再讓她轉身時從黑白變回彩色。',
      tour: '看操作導覽',
    },
  },
  ja: {
    hero: {
      eyebrow: 'SHOWCASE',
      title: '花火の前に',
      lead: '川辺で金魚の風鈴が鳴る。青い髪のメイドが振り返ると、提灯の下から太鼓の音。白い竜が夜空を駆け、川の上に花火が開く。',
      pending: '最初の作品はまだレンダリング中です。レンダリングとチェックが終わったら公開します。',
      jump: '七つのカットを見る',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: '花火を待つ七人',
      lead: '気になるカットを選んで再生できます。太鼓の音に目を覚ます黒狐や、踊りに合わせてひるがえる袖に注目してみてください。',
      filterLabel: 'ジャンルで絞り込む',
      all: 'すべて',
      landscape: '横長',
      portrait: '縦型',
      empty: 'このジャンルの作品はまだありません。',
    },
    notes: {
      title: '『花火の前に』の制作工程',
      items: [
        '七人それぞれのキャラクター画像を参考に、OpenAI ImageGen で夏祭りの原画を描き、LTX-Video 0.9.8 13B で動きをつけました。太鼓をたたくバチと川辺の花火はプログラムで描きました。',
        '音楽と効果音は Sound で生成し、風鈴、太鼓、花火の音を映像のリズムに合わせてミックスしました。',
        '映像とミックス済みの音を Phasyn Studio v1.2.0 に取り込み、マルチトラックタイムラインで 24 秒の短編に仕上げました。',
        'トップページで見られる本編は、川辺の花火で幕を閉じます。繁体字中国語・日本語・英語の各版を 1080p、24 fps で書き出しました。',
      ],
    },
    closing: {
      title: '編集画面をのぞいてみませんか？',
      lead: '操作ガイドでは、太鼓の出番を早め、振り返るカットのテイクを選び、その映像を白黒からカラーに切り替えます。',
      tour: '操作ガイドを見る',
    },
  },
  en: {
    hero: {
      eyebrow: 'SHOWCASE',
      title: 'Before the Fireworks',
      lead: 'A glass wind chime rings by the river. A blue-haired maid looks back. A drum sounds under the lanterns. A white dragon crosses the sky. Fireworks bloom above the water.',
      pending: 'The first works are still rendering. They go up here once they finish and pass review.',
      jump: 'Explore all seven shots',
    },
    gallery: {
      eyebrow: 'WORKS',
      title: 'Seven Faces at the Festival',
      lead: 'Play each shot on its own. Watch the black fox wake to the sound of the drum, then follow the sweep of the dancer’s sleeves.',
      filterLabel: 'Filter by genre',
      all: 'All',
      landscape: 'Landscape',
      portrait: 'Vertical',
      empty: 'No scenes in this genre yet.',
    },
    notes: {
      title: 'Making Before the Fireworks',
      items: [
        'I used reference images of the seven characters to create festival scenes with OpenAI ImageGen, then animated the characters with LTX-Video 0.9.8 13B. I used code for the drum strikes and the fireworks over the river.',
        'I generated the score and effects with Sound, then timed the wind chime, drum and fireworks to the action.',
        'I imported the animation and sound mix into Phasyn Studio v1.2.0 and cut a 24-second film on the multitrack timeline.',
        'The full film on the home page ends with a view of fireworks over the river. I exported the Traditional Chinese, Japanese and English editions at 1080p, 24 fps.',
      ],
    },
    closing: {
      title: 'Step Into the Edit',
      lead: 'See how to bring the drum in earlier, choose a take of the maid turning and cut from monochrome to color in the same shot.',
      tour: 'Take the Tour',
    },
  },
};
