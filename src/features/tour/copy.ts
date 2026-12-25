import type { Copy } from '../../i18n/locale.tsx';
import type { CaptureKey } from '../../site/captures.ts';
import type { TourVideoKey } from '../../site/tour-videos.ts';

/*
 * Tour copy: the detailed guide. zh-hant first, short sentences that each match a fact of the current Phasyn Studio
 * v1.2 release. ja (です・ます) and en follow. Product, model, style-pack and key names are never translated.
 */

export const SECTION_IDS = ['shots', 'references', 'edit', 'render', 'export', 'plugins', 'image', 'records'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export interface Faq {
  q: string;
  a: string;
}

export interface GuideSection {
  title: string;
  summary: string;
  points: readonly string[];
  faq: readonly Faq[];
}

export interface EditGroup {
  title: string;
  text: string;
}

export interface TourCopy {
  hero: { title: string; lead: string; screenshots: string; requirements: string };
  index: string;
  sections: Record<Exclude<SectionId, 'edit'>, GuideSection> & {
    edit: Omit<GuideSection, 'points'> & { groups: readonly EditGroup[] };
  };
  captures: Record<CaptureKey, string>;
  /** The one label on each capture's focus region (TourPage.tsx names the regions). */
  spots: Partial<Record<CaptureKey, string>>;
  /** What each screen recording shows. */
  videos: Record<TourVideoKey, string>;
  /** The line above each silent recording's caption and the label of the button that restarts playback. */
  video: { note: string; playFromStart: string };
  faqTitle: string;
  closing: { title: string; showcase: string; about: string };
}

export const TOUR: Copy<TourCopy> = {
  'zh-hant': {
    hero: {
      title: '先排動作，再試拍。',
      lead: '角色落地太早？在 Phasyn Studio 1.2 把落地的原畫延後兩格，保留原來的運鏡。試拍一小段，逐格看腳在哪一刻碰到地面。',
      screenshots: '點選截圖可放大查看。',
      requirements: '在 Linux 上生成影片需要 NVIDIA 顯示卡，驅動程式須支援 CUDA 13.0（R580 以上）。',
    },
    index: '主題',
    sections: {
      shots: {
        title: '分鏡與試拍',
        summary: '在「鏡頭 → 備註 → 構圖預演」先排好動作和機位，再用有聲試拍確認節奏。試拍會另存，保留原先選用的版本。',
        points: [
          '在「原畫軌」排好起跳、騰空、落地、站穩四張圖。延後落地那張，上一張就會多停幾格，機位和走位維持原樣。',
          '用「走位接鏡」安排最多 8 名角色。兩鏡直接切換時，對照上一鏡末格的位置，看看角色有沒有突然換邊。',
          '寫下動作與聲音，開啟「H3 有聲試拍」。在每秒 24 格的彩色分鏡上，選 22、39 或 56 格。這一步需要相容的 H3 流程。',
          '選「只定首尾」，讓 H3 安排中間動作。要讓落地時機跟著原畫走，可以改用「分鏡引導」，把強度設在 1% 到 100% 之間。',
          '開啟「對照分鏡與試拍」，在落地那張分鏡上框住腳，按「檢查這個姿勢」。Studio 會依相似度估算時間，最後再逐格確認。',
        ],
        faq: [
          {
            q: '想讓角色提早回頭，要再生成一次嗎？',
            a: '試拍裡已經有想要的姿勢，就用「動作對拍」選取那一格，指定它在短版裡的新格號，預覽後保存短版原畫。這只重排畫面，原片與聲音都保留。',
          },
          {
            q: '同一鏡能多試幾種拍法嗎？',
            a: '可以。一般渲染一次最多送出 8 個版本，每個版本叫一個 take。至少有兩個可播放的 take 就能並排比較，含參考原片最多同步看六個畫面。選中的 take 會用在時間軸和匯出。',
          },
          {
            q: '怎麼知道 take 有沒有照 Prompt 做？',
            a: '匯入外部評分後，take 卡片會顯示遵從度。按 R 可以看每一句 Prompt 有沒有做到。',
          },
          { q: '可以一次渲染很多鏡頭嗎？', a: '可以。多選鏡頭後選「批次渲染」或「渲染變體…」。' },
        ],
      },
      references: {
        title: '參考素材',
        summary: '想讓同一個角色換場景？把角色圖設為參考，另外寫下場景、動作和想聽到的聲音。',
        points: [
          '在 Prompt 裡寫 @Image、@Video、@Audio，對應 H3 自己的標籤。',
          '預設只取參考影片的畫面。需要原聲時，開啟「使用原片聲音當參考」，再檢查嘴型和聲音是否同步。',
          '用「換參考檔案…」換一張角色圖，原本的 @ 名稱和入出點都會保留。也能多選一起換。',
          '在「修正與建議」裡檢查 Prompt，預覽可用的修正後再套用。',
          '範本有「完整格式：角色參考＋分鏡＋聲音」和「三鏡分鏡骨架」。',
        ],
        faq: [
          { q: '《雪夜信號》用什麼當參考？', a: '每個鏡頭各用一張原始角色設定圖，搭配場景和動作描述。' },
          {
            q: '參考圖一定要跟影片同尺寸嗎？',
            a: '兩者可以分開設定。Ref2VA 的範例流程可把參考圖短邊設為 736 或 1024 像素。',
          },
        ],
      },
      edit: {
        title: '編輯',
        summary: '在同一條時間軸修剪鏡頭、調整節奏和聲音。要讓落地更有力，可以在接觸那一格加上頓格。',
        groups: [
          {
            title: '兩個監看器',
            text: '來源監看器標入點、出點，再插入或覆寫；節目監看器可以提升、擷取、加標記，也能拉到獨立視窗或全螢幕。',
          },
          { title: '直接在畫面上調', text: '變形控制框讓你在節目監看器上拖曳、縮放、旋轉；卡的時候可以開代理。' },
          {
            title: '工具',
            text: '選取、波紋編輯、滾動編輯、剃刀、外滑、內滑、文字。J/K/L、I/O、Ctrl/⌘+K 加編輯點，片段會自動靠齊。',
          },
          { title: '軌道', text: '靜音、獨奏、鎖定、同步鎖定、目標軌道。' },
          {
            title: '效果控制',
            text: '運動、不透明度、時間、調色、遮罩、鏡頭運動、速度感、文字、音訊、淡化，每一項都能下關鍵影格。',
          },
          { title: '為動畫做的效果', text: '頓格、一拍二、衝擊格；變速時音高不變。' },
          {
            title: '調整圖層與外觀包',
            text: '調整圖層一次套到底下的片段；外觀包有 6 種效果、5 種轉場，還有文字動畫和標題範本。',
          },
          { title: '字幕、標記、歷程', text: '新增字幕，或匯入、匯出 SRT；歷程記下每一步編輯。' },
        ],
        faq: [
          { q: '剪碎了想回到原本那段？', a: '用「還原為整段 take」，切開的片段會變回一整段。' },
          { q: 'AI 代理也能剪嗎？', a: '可以。時間軸是唯一的編輯狀態，AI 代理改的就是你看到的那一條。' },
        ],
      },
      render: {
        title: '渲染與加速',
        summary: '1.2 在 H3 去噪時用自研 CUDA 核心加速注意力運算。試不同版本時，還能省下部分重複編碼。',
        points: [
          '符合條件的 H3 FP8 權重搭配 PAI 8 步加速 LoRA，在近似模式下預設啟用逐頭稀疏注意力。編譯核心需要本機有 nvcc。',
          '只改試拍的提示詞時，若原畫像素和編碼設定相同，執行中的影像編碼器可以重用已快取的分鏡。',
          '只換種子時，符合快取條件的文字編碼可以沿用，新版本仍會重新去噪。',
          '在渲染佇列打開一筆工作，分開看編碼、去噪和解碼花了多久。批次工作也能分派到不同機器。',
        ],
        faq: [
          {
            q: '1.83 倍指的是哪一步？',
            a: '在 RTX 5080 上重播三個案例的 41 組 H3 注意力輸入，與相同輸入的密集運算相比，逐組加速倍率的中位數為 1.83 倍。整鏡耗時還要看載入、編碼、解碼和輸出。',
          },
          {
            q: '要等多久？',
            a: 'Studio 會根據過去的執行紀錄估算。新路線沒有紀錄時，會顯示「尚無預估」。',
          },
        ],
      },
      export: {
        title: '匯出與升頻',
        summary: '先用入點和出點框出落地那一小段，檢查聲音和動作。確認後再匯出完整序列。',
        points: [
          'MP4（H.264＋AAC）；範圍可以是完整序列，或入點到出點。',
          '尺寸：與渲染相同、720P、1080P。',
          '畫質：高畫質、標準、小檔（CRF 18／23／28）；進階裡還有縮放方式、編碼速度和音訊位元率。',
          '安裝 Anime4K 流程後可將畫面放大兩倍。《雪夜信號》保留原始的 1344×768 尺寸。',
        ],
        faq: [{ q: '有補幀嗎？', a: '安裝對應的 RIFE 流程後可選用補幀。《雪夜信號》保留每秒 24 格。' }],
      },
      plugins: {
        title: '插件',
        summary: '把反覆用到的提示詞規則和生成設定收進一個包，每個鏡頭都能套用。',
        points: [
          '插件是只含資料的包：Prompt 規則和生成設定。',
          '附一個範例插件（depth-staging），照著改就能做自己的規則包。',
          '規則包會加進「修正與建議」，跟內建規則一起檢查 Prompt。',
          '在插件管理裡開關；每個鏡頭的屬性面板也有「插件」分頁。',
        ],
        faq: [{ q: '插件安全嗎？', a: '插件不能執行程式，只有設定和規則。' }],
      },
      image: {
        title: 'Image Studio',
        summary: '先畫出角色的起跳姿勢，再把選好的圖送到 Video Studio，當第一格或角色參考。',
        points: [
          '文生圖、圖生圖（最多 4 張參考圖），也可以畫遮罩只改一部分。',
          '一次最多 8 張。',
          '一鍵送到 Video Studio，當參考或第一格。',
          '專案在 Image Studio 和 Video Studio 之間共用。',
        ],
        faq: [
          {
            q: '手上有一張圖，想知道 Prompt 怎麼寫？',
            a: '推理 Studio 可以從圖片反推 Prompt。影片反推已經寫好，還沒驗證。',
          },
        ],
      },
      records: {
        title: '比較執行紀錄',
        summary: '找出兩次生成的差異。比較速度時，先確認尺寸、格數和模型設定相同。',
        points: [
          '執行紀錄有節點圖和步驟時間軸，看得到每一步在哪裡跑、花多久。',
          '效能紀錄會將沒有數據的項目標為「未量測」，方便區分實際量到的 0。',
          '最多 8 筆紀錄並排比較。',
          '匯出紀錄時可以遮蔽敏感資訊。',
        ],
        faq: [
          {
            q: '《雪夜信號》的一個鏡頭要多久？',
            a: '單張 H200 上，連續六次生成各 107 格、1344×768 的素材，去噪時間中位數為 44.17 秒。製作解析列出全部 11 次生成各階段的耗時。',
          },
        ],
      },
    },
    captures: {
      'shot-workspace': '鏡頭工作區：鏡頭清單、監看器裡的 take、take 列、Prompt 和下方的時間軸。',
      'shot-takes-compare': '鏡頭工作區：監看器並排比較同一個鏡頭的兩個 take。',
      'prompt-suggestions': '鏡頭工作區：Prompt 上方打開的「修正與建議」清單。',
      'edit-workspace': '編輯工作區：來源和節目監看器、專案面板、工具列和時間軸。',
      'render-queue': '渲染工作區：渲染佇列，以及一次已完成的渲染和它產出的影片。',
      'export-dialog': '「匯出影片」對話框：範圍、尺寸和畫質。',
      'plugin-manager': '插件管理：已安裝的插件。',
      'image-studio': 'Image Studio：Prompt、參考圖和生成出來的一組圖片。',
    },
    spots: {
      'shot-workspace': 'take 列',
      'prompt-suggestions': '修正與建議',
      'edit-workspace': '時間軸',
      'export-dialog': '範圍、尺寸、畫質',
    },
    videos: {
      'character-to-shot': '在分鏡預演中，查看各個鏡頭的順序與節奏。',
      'pick-take': '比較同一個鏡頭的不同 take，選出要用的版本。',
      edit: '用剃刀切開片段，把前半段的飽和度調到零，播放時就能看到黑白轉為彩色。',
      export: '查看匯出範圍、尺寸與畫質。這段錄影只展示設定，未執行匯出。',
      'image-studio': '在 Image Studio 查看角色圖，準備影片鏡頭需要的參考素材。',
    },
    video: { note: '雪夜信號 · v1.2.0 示範專案 · 無聲實錄', playFromStart: '從頭播放' },
    faqTitle: '常見問題',
    closing: { title: '七個鏡頭，怎麼剪成 23 秒？', showcase: '看《雪夜信號》圖解與數據', about: '為什麼要做它' },
  },

  ja: {
    hero: {
      title: '動きを決めて、試し撮り。',
      lead: '着地が早すぎたら、カメラの動きはそのままに、着地の原画だけを 2 コマ後ろへ。Phasyn Studio 1.2 で短く試し撮りし、足が地面に着く瞬間を確かめます。',
      screenshots: '画像をクリックすると拡大できます。',
      requirements: 'Linux で動画を生成するには、NVIDIA GPU と CUDA 13.0 対応のドライバー（R580 以降）が必要です。',
    },
    index: 'テーマ',
    sections: {
      shots: {
        title: '絵コンテと試し撮り',
        summary:
          '「ショット → 備考 → ショットのプレビズ」で動きとカメラ位置を決め、音声付きで試し撮りします。試し撮りは別に保存され、選択中のテイクはそのまま残ります。',
        points: [
          '「原画トラック」に踏み切り、空中、着地、立ち上がりの 4 枚を並べます。着地の原画を後ろにずらすと、その分だけ空中のポーズが長くなり、カメラや立ち位置は変わりません。',
          '「立ち位置」で最大 8 人を配置できます。カットを直接つなぐときは、直前のカットの最後の位置と見比べて、人物の左右が入れ替わっていないか確認します。',
          '動きと音を文章で指定し、「H3 音声付きテスト撮影」をオンにします。24 fps のカラー絵コンテから 22、39、56 フレームのいずれかを選びます。対応する H3 の処理環境が必要です。',
          '「最初と最後の絵だけを指定」を選ぶと、中間の動きは H3 に任せられます。原画のタイミングに近づけたいときは「絵コンテガイド」の強さを 1〜100% で調整します。',
          '「絵コンテと試し撮りを比較」で着地の絵コンテの足を枠で囲み、「ポーズを確認」を押します。画像の類似度から推定した着地の前後を、コマ送りで確かめます。',
        ],
        faq: [
          {
            q: '振り向く瞬間を早めるには、生成し直す必要がありますか？',
            a: '試し撮りに使いたいポーズがあれば、「動作のタイミング」でそのフレームを選び、短縮版での位置を指定します。プレビューして短縮版の原画を保存しても、元の映像と音声はそのまま残ります。',
          },
          {
            q: '同じショットで何パターンか試せますか？',
            a: '通常のレンダリングでは一度に最大 8 テイクを指定できます。再生できるテイクが 2 本あれば、元の参照映像を含め最大 6 画面で同期再生できます。選んだテイクがタイムラインと書き出しに使われます。',
          },
          {
            q: 'テイクがプロンプトどおりか、どうやってわかりますか？',
            a: '外部の評価を取り込むと、テイクのカードに遵守率が出ます。R キーでプロンプトの 1 文ごとの結果を確認できます。',
          },
          {
            q: 'たくさんのショットをまとめてレンダリングできますか？',
            a: 'できます。ショットを複数選んで「一括レンダリング」か「バリエーションをレンダリング…」を選びます。',
          },
        ],
      },
      references: {
        title: '参照素材',
        summary:
          '同じキャラクターを別の場面に登場させるには、設定画を参照に指定して、背景と動き、聞こえてほしい音を書きます。',
        points: [
          'プロンプトに @Image、@Video、@Audio と書きます。H3 自身のタグに対応しています。',
          '参照動画は既定で映像だけを使います。元の音声を使いたいときは「元の音声を参照に使う」をオンにし、生成後に口の動きと音が合っているか確認します。',
          '「参照ファイルを差し替え…」は中身のファイルだけを替え、@ の名前とイン・アウト点はそのまま。複数選択でまとめて替えられます。',
          '「修正と提案」でプロンプトを確認し、修正案をプレビューしてから適用できます。',
          'テンプレートは「完全な形式：キャラクター参照＋絵コンテ＋音」と「3 カット絵コンテの骨組み」。',
        ],
        faq: [
          {
            q: '『雪夜のシグナル』では何を参照しましたか？',
            a: '各カットに元のキャラクター設定画を 1 枚ずつ使い、場面や動きを文章で指定しました。',
          },
          {
            q: '参照画像と動画は同じサイズにする必要がありますか？',
            a: 'それぞれ別に設定できます。Ref2VA のサンプルでは、参照画像の短辺を 736 または 1024 ピクセルに指定できます。',
          },
        ],
      },
      edit: {
        title: '編集',
        summary:
          '同じタイムラインでカットの長さ、テンポ、音を調整します。着地に重みを出したいときは、接地の瞬間にヒットストップを入れてみてください。',
        groups: [
          {
            title: '2 つのモニター',
            text: 'ソースモニターでイン点・アウト点を付けて、インサートか上書き。プログラムモニターはリフト、抽出、マーカー追加ができ、別ウィンドウやフルスクリーンにもできます。',
          },
          {
            title: '画面の上で直接',
            text: 'トランスフォームの枠で、プログラムモニター上でそのまま移動・拡大・回転。重いときはプロキシを使えます。',
          },
          {
            title: 'ツール',
            text: '選択、リップル編集、ローリング編集、レーザー、スリップ、スライド、テキスト。J/K/L、I/O、Ctrl/⌘+K で編集点を追加し、クリップは自動で吸着します。',
          },
          { title: 'トラック', text: 'ミュート、ソロ、ロック、同期ロック、ターゲットトラック。' },
          {
            title: 'エフェクトコントロール',
            text: 'モーション、不透明度、タイム、カラー、マスク、カメラの動き、スピード感、テキスト、オーディオ、フェード。どれもキーフレームを打てます。',
          },
          {
            title: 'アニメのための効果',
            text: 'ヒットストップ、2 コマ打ち、インパクトフレーム。速度を変えても音程は変わりません。',
          },
          {
            title: '調整レイヤーとルックパック',
            text: '調整レイヤーは下のクリップにまとめて効きます。ルックパックにはエフェクト 6 種、トランジション 5 種、テキストアニメとタイトルテンプレートがあります。',
          },
          {
            title: '字幕・マーカー・履歴',
            text: '字幕の追加、SRT の読み込みと書き出し。履歴には編集の 1 手ずつが残ります。',
          },
        ],
        faq: [
          {
            q: '細かく切ったクリップを元に戻したい',
            a: '「テイク全体に戻す」で、切ったクリップが 1 本に戻ります。',
          },
          {
            q: 'AI エージェントも編集できますか？',
            a: 'できます。編集の状態はタイムライン 1 本だけで、エージェントが変えるのもあなたが見ているそのタイムラインです。',
          },
        ],
      },
      render: {
        title: '生成と高速化',
        summary:
          '1.2 では独自の CUDA カーネルで H3 のノイズ除去中のアテンション計算を高速化しました。別のテイクを試すときは一部のエンコード結果も再利用できます。',
        points: [
          '対応する H3 の FP8 重みと PAI 8 ステップ高速化 LoRA を近似モードで使うと、既定でヘッドごとにスパースアテンションが働きます。コンパイルにはローカルの nvcc が必要です。',
          '試し撮りでプロンプトだけを変えた場合、原画の画素とエンコード設定が同じなら、起動中の映像エンコーダーが絵コンテのキャッシュを再利用できます。',
          'シードだけを変える場合は、条件が合えばテキストのエンコード結果を再利用できます。ノイズ除去はテイクごとに行います。',
          'キューでジョブを開くと、エンコード、ノイズ除去、デコードの時間を個別に確認できます。バッチを複数のマシンに分けることもできます。',
        ],
        faq: [
          {
            q: 'どの処理が 1.83 倍になったのですか？',
            a: '3 例から得た 41 組の H3 アテンション入力を RTX 5080 で再計算し、同じ入力の密な計算と比較しました。各組の高速化倍率の中央値は 1.83 倍です。ショット全体にはロード、エンコード、デコード、出力の時間もかかります。',
          },
          {
            q: 'どれくらい待ちますか？',
            a: '予測時間はあなた自身の記録から学習します。そのルートを初めて動かす前は「予測なし」と表示されます。レンダリングや書き出しが終わると通知音が鳴ります。',
          },
        ],
      },
      export: {
        title: '書き出しとアップスケール',
        summary:
          'まず着地の前後にイン点とアウト点を付け、その範囲だけ書き出して動きと音を確認します。仕上がったらシーケンス全体を書き出します。',
        points: [
          'MP4（H.264＋AAC）。範囲はシーケンス全体か、イン点からアウト点まで。',
          'サイズ：レンダリングと同じ、720P、1080P。',
          '画質：高画質、標準、小さいファイル（CRF 18／23／28）。詳細設定にスケーリング方法、エンコード速度、音声ビットレートがあります。',
          'Anime4K の処理を導入すると、映像を 2 倍に拡大できます。『雪夜のシグナル』は生成時の 1344×768 のまま書き出しました。',
        ],
        faq: [
          {
            q: 'フレーム補間はできますか？',
            a: '対応する RIFE の処理を導入すると使えます。『雪夜のシグナル』は元の 24 fps を維持しています。',
          },
        ],
      },
      plugins: {
        title: 'プラグイン',
        summary: '何度も使うプロンプトのルールと生成設定をひとつのパックにまとめ、各ショットで使えます。',
        points: [
          'プラグインはデータだけのパックです：プロンプトのルールと生成設定。',
          'サンプルのプラグイン（depth-staging）が付属しています。これを元に自分のルールパックを作れます。',
          'ルールパックは「修正と提案」に加わり、内蔵のルールと一緒にプロンプトを確認します。',
          'プラグイン管理でオン・オフ。各ショットのプロパティパネルにも「プラグイン」タブがあります。',
        ],
        faq: [
          { q: 'プラグインは安全ですか？', a: 'プラグインはプログラムを実行できません。中身は設定とルールだけです。' },
        ],
      },
      image: {
        title: 'Image Studio',
        summary:
          'キャラクターが踏み切る瞬間を描き、選んだ絵を Video Studio に送って最初のフレームや参照画像に使います。',
        points: [
          'テキストから画像、画像から画像（参照は最大 4 枚）。マスクで一部だけ描き直すこともできます。',
          '一度に最大 8 枚。',
          'ワンクリックで Video Studio に送り、参照や最初のフレームに使えます。',
          'プロジェクトは Image Studio と Video Studio で共通です。',
        ],
        faq: [
          {
            q: '手元の画像から、プロンプトを知りたい',
            a: '推論 Studio で画像からプロンプトを逆引きできます。動画の逆引きは実装済みで、検証はまだです。',
          },
        ],
      },
      records: {
        title: '実行記録の比較',
        summary:
          '2 回の生成の違いを調べます。速度を比較するときは、まず解像度、フレーム数、モデルの設定が一致するか確認します。',
        points: [
          '実行の記録にはノードグラフとステップのタイムラインがあり、どこで動いて何秒かかったかがわかります。',
          '性能の記録では、測定値のない項目に「未計測」と表示し、実測値の 0 と区別します。',
          '最大 8 件を並べて比較できます。',
          '書き出すときに機密情報を伏せられます。',
        ],
        faq: [
          {
            q: '『雪夜のシグナル』の 1 カットにどれくらいかかりましたか？',
            a: 'H200 1 基で 1344×768、107 フレームのテイクを 6 本連続で生成した際、ノイズ除去時間の中央値は 44.17 秒でした。制作ノートに全 11 テイクの工程別の実測値を掲載しています。',
          },
        ],
      },
    },
    captures: {
      'shot-workspace': 'ショット画面：ショット一覧、モニターのテイク、テイク一覧、プロンプト、下のタイムライン。',
      'shot-takes-compare': 'ショット画面：同じショットの 2 つのテイクをモニターで並べて比較。',
      'prompt-suggestions': 'ショット画面：プロンプトの上に開いた「修正と提案」の一覧。',
      'edit-workspace': '編集画面：ソースとプログラムのモニター、プロジェクトパネル、ツール、タイムライン。',
      'render-queue': 'レンダリング画面：キューと、完了した 1 回の実行とその出力の動画。',
      'export-dialog': '「動画を書き出し」ダイアログ：範囲、サイズ、画質。',
      'plugin-manager': 'プラグイン管理：インストールしたプラグイン。',
      'image-studio': 'Image Studio：プロンプト、参照画像、生成した画像の一式。',
    },
    spots: {
      'shot-workspace': 'テイク一覧',
      'prompt-suggestions': '修正と提案',
      'edit-workspace': 'タイムライン',
      'export-dialog': '範囲・サイズ・画質',
    },
    videos: {
      'character-to-shot': '絵コンテをプレビューして、カットの順番とテンポを確かめます。',
      'pick-take': '同じカットのテイクを見比べて、使うものを選びます。',
      edit: 'レーザーツールでクリップを分割し、前半の彩度をゼロにします。再生すると白黒からカラーに切り替わります。',
      export: '書き出す範囲、サイズ、画質を確認します。動画では設定のみを紹介し、書き出しは実行しません。',
      'image-studio': 'Image Studio でキャラクターの画像を確認し、動画の参照素材を準備します。',
    },
    video: {
      note: '雪夜のシグナル · v1.2.0 サンプルプロジェクト · 音声なしの操作録画',
      playFromStart: 'はじめから再生',
    },
    faqTitle: 'よくある質問',
    closing: {
      title: '7 カットを 23 秒にまとめる',
      showcase: '『雪夜のシグナル』の図解と実測値',
      about: 'なぜ作ったのか',
    },
  },

  en: {
    hero: {
      title: 'Time the jump.',
      lead: 'Landing too early? Move one drawing two frames later in Phasyn Studio 1.2. Keep the camera move, render a short trial and step through it to see when the foot hits the ground.',
      screenshots: 'Click any screenshot to enlarge it.',
      requirements:
        'Generating video on Linux requires an NVIDIA GPU and a CUDA 13.0-compatible driver (R580 or later).',
    },
    index: 'Topics',
    sections: {
      shots: {
        title: 'Boards and Trials',
        summary:
          'Open Shot → Notes → Shot previsualization. Plan the action and camera move, then try the shot with sound. Studio saves the trial separately and keeps your selected take.',
        points: [
          'Place four poses on the Drawing track for takeoff, flight, landing and recovery. Move the landing later to hold the airborne pose longer. The camera and blocking stay in place.',
          'Use Blocking to place up to eight characters. At a straight cut, compare their positions with the last frame of the previous shot to catch anyone switching sides.',
          'Describe the action and sound, then turn on H3 sound trial. Choose 22, 39 or 56 frames from a 24 fps color storyboard. This requires a compatible H3 pipeline.',
          'Select Use first and last frames only to let H3 fill in the motion. For more control over when the landing happens, set Storyboard guidance between 1% and 100%.',
          'Open Compare storyboard and trial, draw a box around the foot on the landing drawing and click Check pose. Studio estimates the timing from visual similarity. Step through the frames to check the match.',
        ],
        faq: [
          {
            q: 'Can I move a head turn earlier without generating another take?',
            a: 'If the trial has the pose you want, use Time the action to pin it to a frame in a shorter cut. Preview and save the drawings. This retimes the pictures and preserves the original clip and audio.',
          },
          {
            q: 'Can I try different versions of a shot?',
            a: 'A regular render can produce up to eight versions, called takes. Once two are playable, compare up to six synchronized views including a reference clip. The selected take goes on the timeline and into the export.',
          },
          {
            q: 'How do I know a take followed the prompt?',
            a: 'Import an external review to see an adherence score on each take card. Press R to see which lines it followed.',
          },
          {
            q: 'Can I render many shots at once?',
            a: 'Yes. Select several shots, then Batch Render or Render Variants….',
          },
        ],
      },
      references: {
        title: 'References',
        summary:
          'Moving a character to a new setting? Use the design as a reference and describe the new scene, action and sounds.',
        points: [
          'Write @Image, @Video or @Audio in the prompt to use H3’s reference tags.',
          'A reference video supplies only its picture by default. To include its soundtrack, turn on Use Original Audio as Reference and check lip sync after rendering.',
          'Replace Reference File… swaps the file behind it and keeps the @ name and in and out points. Select several to swap them together.',
          'Open Fixes & Suggestions to check the prompt and preview suggested changes before applying them.',
          'Start with a template for character references, storyboards and sound, or use the three-shot outline.',
        ],
        faq: [
          {
            q: 'What references did you use for Night Signal?',
            a: 'I paired one original character design per shot with a description of the setting and action.',
          },
          {
            q: 'Does the reference image need to match the video size?',
            a: 'You can set them separately. The Ref2VA example pipelines set the shorter side of the reference image to 736 or 1024 pixels.',
          },
        ],
      },
      edit: {
        title: 'Editing',
        summary:
          'Trim shots and adjust timing and sound on one timeline. To give the landing more weight, try a hit-stop on the frame where the foot makes contact.',
        groups: [
          {
            title: 'Two Monitors',
            text: 'Mark in and out in the source monitor, then insert or overwrite. The program monitor lifts, extracts and adds markers, and pops out to its own window or full screen.',
          },
          {
            title: 'Right on the Picture',
            text: 'Transform handles let you move, scale and rotate on the program monitor. Turn on proxies when it gets heavy.',
          },
          {
            title: 'Tools',
            text: 'Use J/K/L for playback, I/O to mark a range and Ctrl/⌘+K to cut. Refine the edit with ripple, roll, slip or slide.',
          },
          { title: 'Tracks', text: 'Mute, solo, lock, sync lock and target tracks.' },
          {
            title: 'Effect Controls',
            text: 'Motion, opacity, time, color, masks, camera motion, speed feel, text, audio and fades, all keyframable.',
          },
          {
            title: 'Made for Animation',
            text: 'Hit-stops, animating on twos and impact frames. Speed changes keep the pitch.',
          },
          {
            title: 'Adjustment Layers and Looks',
            text: 'An adjustment layer applies to every clip below it. Look packs bring 6 effects and 5 transitions, plus text animations and title templates.',
          },
          {
            title: 'Captions, Markers, History',
            text: 'Add captions or import and export SRT. History keeps every edit.',
          },
        ],
        faq: [
          {
            q: 'Cut a take into pieces and want it back?',
            a: 'Restore Whole Take puts the pieces back into one clip.',
          },
          {
            q: 'Can an AI agent edit too?',
            a: 'Yes. The timeline is the one edit state, and the agent changes the same timeline you see.',
          },
        ],
      },
      render: {
        title: 'Faster Rendering',
        summary:
          'In 1.2, a custom CUDA kernel speeds up attention during H3 denoising. Studio can also reuse some encoding work across takes.',
        points: [
          'Eligible H3 pipelines using FP8 weights and the PAI eight-step LoRA in approximate mode default to per-head sparse attention. Compiling the kernel requires a local copy of nvcc.',
          'Change just the trial prompt and the running video encoder can reuse cached storyboard frames when the pixels and encoding settings match.',
          'Change just the seed and eligible text encoding results can carry over. Studio still denoises each new take.',
          'Open a job in the render queue to see encoding, denoising and decoding times separately. You can also split a batch across machines.',
        ],
        faq: [
          {
            q: 'Which part ran 1.83× as fast?',
            a: 'We replayed 41 sets of H3 attention inputs from three cases on an RTX 5080. The median speedup over dense attention on matching inputs was 1.83×. A full shot also takes time to load, encode, decode and save.',
          },
          {
            q: 'How long will it take?',
            a: 'Studio estimates the time from past runs. Before a route’s first run, it shows No Estimate Yet.',
          },
        ],
      },
      export: {
        title: 'Export and Upscale',
        summary:
          'Set in and out points around the landing. Export just that section to check sound and movement before exporting the full sequence.',
        points: [
          'MP4 (H.264 + AAC), of the entire sequence or in to out.',
          'Keep the render size or choose 720p or 1080p.',
          'Select High, Standard or Small File (CRF 18, 23 or 28). Advanced controls cover scaling, encoding speed and audio bitrate.',
          'Install the Anime4K pipeline to upscale by 2×. Night Signal keeps the original 1344×768 resolution.',
        ],
        faq: [
          {
            q: 'Can I interpolate frames?',
            a: 'Yes, with a compatible RIFE pipeline installed. Night Signal keeps the original 24 fps.',
          },
        ],
      },
      plugins: {
        title: 'Plugins',
        summary: 'Package the prompt rules and generation settings you use often, then apply them to individual shots.',
        points: [
          'Copy the included depth-staging plugin to make your own rule pack.',
          'Rule packs join Fixes & Suggestions and check the prompt alongside the built-in rules.',
          'Turn rules on and off in the plugin manager or use the Plugins tab in the shot inspector.',
        ],
        faq: [{ q: 'Are plugins safe?', a: 'Plugins can’t run code. They only hold settings and rules.' }],
      },
      image: {
        title: 'Image Studio',
        summary:
          'Draw the takeoff pose, then send the image to Video Studio as the first frame or a character reference.',
        points: [
          'Text to image, image to image (up to 4 reference images) and masks to redo just one part.',
          'Up to 8 images at a time.',
          'Send one to Video Studio in a click, as a reference or the first frame.',
          'Projects are shared between Image Studio and Video Studio.',
        ],
        faq: [
          {
            q: 'Have an image and want its prompt?',
            a: 'Inference Studio turns an image back into a prompt. Video reverse prompting is written but not yet verified.',
          },
        ],
      },
      records: {
        title: 'Compare Runs',
        summary:
          'Look for differences between two renders. To compare speed, start with the same resolution, frame count and model settings.',
        points: [
          'The node graph and timeline show where each step ran and how long it took.',
          'Performance records label missing measurements as Not Measured to distinguish them from a measured zero.',
          'Compare up to 8 records side by side.',
          'Exports can mask sensitive details.',
        ],
        faq: [
          {
            q: 'How long did a shot of Night Signal take?',
            a: 'Across six consecutive 107-frame takes at 1344×768 on one H200, median denoising time was 44.17 seconds. The making-of page lists stage times for all 11 takes.',
          },
        ],
      },
    },
    captures: {
      'shot-workspace':
        'The Shot workspace: shot list, a take in the viewer, the take strip, the prompt and the timeline below.',
      'shot-takes-compare': 'The Shot workspace comparing two takes of one shot side by side.',
      'prompt-suggestions': 'The Shot workspace with the Fixes & Suggestions list open over the prompt.',
      'edit-workspace': 'The Edit workspace: source and program monitors, project panel, tools and timeline.',
      'render-queue': 'The Render workspace: the queue, and one finished run with the video it produced.',
      'export-dialog': 'The Export Video dialog: range, size and quality.',
      'plugin-manager': 'The plugin manager: installed plugins.',
      'image-studio': 'Image Studio: the prompt, reference images and a batch of generated images.',
    },
    spots: {
      'shot-workspace': 'Take strip',
      'prompt-suggestions': 'Fixes & Suggestions',
      'edit-workspace': 'Timeline',
      'export-dialog': 'Range, size, quality',
    },
    videos: {
      'character-to-shot': 'Preview the storyboard to check the order and rhythm of the shots.',
      'pick-take': 'Compare takes of the same shot and choose one for the cut.',
      edit: 'Split a clip with the razor, drop saturation to zero on the first half and play it back to see the cut from black and white to color.',
      export: 'Review the range, size and quality settings. The recording stops before the export runs.',
      'image-studio': 'Review a character image in Image Studio and prepare it as a reference for a shot.',
    },
    video: {
      note: 'Night Signal · v1.2.0 sample project · Silent screen recording',
      playFromStart: 'Play from the Start',
    },
    faqTitle: 'Questions',
    closing: {
      title: 'Seven Shots in 23 Seconds',
      showcase: 'Night Signal Diagrams and Timings',
      about: 'Why I Built It',
    },
  },
};
