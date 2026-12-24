import type { Copy } from '../../i18n/locale.tsx';

/*
 * About page copy. Source language is zh-hant: the author's own statement
 * (docs/about-statement.zh-hant.md), condensed but kept in his voice — first
 * person, blunt about paid credit-based generators and about local tools.
 * ja uses です・ます; en is US English with Apple HIG title case on headings.
 * Model, product and component names are never translated. U+00A0 keeps
 * names and number + unit pairs (RTX 5080, 1 分鐘) on one line. In zh-hant
 * display text (titles, leads, statements, short card texts) lines break
 * only at punctuation, spaces and U+200B marks (word-break: keep-all);
 * U+2060 forbids a break that punctuation would otherwise allow.
 */

export const SECTION_IDS = ['why', 'built', 'today', 'scale', 'editing', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/** Decorative wide-tracked Latin labels above each section title (brand EN_LABEL style, `aria-hidden`); same in every locale. */
export const SECTION_TAGS: Record<SectionId, string> = {
  why: 'Why',
  built: 'Built',
  today: 'Today',
  scale: 'Scale out',
  editing: 'Prompts',
  contact: 'Contact',
};

export const CAPABILITY_IDS = ['images', 'references', 'reverse', 'swap'] as const;
export type CapabilityId = (typeof CAPABILITY_IDS)[number];

/** The author's numbering (1–6) from the statement. */
export const ROADMAP_IDS = ['tts', 'upscale', 'interpolate', 'multipass', 'sliders', 'models', 'optimize'] as const;
export type RoadmapId = (typeof ROADMAP_IDS)[number];

export const SETUP_IDS = ['rtx5080', 'rtx3060', 'gb10'] as const;
export type SetupId = (typeof SETUP_IDS)[number];

/** Current hardware (BRIEF §2–§3): GPU memory in GB, or the chip name. Names and units are not translated. */
export const SETUP_MACHINES: Record<SetupId, { name: string; memoryGb?: number; chip?: string }> = {
  rtx5080: { name: 'RTX 5080', memoryGb: 16 },
  rtx3060: { name: 'RTX 3060', memoryGb: 12 },
  gb10: { name: 'DGX Spark', chip: 'GB10' },
};

interface TitledText {
  title: string;
  text: string;
}

interface RenderPass extends TitledText {
  label: string;
}

export interface AboutCopy {
  hero: {
    eyebrow: string;
    /** Display lines of the page title (h1); read as one string. */
    title: readonly string[];
    /** One entry per sentence; each starts on its own line so a line never breaks inside a phrase. */
    standfirst: readonly string[];
    /** Screen-reader prefix for the byline. */
    bylineLabel: string;
    startReading: string;
  };
  index: { heading: string };
  /** Status labels this page needs beyond COMMON.planned / COMMON.inDevelopment. */
  status: { testing: string; designGoal: string; coming: string; done: string };
  titles: Record<SectionId, string>;
  why: { lead: string; body: readonly string[]; statement: string; after: readonly string[] };
  built: {
    lead: string;
    body: readonly string[];
    setup: { caption: string; roles: Record<SetupId, string>; note: string };
    after: readonly string[];
  };
  today: {
    intro: string;
    pipelineLabel: string;
    pipeline: readonly [string, string, string];
    /** `images.coming`: the author's 去背 (background removal), not in the product yet; shown with a "coming" chip. */
    capabilities: Record<Exclude<CapabilityId, 'images'>, TitledText> & { images: TitledText & { coming: string } };
    extraIntro: string;
  };
  scale: {
    /** Coordinating machines; finely split components. */
    body: readonly string[];
    /** The author's rent-a-machine idea, then the plain status clause (design goal, not packaged yet). */
    rentalText: readonly string[];
    rental: { caption: string; steps: readonly [string, string, string, string, string] };
    diagnostics: string;
    statement: string;
  };
  editing: { body: readonly string[]; artcraft: string };
  roadmap: {
    intro: string;
    items: Record<RoadmapId, TitledText>;
    passes: readonly [RenderPass, RenderPass, RenderPass];
    outro: string;
  };
  contact: { lead: string };
}

export const ABOUT: Copy<AboutCopy> = {
  'zh-hant': {
    hero: {
      eyebrow: 'About · Phasyn Studio',
      title: ['為什麼要自己做？'],
      standfirst: ['受夠了又爛又貴的影片生成服務，我乾脆自己做了一套。', '這篇寫它為什麼存在，以及現在能做什麼。'],
      bylineLabel: '作者',
      startReading: '開始閱讀',
    },
    index: { heading: '目錄' },
    status: { testing: '測試中', designGoal: '設計目標', coming: '即將加入', done: '已完成' },
    titles: {
      why: '又爛又貴',
      built: '所以，我自己做',
      today: '現在能做什麼',
      scale: '為擴充而設計',
      editing: '編輯與 Prompt',
      contact: '原始碼與聯絡',
    },
    why: {
      lead: '我真的覺得，市面上生成影片的方案又爛又貴，真是令我厭惡啊。',
      body: [
        '那些生成點數什麼的，根本就是吸人骨髓：每一次都要花很多時間重複生成，出片的速度也沒比較快。',
        '如果想把影片做得好一點，基本上困難重重，完全不符合真正進入創作階段的需求。',
      ],
      // U+2060 (word joiner) keeps 「粗製濫造」 and 的 together, so the quote sets as three phrases.
      statement: '我最討厭的，就是這些​「粗製濫造」⁠的商業產品，還必須花錢。',
      after: ['而在本機執行的工具，基本上完全不考慮真正的操作需求跟加速需求，例如 ComfyUI。'],
    },
    built: {
      lead: '因此，我就決定自己開發。',
      body: [
        '說到技術，更多是在做工程優化。',
        '模型的技術方面，我的算力其實不多：一張 RTX 5080，加一張 RTX 3060。現在的配置裡，文字編碼另外放在一台 DGX Spark（GB10）上跑。',
      ],
      setup: {
        caption: '目前的分工',
        roles: { rtx5080: 'DiT、影片 VAE', rtx3060: '音訊 VAE', gb10: '文字編碼、反推' },
        note: '只要那台機器有對應的執行環境與模型檔，元件就能在已加入的機器之間重新分配；這只是我現在的擺法。',
      },
      after: ['我把 Phasyn Studio v1.2.0 的原始碼公開在 GitHub。'],
    },
    today: {
      intro: '專案整合了「文字 → 圖片 → 影片」的整套流程。',
      pipelineLabel: '從文字到圖片，再到影片',
      pipeline: ['文字', '圖片', '影片'],
      capabilities: {
        images: { title: '圖片', text: '生成、轉換、編輯圖片。', coming: '去背' },
        references: { title: '參考轉影片', text: '用文字、圖片、影片、聲音當參考，轉成影片。' },
        reverse: { title: '反推', text: '把一張圖片轉換回 Prompt；影片反推已實作，尚未驗證。' },
        swap: { title: '一鍵替換', text: '整支影片自動切段、分批渲染，替換裡面的人物。' },
      },
      extraIntro: '同時，我也把反推，跟一鍵替換整支影片的功能加了進來。',
    },
    scale: {
      body: [
        '它同時有很好的擴充性與可用性：如果你有多台電腦可以用，這個專案能設定讓它們協調。',
        '我把元件拆分得很細，每個都能放在適合它的機器上執行。',
      ],
      rentalText: [
        '製作《雪夜信號》時，我租了一張 H200，連續跑了 6 個各 107 格的版本來量去噪時間。成片剪進了 7 個鏡頭。',
        '這次是我自己部署和管理機器。我希望未來從租用到關機，都能在同一套流程裡完成。',
      ],
      rental: { caption: '按需租用，用完就關', steps: ['部署', '啟動', '處理', '匯出', '關閉'] },
      diagnostics: '比較專業的人，也能從數據分析出是哪個步驟很慢、是不是資料頻繁搬運等等。',
      statement: '太專業？看不懂？沒關係，專案附了 Claude Code plugin，直接接入 Agent，讓它幫你優化。',
    },
    editing: {
      body: [
        '再來是編輯的部分。開發的時候，我對 Prompt 推薦做了調整，能夠很好地導入 Prompt 需求。',
        '剪輯也做了，基本上照 Premiere 的習慣：J/K/L、波紋剪輯、調整圖層、字幕都有，還有為動畫做的頓格、一拍二跟衝擊格，剪完直接匯出 MP4。',
      ],
      artcraft: '其實我參考了 ArtCraft 的相關功能，但目前還沒整合進去。',
    },
    roadmap: {
      intro: '目前能做的事與接下來的方向',
      items: {
        tts: {
          title: '對白轉錄與配音',
          text: '有對應的語音模型時，可以轉錄對白，也能為單句配音。',
        },
        upscale: {
          title: '超解析度',
          text: 'Anime4K 可以把畫面放大兩倍。《雪夜信號》保留 1344×768 的原始尺寸。',
        },
        interpolate: {
          title: '補幀',
          text: '可選用 RIFE 補幀。《雪夜信號》保留原本每秒 24 格的節奏。',
        },
        multipass: {
          title: '多層級渲染',
          text: '搭配相容的 H3 流程，可以從彩色分鏡選取 22、39 或 56 格有聲試拍，先確認動作與節奏，再渲染完整鏡頭。',
        },
        sliders: {
          title: '生成插件與 LoRA',
          text: '每個影片模型最多能疊加四個 LoRA，其中至多一個加速 LoRA。《雪夜信號》採用 PAI 8 步加速 LoRA。',
        },
        models: { title: '擴充模型支援', text: '未來能自己接入第三方的模組與模型，例如整合 Suno 的音樂。' },
        optimize: {
          title: 'VAE 與 DiT 優化',
          text: '讓最吃資源的步驟更快。這部分已經做了不少，像影片 VAE 的編碼跟解碼，現在可以串流，12 GB 的顯卡也跑得動；還有幾個實驗在做。',
        },
      },
      passes: [
        {
          label: '第一層',
          title: '骨架與分鏡',
          text: '只有骨架跟大致分鏡，連背景都是線條就好。速度很快，先把鏡頭跟分鏡做好。',
        },
        { label: '第二層', title: '套入人物', text: '開始把人物等等套進去。' },
        { label: '最後', title: '出片', text: '渲染壓力大，但基本上都固定了，就花時間出片。' },
      ],
      outro: '諸如此類。開發進度，應該會以我的需求為主。',
    },
    contact: { lead: '有任何想法或問題，歡迎寫信給我。' },
  },

  ja: {
    hero: {
      eyebrow: 'About · Phasyn Studio',
      title: ['なぜ、', '自分で作るのか。'],
      standfirst: [
        '質が悪くて高い動画生成サービスにうんざりして、自分で作ることにしました。',
        'なぜ作ったのか、そして今なにができるのかを書きます。',
      ],
      bylineLabel: '筆者',
      startReading: '読みはじめる',
    },
    index: { heading: '目次' },
    status: { testing: 'テスト中', designGoal: '設計目標', coming: '近日追加予定', done: '完成' },
    titles: {
      why: 'ひどくて、高い',
      built: 'だから、自分で作る',
      today: '今できること',
      scale: '拡張を前提にした設計',
      editing: '編集とプロンプト',
      contact: 'ソースコードと連絡先',
    },
    why: {
      lead: '正直なところ、市販の動画生成サービスはひどいうえに高くて、本当にうんざりしています。',
      body: [
        '生成クレジットなんて、骨の髄までしゃぶり尽くす仕組みです。何度も生成し直すたびに時間がかかるのに、仕上がりが速くなるわけでもありません。',
        '少しでも良い映像を作ろうとすると困難だらけで、本当の意味で創作に入れる状態にはまったくなっていません。',
      ],
      statement: 'いちばん嫌いなのは、こうした「粗製乱造」の商用サービスに、お金まで払わされることです。',
      after: [
        'ローカルで動くツールは、実際の操作や高速化のニーズを、まったくと言っていいほど考えていません。ComfyUI がその一例です。',
      ],
    },
    built: {
      lead: 'だから、自分で開発することにしました。',
      body: [
        '技術的に言えば、その多くはエンジニアリングの最適化です。',
        'モデルの面では、手元の計算資源は実はそれほど多くありません。RTX 5080 と RTX 3060 が 1 枚ずつです。今の構成では、テキストエンコードを別の DGX Spark（GB10）で動かしています。',
      ],
      setup: {
        caption: '現在の役割分担',
        roles: { rtx5080: 'DiT、映像 VAE', rtx3060: '音声 VAE', gb10: 'テキストエンコード、逆引き' },
        note: '対応する実行環境とモデルファイルがあれば、コンポーネントは参加しているマシンの間で配置を変えられます。これはあくまで今の私の配置です。',
      },
      after: ['Phasyn Studio v1.2.0 のソースコードを GitHub で公開しました。'],
    },
    today: {
      intro: 'テキスト → 画像 → 動画の流れ全体を、ひとつにまとめています。',
      pipelineLabel: 'テキストから画像、そして動画へ',
      pipeline: ['テキスト', '画像', '動画'],
      capabilities: {
        images: { title: '画像', text: '画像の生成、変換、編集。', coming: '背景除去' },
        references: { title: '参照から動画', text: 'テキスト、画像、動画、音声を参照にして、動画を作ります。' },
        reverse: {
          title: '逆引き',
          text: '1 枚の画像からプロンプトを書き起こします。動画の逆引きは実装済みで、検証はまだです。',
        },
        swap: {
          title: 'ワンクリック差し替え',
          text: '動画まるごとを自動で区切って順にレンダリングし、人物を差し替えます。',
        },
      },
      extraIntro: 'さらに、逆引きと、動画まるごとのワンクリック差し替えも加えました。',
    },
    scale: {
      body: [
        '拡張性と使いやすさも重視しています。複数のコンピューターがあれば、このプロジェクトで連携させられます。',
        'コンポーネントはとても細かく分けてあり、それぞれに合ったマシンで動かせます。',
      ],
      rentalText: [
        '『雪夜のシグナル』の制作では H200 を 1 枚借り、107 フレームのテイクを 6 本連続で処理してノイズ除去にかかる時間を測りました。完成版は 7 カットです。',
        '今回は私がマシンの準備と管理をしました。いずれはレンタルから停止までを一つの流れで済ませたいと思っています。',
      ],
      rental: { caption: '必要なときだけ借りる', steps: ['デプロイ', '起動', '処理', '書き出し', '終了'] },
      diagnostics:
        '詳しい人なら、どのステップが遅いのか、データを頻繁に移動していないかといったことまで、計測値から分析できます。',
      statement:
        '専門的すぎてわからない？ 大丈夫です。付属の Claude Code plugin をエージェントにつなげば、最適化を任せられます。',
    },
    editing: {
      body: [
        '次に編集です。開発の過程でプロンプトの提案機能を調整し、必要な要素をうまく取り込めるようにしました。',
        '動画の編集も作りました。基本は Premiere と同じ感覚で、J/K/L、リップル編集、調整レイヤー、字幕があり、アニメのためのヒットストップ、2 コマ打ち、インパクトフレームもあります。編集したらそのまま MP4 に書き出せます。',
      ],
      artcraft: '実は ArtCraft の機能も参考にしていますが、まだ統合していません。',
    },
    roadmap: {
      intro: '今できることと、これからの方向性',
      items: {
        tts: {
          title: 'セリフの文字起こしと吹き替え',
          text: '対応する音声モデルがあれば、セリフの文字起こしや 1 行ごとの吹き替えができます。',
        },
        upscale: {
          title: '超解像',
          text: 'Anime4K で映像を 2 倍に拡大できます。『雪夜のシグナル』では生成時の 1344×768 を維持しました。',
        },
        interpolate: {
          title: 'フレーム補間',
          text: '必要に応じて RIFE でフレームを補間できます。『雪夜のシグナル』は元の 24 fps のままです。',
        },
        multipass: {
          title: '多段階レンダリング',
          text: '対応する H3 の処理環境があれば、カラー絵コンテから 22、39、56 フレームのいずれかを選び、音声付きで試し撮りできます。本番前に動きとテンポを確かめられます。',
        },
        sliders: {
          title: '生成プラグインと LoRA',
          text: '動画モデルごとに最大 4 個の LoRA を重ねられます。そのうち高速化用は 1 個までです。『雪夜のシグナル』では PAI 8 ステップ高速化 LoRA を使いました。',
        },
        models: {
          title: '対応モデルの拡充',
          text: 'サードパーティのモジュールやモデルを、自分でつなげられるようにします。たとえば Suno の音楽との統合です。',
        },
        optimize: {
          title: 'VAE と DiT の最適化',
          text: 'いちばん重い処理を速くします。ここはかなり進みました。たとえば動画 VAE のエンコードとデコードはストリーミングでき、12 GB の GPU でも動きます。続けている実験もまだあります。',
        },
      },
      passes: [
        {
          label: '第 1 段階',
          title: '骨格と絵コンテ',
          text: '骨格と大まかな絵コンテだけ。背景も線画で十分です。速いので、先にカメラとカット割りを決めます。',
        },
        { label: '第 2 段階', title: '人物を入れる', text: '人物などを当てはめていきます。' },
        {
          label: '最終段階',
          title: '書き出し',
          text: '負荷は大きいものの、内容はほぼ固まっているので、あとは時間をかけて書き出すだけです。',
        },
      ],
      outro: 'ほかにもありますが、開発の優先順位は基本的に自分の必要に合わせて決めます。',
    },
    contact: { lead: 'ご意見やご質問があれば、気軽にメールをください。' },
  },

  en: {
    hero: {
      eyebrow: 'About · Phasyn Studio',
      title: ['Why Build It Myself?'],
      standfirst: [
        'I got fed up with bad, overpriced video generators, so I built my own.',
        'Here’s why it exists and what it does today.',
      ],
      bylineLabel: 'Written by',
      startReading: 'Start Reading',
    },
    index: { heading: 'Contents' },
    status: { testing: 'In testing', designGoal: 'Design goal', coming: 'Coming', done: 'Done' },
    titles: {
      why: 'Bad and Overpriced',
      built: 'So I Built It',
      today: 'What It Does Today',
      scale: 'Built to Scale Out',
      editing: 'Editing and Prompts',
      contact: 'Source Code and Contact',
    },
    why: {
      lead: 'Honestly, the video generation options out there are bad and overpriced. I can’t stand them.',
      body: [
        'Those generation credits bleed you dry. You burn time regenerating over and over, and finished clips don’t come any faster.',
        'Making a video even a little better is an uphill battle, and none of it fits what real creative work needs.',
      ],
      statement: 'What I hate most are these sloppy commercial products. And you still have to pay for them.',
      after: [
        'And local tools basically ignore how people actually work and how fast things need to run. ComfyUI is one example.',
      ],
    },
    built: {
      lead: 'So I decided to build it myself.',
      body: [
        'Technically speaking, most of it is engineering optimization.',
        'On the model side, my compute is actually modest: one RTX 5080 and one RTX 3060. In the current setup, text encoding runs separately on a DGX Spark (GB10).',
      ],
      setup: {
        caption: 'Who Runs What Today',
        roles: { rtx5080: 'DiT, video VAE', rtx3060: 'Audio VAE', gb10: 'Text encoding, reverse prompting' },
        note: 'A component can move to any machine you’ve added that has its runtime and model files. This is just how I’ve placed mine for now.',
      },
      after: ['I published the source code for Phasyn Studio v1.2.0 on GitHub.'],
    },
    today: {
      intro: 'The project covers the whole text → image → video pipeline.',
      pipelineLabel: 'From text to image to video',
      pipeline: ['Text', 'Image', 'Video'],
      capabilities: {
        images: { title: 'Images', text: 'Generate, restyle, and edit images.', coming: 'Background removal' },
        references: {
          title: 'Video from References',
          text: 'Turn text, image, video, and audio references into video.',
        },
        reverse: {
          title: 'Reverse Prompting',
          text: 'Turn an image back into a prompt. Video reverse prompting is implemented but not yet verified.',
        },
        swap: {
          title: 'One-Click Character Swap',
          text: 'Replace the character in a whole video, cut into segments and rendered in batches automatically.',
        },
      },
      extraIntro: 'I also added reverse prompting and one-click character swaps for whole videos.',
    },
    scale: {
      body: [
        'It also scales well and stays practical: if you have several computers, the project can coordinate them.',
        'I split the components very finely, so each one can run on whichever machine suits it.',
      ],
      rentalText: [
        'While making Night Signal, I rented one H200 and timed denoising across six consecutive 107-frame takes. The finished short has seven shots.',
        'I set up and managed the machine myself. I’d like the studio to handle the whole process from rental to shutdown.',
      ],
      rental: {
        caption: 'Rent a GPU only when needed',
        steps: ['Deploy', 'Start', 'Process', 'Export', 'Shut Down'],
      },
      diagnostics:
        'If you’re more technical, the data shows which step is slow, whether data is being moved around too often, and so on.',
      statement:
        'Too technical? Can’t make sense of it? No problem. The project ships a Claude Code plugin that plugs straight into an agent, so it can optimize things for you.',
    },
    editing: {
      body: [
        'Then there’s editing. During development I tuned the prompt suggestions so they cover what a prompt actually needs.',
        'There’s a real editor now too, built around Premiere habits: J/K/L, ripple edits, adjustment layers and captions, plus hit-stops, animating on twos and impact frames made for animation. You export the MP4 straight from it.',
      ],
      artcraft: 'I’ve also drawn on ArtCraft’s features for ideas, but they aren’t integrated yet.',
    },
    roadmap: {
      intro: 'What works today and where I’m taking it',
      items: {
        tts: {
          title: 'Transcription and Dubbing',
          text: 'With a compatible speech model, you can transcribe dialogue or dub a single line.',
        },
        upscale: {
          title: 'Super-Resolution',
          text: 'Anime4K can double the resolution. I kept Night Signal at its original 1344×768.',
        },
        interpolate: {
          title: 'Frame Interpolation',
          text: 'RIFE can add in-between frames. I kept Night Signal at its original 24 fps.',
        },
        multipass: {
          title: 'Multi-Level Rendering',
          text: 'With a compatible H3 pipeline, select 22, 39 or 56 frames from the color storyboard for a preview with sound. Check the motion and pacing before rendering the full shot.',
        },
        sliders: {
          title: 'Generation Plug-ins and LoRA',
          text: 'Each video model supports up to four LoRAs, including at most one acceleration LoRA. I used the PAI 8-step acceleration LoRA for Night Signal.',
        },
        models: {
          title: 'Broader Model Support',
          text: 'Plug in third-party modules and models yourself, for example Suno for music.',
        },
        optimize: {
          title: 'VAE and DiT Optimization',
          text: 'Make the heaviest steps faster. A lot of this is done: video VAE encoding and decoding can now stream, so they fit on a 12 GB card. A few experiments are still going.',
        },
      },
      passes: [
        {
          label: 'Pass 1',
          title: 'Skeleton and Storyboard',
          text: 'Just skeletons and a rough storyboard; even the background can be line art. Fast, for locking the camera and shots.',
        },
        { label: 'Pass 2', title: 'Characters In', text: 'Characters and the rest go in.' },
        {
          label: 'Final',
          title: 'The Real Render',
          text: 'Heavy to render, but everything is basically locked by now, so all that’s left is render time.',
        },
      ],
      outro: 'And so on. Development priorities will mostly follow my own needs.',
    },
    contact: { lead: 'Questions or ideas? Write to me.' },
  },
};
