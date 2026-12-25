import type { Copy } from '../../i18n/locale.tsx';

/*
 * Home copy, written zh-hant first: keynote-short headlines (≤ 12 characters in zh-hant), one plain sentence under each in
 * the owner's voice, then ja (です・ます) and en (Apple-style title case on buttons). Only what docs/studio facts support;
 * keep technical settings in the film credits. U+00A0 keeps a name or a number with its unit on one line.
 */

export interface SceneCopy {
  title: string;
  lead: string;
}

export interface HomeCopy {
  hero: {
    title: string;
    lead: string;
    works: string;
    github: string;
    /** Jump from the opening shot to the short film. */
    watchFilm: string;
    study: string;
    metric: string;
    measure: string;
    captureAlt: string;
  };
  /** Accessible name of a scene's step switcher. */
  stepsLabel: string;
  prompt: SceneCopy & { alt: string; steps: readonly [string, string]; workLabel: string };
  reference: SceneCopy & { stillAlt: string };
  takes: SceneCopy & { note: string; alt: string; compareAlt: string; strip: string; compare: string };
  edit: SceneCopy & { alt: string; steps: readonly [string, string, string] };
  render: SceneCopy & { alt: string; label: string };
  plugins: SceneCopy & { alt: string; label: string };
  upscale: SceneCopy & { status: string; before: string; after: string; slider: string; note: string };
  local: SceneCopy & {
    points: readonly [string, string, string];
    question: string;
    answer: string;
    license: string;
  };
  works: SceneCopy & { seeAll: string };
  cta: SceneCopy & { github: string; tour: string; requirements: string };
  film: {
    timing: string;
    videoTitle: string;
    chapters: readonly [string, string, string, string, string];
    note: string;
  };
}

