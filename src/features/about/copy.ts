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
  built: 'Native CUDA',
  today: 'Today',
  scale: 'Scale out',
  editing: 'Timing',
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
      standfirst: ['我只想讓角色晚兩格落地。', '為什麼連運鏡、表情都得再賭一次？'],
      bylineLabel: '作者',
      startReading: '開始閱讀',
    },
    index: { heading: '目錄' },
    status: { testing: '測試中', designGoal: '設計目標', coming: '即將加入', done: '已完成' },
    titles: {
      why: '只想改兩格',
      built: '自己寫 CUDA 核心',
      today: '從原畫到試拍',
      scale: '算力怎麼分',
      editing: '剪在動作那一格',
      contact: '原始碼與聯絡',
    },
    why: {
      lead: '我受夠了改一次動作，就要再花一次點數的影片生成服務。',
      body: [
        '假設這一鏡的表情很好，運鏡也對了，偏偏腳太早碰到地面。再生一次，腳終於對了，臉跟鏡頭卻一起變了。這很煩啊。',
        '我想先把落地那張原畫往後挪，再看這一小段怎麼動。前一版也得留著，才知道這次到底有沒有比較好。',
      ],
      statement: '哪一格落地，我想自己決定。',
      after: [
        '所以我做了 Phasyn Studio。到了 1.2，我把原畫、走位和有聲試拍接在一起，也動手改了 H3 裡面最常反覆計算的部分。',
      ],
    },
    built: {
      lead: 'H3 每一步去噪都要算注意力。我就從這裡下手。',
      body: [
        '我寫了自己的 CUDA 核心。前兩步和每一步的第 0 層照常完整計算。其餘的影像運算，讓每個注意力頭各自挑出要細算的區塊，其他區塊保留加權摘要。',
        '我從三個案例取出 41 組 H3 注意力輸入，在 RTX 5080 上用相同資料比較。每一組都比密集計算快，逐組加速倍率的中位數是 1.83 倍。這裡只量注意力，整支影片還要算上其他步驟。',
      ],
      setup: {
        caption: '我的本機分工範例',
        roles: { rtx5080: 'DiT、影片 VAE', rtx3060: '音訊 VAE', gb10: '文字編碼、反推' },
        note: '每台機器備好相應的模型和執行環境，就可以重新分配工作。',
      },
      after: [
        '我把這套核心和 Phasyn Studio 1.2 的程式碼一起放上 GitHub。在相容的 FP8、PAI 8 步近似模式下，Studio 預設就會用它。',
      ],
    },
    today: {
      intro:
        '回到剛剛那一跳。我可以先在 Image Studio 畫好起跳、騰空、落地和站穩，再到 Video Studio 排每張原畫要停幾格。改原畫時間時，已經排好的機位和走位會保留。',
      pipelineLabel: '從文字到圖片，再到影片',
      pipeline: ['文字', '圖片', '影片'],
      capabilities: {
        images: { title: '圖片', text: '生成、轉換、編輯圖片。', coming: '去背' },
        references: { title: '參考轉影片', text: '用文字、圖片、影片、聲音當參考，轉成影片。' },
        reverse: { title: '反推', text: '把一張圖片轉換回 Prompt；影片反推已實作，尚未驗證。' },
        swap: { title: '一鍵替換', text: '整支影片自動切段、分批渲染，替換裡面的人物。' },
      },
      extraIntro:
        '有相容的 H3 流程，就能從每秒 24 格的彩色分鏡挑 22、39 或 56 格做有聲試拍。可以只定首尾，也能調整分鏡引導的強度。手上已經有素材的話，還有兩種用法。',
    },
    scale: {
      body: [
        '文字編碼、去噪、解碼，我把它們拆開來跑。這樣手邊的機器可以分工，也看得出來到底是哪一步讓我等那麼久。',
        '只改試拍提示詞，原畫像素和編碼設定都一樣時，還在執行的影像編碼器就有機會直接重用已經算好的分鏡。',
      ],
      rentalText: [
        '做《雪夜信號》時，我租了一張 H200，用 H3 Ref2VA 跑了 11 次，挑出 7 段剪成 23 秒。其中連續 6 次各生成 107 格，去噪時間中位數是 44.17 秒。',
        '這次是我自己部署和管理機器。我希望未來從租用到關機，都能在同一套流程裡完成。',
      ],
      rental: { caption: '按需租用，用完就關', steps: ['部署', '啟動', '處理', '匯出', '關閉'] },
      diagnostics:
        '我把 11 次的各階段耗時都放進製作解析，連最後沒剪進去的 4 次也留著。要估一個鏡頭的成本，這些時間都得算進去。',
      statement: '我連沒用上的鏡頭，也想知道時間花在哪裡。',
    },
    editing: {
      body: [
        '試拍出來，我會把分鏡和結果放在一起，框住腳，看 Studio 估計它在哪一格落地。這是比對畫面相似度，遇到遮擋還是要自己逐格看。',
        '選好版本就能接著剪。腳碰地那一格加個頓格，聽聽落地聲有沒有跟上。只匯出那一小段看一次，確認節奏再輸出整支 MP4。',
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
          title: '減少重複運算',
          text: '試拍只改提示詞時，像素與編碼設定都吻合，就有機會重用分鏡的編碼結果。',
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
      standfirst: ['着地を 2 コマ遅らせたいだけなのに、', 'なぜ表情もカメラの動きも運任せになるんでしょう？'],
      bylineLabel: '筆者',
      startReading: '読みはじめる',
    },
    index: { heading: '目次' },
    status: { testing: 'テスト中', designGoal: '設計目標', coming: '近日追加予定', done: '完成' },
    titles: {
      why: '直したいのは 2 コマ',
      built: '自作の CUDA カーネル',
      today: '原画から試し撮りへ',
      scale: '処理の分担',
      editing: '着地の瞬間を編集',
      contact: 'ソースコードと連絡先',
    },
    why: {
      lead: '動きを少し直すたびにクレジットを消費する動画生成サービスには、もううんざりでした。',
      body: [
        '表情もカメラの動きもいいのに、足が地面に着くのが早すぎる。生成し直すと、今度は着地がうまくいっても顔もカメラも変わってしまう。これが本当に困るんです。',
        '着地の原画を少し後ろにずらして、そこだけ短く試したい。前のテイクも残して、どちらがいいか見比べたい。',
      ],
      statement: '何コマ目に着地するかは、自分で決めたい。',
      after: [
        'それで Phasyn Studio を作りました。1.2 では原画、立ち位置、音声付きの試し撮りをつなぎ、H3 が何度も繰り返す計算にも手を入れました。',
      ],
    },
    built: {
      lead: 'H3 はノイズを除去するたびにアテンションを計算します。まずここから取りかかりました。',
      body: [
        '自分で CUDA カーネルを書きました。最初の 2 ステップと全ステップの第 0 層は従来どおり密に計算します。残りの映像処理では、ヘッドごとに詳しく計算するブロックを選び、ほかのブロックは重み付きで要約します。',
        '3 例から得た 41 組の H3 アテンション入力を使い、RTX 5080 上で同じデータを比較しました。全組で密な計算より速く、各組の高速化倍率の中央値は 1.83 倍でした。ここで測ったのはアテンションだけで、動画全体にはほかの処理時間もかかります。',
      ],
      setup: {
        caption: '手元のマシンでの分担例',
        roles: { rtx5080: 'DiT、映像 VAE', rtx3060: '音声 VAE', gb10: 'テキストエンコード、逆引き' },
        note: '必要な実行環境とモデルを用意すれば、各マシンの担当を変えられます。',
      },
      after: [
        'このカーネルを含む Phasyn Studio 1.2 のソースコードを GitHub で公開しました。対応する FP8 と PAI 8 ステップの構成では、近似モードを選ぶと自動的に有効になります。',
      ],
    },
    today: {
      intro:
        'さっきのジャンプに戻ります。Image Studio で踏み切り、空中、着地、立ち上がりの原画を作り、Video Studio でそれぞれ何コマ見せるか決めます。原画をずらしても、決めたカメラの動きや立ち位置はそのままです。',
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
      extraIntro:
        '対応する H3 の処理環境があれば、24 fps のカラー絵コンテから 22、39、56 フレームのいずれかを選んで、音声付きで試し撮りできます。最初と最後の絵だけを指定することも、絵コンテガイドの強さを変えることもできます。手元に素材があれば、次の 2 通りの使い方もあります。',
    },
    scale: {
      body: [
        'テキストのエンコード、ノイズ除去、デコードを分けました。手元のマシンで分担でき、どの処理で待たされているかもわかります。',
        '試し撮りでプロンプトだけを変更する場合、原画の画素とエンコード設定が同じなら、起動中の映像エンコーダーが絵コンテのキャッシュを再利用できます。',
      ],
      rentalText: [
        '『雪夜のシグナル』では H200 を 1 基借り、H3 Ref2VA で生成した 11 テイクから 7 カットを選んで 23 秒に編集しました。このうち 107 フレームずつ連続で生成した 6 テイクのノイズ除去時間の中央値は 44.17 秒です。',
        '今回は私がマシンの準備と管理をしました。いずれはレンタルから停止までを一つの流れで済ませたいと思っています。',
      ],
      rental: { caption: '必要なときだけ借りる', steps: ['デプロイ', '起動', '処理', '書き出し', '終了'] },
      diagnostics:
        '制作ノートに全 11 テイクの工程別の時間を掲載しました。1 カットの制作費を考えるとき、採用しなかった 4 テイクの時間も無視できません。',
      statement: '使わなかったカットも、何に時間がかかったか知りたいんです。',
    },
    editing: {
      body: [
        '絵コンテと試し撮りを並べて足を枠で囲み、着地の推定フレームを確認します。画像の類似度を使うので、足が隠れるところは自分でコマ送りして見ます。',
        'テイクが決まったら編集に移ります。接地の瞬間にヒットストップを入れて、着地音が合うか聴いてみます。その部分だけ書き出してテンポを確かめたら、最後に全体を MP4 にします。',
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
          title: '計算の重複を減らす',
          text: '試し撮りのプロンプトだけを変えたとき、画素と設定が一致すれば絵コンテのエンコード結果を再利用できます。',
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
        'I just want the character to land two frames later.',
        'Why gamble on the expression and the camera move all over again?',
      ],
      bylineLabel: 'Written by',
      startReading: 'Start Reading',
    },
    index: { heading: 'Contents' },
    status: { testing: 'In testing', designGoal: 'Design goal', coming: 'Coming', done: 'Done' },
    titles: {
      why: 'Just Two Frames',
      built: 'My CUDA Kernel',
      today: 'Drawings to Trials',
      scale: 'Splitting the Work',
      editing: 'Cutting on Contact',
      contact: 'Source Code and Contact',
    },
    why: {
      lead: 'I got tired of spending credits every time I needed to fix one movement.',
      body: [
        'Say the expression is right and the camera move works, but a foot hits the ground too soon. I try again. The landing works this time, but the face and the camera move have both changed. It drives me crazy.',
        'I want to slide the landing pose a little later, render just that part, and keep the old take around to see if the change helped.',
      ],
      statement: 'I want to choose the frame where the foot lands.',
      after: [
        'That’s why I built Phasyn Studio. In 1.2 I brought drawings, blocking and sound trials together. I also took a fresh look at the work H3 repeats on every shot.',
      ],
    },
    built: {
      lead: 'H3 computes attention at every denoising step. That’s where I started.',
      body: [
        'I wrote a CUDA kernel that keeps the first two steps and layer zero of every step dense. For the remaining video calculations, each attention head picks the blocks to examine in detail and keeps weighted summaries of the others.',
        'I replayed 41 sets of H3 attention inputs from three cases on an RTX 5080. The new kernel beat dense attention on every matched input. The median of the 41 speedup ratios was 1.83×. That measurement covers attention alone. A full shot takes time at other stages too.',
      ],
      setup: {
        caption: 'One Local Setup I’ve Used',
        roles: { rtx5080: 'DiT, video VAE', rtx3060: 'Audio VAE', gb10: 'Text encoding, reverse prompting' },
        note: 'You can move work to another machine with the right runtime and model files.',
      },
      after: [
        'I published the kernel with the rest of Phasyn Studio 1.2 on GitHub. Eligible FP8 pipelines with the PAI eight-step LoRA use it by default in approximate mode.',
      ],
    },
    today: {
      intro:
        'Back to that jump. I can draw the takeoff, flight, landing and recovery in Image Studio and set how long to hold each drawing in Video Studio. Moving the landing keeps the camera and blocking in place.',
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
      extraIntro:
        'With a compatible H3 pipeline I can choose 22, 39 or 56 frames from a 24 fps color storyboard for a trial with sound. I can give H3 just the first and last frames or adjust how closely the motion should follow the board. I also built two tools for working with existing material.',
    },
    scale: {
      body: [
        'I split text encoding, denoising and decoding into separate jobs. That lets me share the work across machines and see which step keeps me waiting.',
        'If I only change the trial prompt, the running video encoder can reuse a cached board when its pixels and encoding settings match.',
      ],
      rentalText: [
        'For Night Signal, I rented one H200 and made 11 takes with H3 Ref2VA. I chose seven for the 23-second cut. Across six consecutive 107-frame takes, median denoising time was 44.17 seconds.',
        'I set up and managed the machine myself. I’d like the studio to handle the whole process from rental to shutdown.',
      ],
      rental: {
        caption: 'Rent a GPU only when needed',
        steps: ['Deploy', 'Start', 'Process', 'Export', 'Shut Down'],
      },
      diagnostics:
        'The making-of page lists stage times for all 11 takes. The four that missed the cut still count toward the cost of making a shot.',
      statement: 'Even when I drop a take, I want to know where the time went.',
    },
    editing: {
      body: [
        'I put the trial next to the storyboard, draw a box around the foot and see which frame Studio picks for the landing. It estimates timing from visual similarity. If something hides the foot, I check the frames myself.',
        'Once I pick a take, I can add a hit-stop on contact and listen for the landing. I export that short section to check the rhythm before I export the whole film as an MP4.',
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
          title: 'Reusing Encoded Drawings',
          text: 'Change only the trial prompt and the encoder can reuse a cached storyboard with matching pixels and settings.',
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