export const HOME: Copy<HomeCopy> = {
  'zh-hant': {
    hero: {
      title: '讓她早四格回頭。',
      lead: '用自己的顯示卡做有聲動畫。排好走位，試拍一段，再把喜歡的姿勢放到短版原畫的指定格。',
      works: '看操作導覽',
      github: '在 GitHub 取得',
      study: '看 41 組實測',
      metric: '自研 CUDA 核心',
      measure: 'H3 注意力運算中位加速',
      watchFilm: '看短片《雪夜信號》',
      captureAlt: 'Phasyn Studio 的鏡頭工作區：左邊是鏡頭清單，中間播放生成的 take，右邊寫 Prompt，下面是時間軸。',
    },
    stepsLabel: '看畫面的哪個部分',
    prompt: {
      title: '把動作和聲音寫進同一鏡。',
      lead: '「車門關上。聽到月台的鐘聲，她才回頭。」H3 從同一段提示詞生成畫面與聲音。',
      alt: '鏡頭工作區：右邊是這個鏡頭的 Prompt，中間是生成出來的 take。',
      steps: ['在這裡寫 Prompt', '生成的 take 在這裡播放'],
      workLabel: '《雪夜信號》片段，畫面和環境聲由 H3 同步生成。',
    },
    reference: {
      title: '讓角色跟著故事走。',
      lead: '用 @ 指定圖片、影片、聲音當參考。',
      stillAlt: '用 Phasyn Studio 生成的同一個角色，在不同的場景裡。',
    },
    takes: {
      title: '一次八個版本，挑最好的。',
      lead: '一次最多 8 個變體，挑中的那個直接上時間軸。',
      note: '生成時間取決於顯示卡和鏡頭設定。',
      alt: '鏡頭工作區：監看器下方是這個鏡頭的 take 列，可以把其中一個設為使用中。',
      compareAlt: '鏡頭工作區：監看器並排比較同一個鏡頭的兩個 take。',
      strip: 'take 列：選一個設為使用中',
      compare: '兩個 take 並排比較',
    },
    edit: {
      title: '剪到鐘聲響起的那一格。',
      lead: '在時間軸剪開鏡頭、對齊聲音，用頓格或衝擊格強調關鍵動作。',
      alt: '編輯工作區：上面是來源和節目監看器，下面是專案面板、工具列和時間軸。',
      steps: [
        '節目監看器：直接在畫面上縮放、旋轉',
        '時間軸：剪開、移動、自動對齊',
        '色彩、效果、音訊、字幕，各有工作配置',
      ],
    },
    render: {
      title: '每一次渲染，都留下紀錄。',
      lead: '每個版本都能查 seed、耗時和執行狀態。選一筆完成的工作，就能直接播放。',
      alt: '渲染工作區：左邊是渲染佇列，右邊是一次已完成的渲染和它產出的影片。',
      label: '完成的版本，直接播放',
    },
    plugins: {
      title: '換上別人調好的風格。',
      lead: '把調好的 Prompt 規則和生成設定打包分享。插件只有設定，不會執行程式。',
      alt: '插件管理：已安裝的插件清單。',
      label: '安裝、啟用，只套用在你選的專案',
    },
    upscale: {
      title: '放大兩倍，線條更乾淨。',
      lead: '用 Anime4K 重新取樣到 2560×1472，不是重畫。',
      status: '匯出選項加入中',
      before: '原始 1280×736',
      after: '2× 升頻 2560×1472',
      slider: '拖曳比較升頻前後',
      note: '同一格畫面，兩張以相同大小顯示。',
    },
    local: {
      title: '全部在你自己的電腦上。',
      lead: '沒有點數，也沒有月費。',
      points: ['用你自己的 Linux 和 NVIDIA 顯示卡', '生成在你自己的電腦上進行', '開源，Apache-2.0'],
      question: '現在能用嗎？',
      answer:
        '需要 Linux、NVIDIA 顯示卡和 CUDA 13.0 驅動。實際測過 RTX 3060、RTX 5080 和 DGX Spark，不支援 Mac 和 Windows。',
      license: '模型有各自的授權和地區限制',
    },
    works: {
      title: '七個鏡頭，一趟夜車。',
      lead: '高山小站的鐘聲響起，紅色列車駛進雪夜。選一幕，聽聽車窗內外的聲音。',
      seeAll: '看作品與製作方式',
    },
    cta: {
      title: '開始做你的第一鏡。',
      lead: 'Phasyn Studio 1.2 已開源。先看操作導覽，或到 GitHub 取得原始碼與安裝說明。',
      github: '在 GitHub 取得',
      tour: '看操作導覽',
      requirements: 'Linux · NVIDIA 顯示卡 · 實測 RTX 3060、RTX 5080、DGX Spark',
    },
    film: {
      videoTitle: '動畫短片《雪夜信號》',
      chapters: ['車站', '車廂', '雪舞', '飛行', '極光'],
      timing: 'H3 · 8 步去噪中位數 44.2 秒',
      note: '《雪夜信號》以七張角色設定圖為參考，在 Phasyn Studio v1.2.0 用 H3 生成每秒 24 格的 1344×768 動畫。保留 H3 同步生成的環境聲。單張 H200 連續處理 6 個 107 格版本，採 FP8 和 PAI 8 步。計時只含去噪，不含載入、參考圖與文字編碼、音畫解碼和匯出。',
    },
  },

  ja: {
    hero: {
      title: '振り向く瞬間を、4 コマ早く。',
      lead: '手元の GPU で音のあるアニメを。立ち位置を決めてテスト撮影し、気に入ったポーズを短縮版の原画の好きなコマに置けます。',
      works: '使い方を見る',
      github: 'GitHub で入手',
      study: '41 組の実測を見る',
      metric: '独自の CUDA カーネル',
      measure: 'H3 アテンションの速度比中央値',
      watchFilm: '短編『雪夜のシグナル』を見る',
      captureAlt:
        'Phasyn Studio のショット画面。左にショット一覧、中央に生成したテイク、右にプロンプト、下にタイムラインがあります。',
    },
    stepsLabel: '画面のどこを見るか',
    prompt: {
      title: '動きと音を同じカットに。',
      lead: '「ドアが閉まる。ホームの鐘を聞いて、彼女は振り向く」。H3 はひとつの指示文から映像と音を生成します。',
      alt: 'ショット画面。右にこのショットのプロンプト、中央に生成されたテイクがあります。',
      steps: ['ここにプロンプトを書く', '生成したテイクをここで再生'],
      workLabel: '『雪夜のシグナル』の一場面。H3 で映像と環境音を同時に生成しました。',
    },
    reference: {
      title: '場面が変わっても、同じキャラクターで。',
      lead: '@ で画像・動画・音声を参照に指定できます。',
      stillAlt: 'Phasyn Studio で生成した同じキャラクターが、別々の場面にいる画像。',
    },
    takes: {
      title: '8 つ作って、いちばんを選ぶ。',
      lead: '一度に最大 8 つのバリエーション。選んだものがそのままタイムラインに入ります。',
      note: '生成時間は GPU とカットの設定によって変わります。',
      alt: 'ショット画面。モニターの下にこのショットのテイク一覧があり、どれかを使用中にできます。',
      compareAlt: 'ショット画面。同じショットの 2 つのテイクをモニターで並べて比べています。',
      strip: 'テイク一覧：1 つを使用中にする',
      compare: '2 つのテイクを並べて比較',
    },
    edit: {
      title: '鐘が鳴るコマで切る。',
      lead: 'タイムラインで映像と音を合わせ、ヒットストップやインパクトフレームで動きに強弱をつけます。',
      alt: '編集画面。上にソースモニターとプログラムモニター、下にプロジェクトパネル、ツール、タイムラインがあります。',
      steps: [
        'プログラムモニター：画面の上で拡大・回転',
        'タイムライン：切る、動かす、吸着する',
        'カラー・効果・音声・字幕の作業画面',
      ],
    },
    render: {
      title: 'レンダリングは、すべて記録に残る。',
      lead: 'キューには、いつ実行したか、どの seed を使ったか、何分かかったかが残ります。できた版はその場で再生できます。',
      alt: 'レンダリング画面。左にキュー、右に完了した 1 回の実行と、その出力の動画があります。',
      label: 'できた版をその場で再生',
    },
    plugins: {
      title: '調整済みのスタイルを、そのまま。',
      lead: '調整したプロンプトのルールや生成設定をまとめて共有できます。プラグインは設定だけで、プログラムは動きません。',
      alt: 'プラグイン管理。インストールしたプラグインの一覧です。',
      label: 'インストールして、選んだプロジェクトだけで有効に',
    },
    upscale: {
      title: '2 倍にして、線をきれいに。',
      lead: 'Anime4K で 2560×1472 に再サンプリング。描き直しではありません。',
      status: '書き出しオプションは追加中',
      before: '元の 1280×736',
      after: '2× アップスケール 2560×1472',
      slider: 'ドラッグして前後を比べる',
      note: '同じフレームを同じ大きさで表示しています。',
    },
    local: {
      title: 'すべて、自分のマシンで。',
      lead: 'クレジットも、月額料金もありません。',
      points: ['手元の Linux と NVIDIA の GPU で', '生成は自分のコンピューターの中で', 'オープンソース（Apache-2.0）'],
      question: 'いま使えますか？',
      answer:
        'Linux、NVIDIA の GPU、CUDA 13.0 ドライバーが必要です。RTX 3060、RTX 5080、DGX Spark で動作を確かめています。Mac と Windows には対応していません。',
      license: '各モデルのライセンスと地域の制限',
    },
    works: {
      title: '七つのカットでたどる夜汽車の旅。',
      lead: '山あいの駅で鐘が鳴り、赤い列車が雪の夜を走ります。好きな場面を選んで、車内や窓の外の音に耳を澄ませてみてください。',
      seeAll: '作品と制作工程を見る',
    },
    cta: {
      title: '最初のカットを作る。',
      lead: 'Phasyn Studio 1.2 を公開しました。使い方は操作ガイド、ソースコードとインストール手順は GitHub で確認できます。',
      github: 'GitHub で入手',
      tour: '操作ガイドを見る',
      requirements: 'Linux · NVIDIA の GPU · RTX 3060、RTX 5080、DGX Spark で確認済み',
    },
    film: {
      videoTitle: '短編アニメ『雪夜のシグナル』',
      chapters: ['駅', '車内', '雪の舞', '飛翔', 'オーロラ'],
      timing: 'H3 · 8 ステップのノイズ除去は中央値 44.2 秒',
      note: '『雪夜のシグナル』は 7 枚のキャラクター設定画をもとに、Phasyn Studio v1.2.0 の H3 で生成しました。映像は 1344×768、24 fps。映像と同時に生成された環境音を使っています。H200 1 枚で 107 フレームのテイクを 6 本連続処理した計測値です（FP8、PAI 8 ステップ）。読み込み、テキストと参照画像のエンコード、映像と音声のデコード、書き出しの時間は含みません。',
    },
  },

  en: {
    hero: {
      title: 'Make her turn four frames earlier.',
      lead: 'Animate with sound on your own GPU. Block the shot, try a take, then pin the pose you like to a frame in the shorter cut.',
      works: 'Take the Tour',
      github: 'Get It on GitHub',
      study: 'See All 41 Tests',
      metric: 'Our CUDA kernel',
      measure: 'Median H3 attention speedup',
      watchFilm: 'Watch Night Signal',
      captureAlt:
        'The Phasyn Studio Shot workspace: the shot list on the left, a generated take in the middle, the prompt on the right and the timeline below.',
    },
    stepsLabel: 'Which part of the screen to look at',
    prompt: {
      title: 'Write the sound into the shot.',
      lead: '“The doors close. She hears the station bell and turns.” H3 generates picture and sound from one prompt.',
      alt: 'The Shot workspace: the shot’s prompt on the right, the generated take in the middle.',
      steps: ['Write the prompt here', 'The generated take plays here'],
      workLabel: 'A scene from Night Signal. H3 generated the animation and ambient sound together.',
    },
    reference: {
      title: 'Carry the character into the next scene.',
      lead: 'Use @ to point at an image, a video or a sound as a reference.',
      stillAlt: 'The same character, generated with Phasyn Studio, in different scenes.',
    },
    takes: {
      title: 'Eight versions. Keep the best.',
      lead: 'Render up to 8 variants at once. The one you pick goes straight onto the timeline.',
      note: 'Render time depends on your GPU and shot settings.',
      alt: 'The Shot workspace: the shot’s take strip under the viewer, where one take is set as the one in use.',
      compareAlt: 'The Shot workspace: the viewer compares two takes of the same shot side by side.',
      strip: 'Take strip: set the one in use',
      compare: 'Two takes, side by side',
    },
    edit: {
      title: 'Cut on the bell.',
      lead: 'Trim the shot, line up the sound and hold an impact frame to give the action weight.',
      alt: 'The Edit workspace: source and program monitors on top, the project panel, tools and timeline below.',
      steps: [
        'Program monitor: scale and rotate right on the picture',
        'Timeline: cut, move, snap',
        'Workspaces for color, effects, audio and captions',
      ],
    },
    render: {
      title: 'Every render, on the record.',
      lead: 'The queue keeps every render: when it ran, which seed it used and how long it took. Finished versions play right there.',
      alt: 'The Render workspace: the run queue on the left, one finished run and the video it produced on the right.',
      label: 'Finished versions play right here',
    },
    plugins: {
      title: 'Borrow a style someone tuned.',
      lead: 'Package tuned prompt rules and generation settings and share them. Plugins hold settings only and never run code.',
      alt: 'The plugin manager listing installed plugins.',
      label: 'Install, then turn on per project',
    },
    upscale: {
      title: 'Twice the size. Cleaner lines.',
      lead: 'Anime4K resamples it to 2560×1472. Nothing is redrawn.',
      status: 'Export option coming',
      before: 'Original 1280×736',
      after: '2× upscale 2560×1472',
      slider: 'Drag to compare before and after',
      note: 'The same frame, shown at the same size.',
    },
    local: {
      title: 'All on your own computer.',
      lead: 'No credits. No subscription.',
      points: ['Your own Linux machine and NVIDIA GPU', 'Generation runs on your computer', 'Open source, Apache-2.0'],
      question: 'Can I use it today?',
      answer:
        'You need Linux, an NVIDIA GPU and the CUDA 13.0 driver. It’s tested on an RTX 3060, an RTX 5080 and DGX Spark. Mac and Windows aren’t supported.',
      license: 'Each model has its own license and region limits',
    },
    works: {
      title: 'One night train. Seven shots.',
      lead: 'A bell rings at a mountain station. A red train slips into the snowy night. Pick a shot to hear the journey from inside the carriage or out in the snow.',
      seeAll: 'Explore the Scenes and Credits',
    },
    cta: {
      title: 'Make your first shot.',
      lead: 'Phasyn Studio 1.2 is open source. Explore the interface or get the code and installation guide on GitHub.',
      github: 'Get It on GitHub',
      tour: 'Take the Tour',
      requirements: 'Linux · NVIDIA GPU · tested on RTX 3060, RTX 5080, DGX Spark',
    },
    film: {
      videoTitle: 'Night Signal, an animated short',
      chapters: ['Station', 'Carriage', 'Snow dance', 'Flight', 'Aurora'],
      timing: 'H3 · 44.2 s median for 8 denoising steps',
      note: 'I used seven character designs as references for Night Signal. H3 generated each shot in Phasyn Studio v1.2.0 at 1344×768 and 24 fps. The film keeps the ambient sound H3 generated with each shot. We timed six consecutive 107-frame takes on one H200 using FP8 and 8 PAI steps. The measurement excludes loading, text and image encoding, video and audio decoding, and export.',
    },
  },
};
