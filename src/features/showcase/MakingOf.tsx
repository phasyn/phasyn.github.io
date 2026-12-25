import { ArrowDown, Download } from 'lucide-react';
import { useState } from 'react';
import { useLocale, type Copy } from '../../i18n/locale.tsx';
import { WORKS } from '../../site/works.gen.ts';
import './making.css';

const runs = __SIGNAL_RUNS__;
type Run = (typeof runs)[number];
const cuts = runs.filter((r) => r.shot !== null).sort((a, b) => a.timeline_in - b.timeline_in);
const steps = Array.from({ length: 8 }, (_, i) => i + 1);
const layers = Array.from({ length: 50 }, (_, i) => i);
const base = 'https://huggingface.co/MiniMaxAI/MiniMax-H3/';
const revision = '42ed227ee7df40d41602854ae760620d6eb651fe';
const pipeline = '/data/night-signal-pipeline.svg';
const assets = [
  { name: 'SVG', url: pipeline },
  { name: 'CSV', url: '/data/night-signal.csv' },
  { name: 'JSON', url: '/data/night-signal.json' },
];

function useStudyText() {
  const locale = useLocale();
  return (zh: string, ja: string, en: string) => {
    const copy: Copy<string> = { 'zh-hant': zh, ja, en };
    return copy[locale];
  };
}

export function MakingOf({ withFilm }: { withFilm: boolean }) {
  const t = useStudyText();
  const Heading = withFilm ? 'h2' : 'h1';
  return (
    <article className="signal-study site-container">
      <header className="signal-cover">
        <div>
          <p className="eyebrow">Phasyn Studio v1.2.0 ・ Ref2VA</p>
          <Heading>{t('雪夜信號', '雪夜のシグナル', 'Night Signal')}</Heading>
          <p>
            {t(
              '從月台的鐘聲到雪峰上的極光，七張角色圖變成一部 23 秒的短片。用一張 H200 生成 11 次，每次讓 H3 一起做出畫面和現場聲，再挑出七段剪成 552 格。',
              '駅の鐘から雪山のオーロラまで、7 枚のキャラクター画を 23 秒の短編に。H200 1 基で H3 を使い、映像と環境音を同時に 11 テイク生成。7 カットを選んで 552 フレームにまとめました。',
              'From the station bell to the northern lights, seven character designs became a 23-second short. On one H200, H3 generated picture and sound together for 11 takes. Seven made the 552-frame cut.',
            )}
          </p>
          <div className="signal-links">
            <a href="#pipeline">
              {t('看架構圖', '構成図を見る', 'Explore the pipeline')} <ArrowDown size={16} />
            </a>
            {assets.map((a) => (
              <a key={a.name} download href={a.url}>
                <Download size={15} />
                {a.name}
              </a>
            ))}
          </div>
        </div>
        <figure>
          <img
            src="/images/night-signal.svg"
            width="1600"
            height="900"
            alt={t(
              '極光下，一列紅色夜車穿越雪谷。',
              'オーロラの下、雪の谷を渡る赤い夜行列車。',
              'A red night train crosses a snowy valley under the aurora.',
            )}
          />
          <figcaption>
            {t('原創概念插畫', 'オリジナルコンセプト画', 'Original concept illustration')}
            {withFilm ? null : (
              <>
                {' '}
                ·{' '}
                <a href={base + 'blob/' + revision + '/LICENSE'}>
                  {t(
                    'H3 授權限制影片公開播放的地區',
                    'H3 の許諾地域により映像の公開を制限',
                    'Film availability is restricted by the H3 license',
                  )}
                </a>
              </>
            )}
          </figcaption>
        </figure>
      </header>
      <section id="pipeline">
        <p className="eyebrow">01 / Ref2VA</p>
        <h2>{t('同一個動作，兩條音畫軌', 'ひとつの動きから映像と音声へ', 'One action, two tracks')}</h2>
        <a className="signal-diagram" href={pipeline}>
          <img
            width="1320"
            height="552"
            src={pipeline}
            alt={t(
              '提示詞與角色圖經過編碼，送入載有 PAI LoRA 的 H3 Transformer，分別解碼成影像和聲音，再合成短片。',
              '指示文と参照画を符号化し、PAI LoRA を適用した H3 Transformer で処理。映像と音声を別々に復号して編集します。',
              'The prompt and character reference condition an H3 transformer with the PAI LoRA. Separate decoders feed the picture and sound tracks into the edit.',
            )}
          />
        </a>
        <div className="signal-notes">
          <div>
            <h3>
              <a href={base + 'tree/' + revision + '/Ref2VA'}>MiniMax H3 · Ref2VA ↗</a>
            </h3>
            <p>
              {t(
                '每次用一張短邊 1,024 px 的角色圖。Qwen3-VL 讀圖和提示詞，長度上限 32,768 tokens。影像 VAE 另把角色圖壓成視覺特徵。沒有輸入參考音檔。',
                '各テイクに短辺 1,024 px の参照画が 1 枚。Qwen3-VL が画像と指示文を最大 32,768 トークンで読み、映像 VAE が視覚特徴も抽出。参照音声は使っていません。',
                'Each take uses one design, 1,024 px on the short side. Qwen3-VL reads the image and prompt with a 32,768-token limit. A video VAE also encodes visual features. There is no audio reference.',
              )}
            </p>
          </div>
          <div>
            <h3>
              <a href="https://huggingface.co/alibaba-pai/MiniMax-H3-Acc-LoRAs/tree/335001fb9e5455d68a0caa18ec2e319072150328">
                PAI · Ref2VA Acc 8Step ↗
              </a>
            </h3>
            <p>
              {t(
                '加速 LoRA 動態套用在 208 個線性層，rank 64、alpha 64、倍率 1.0。PDD 將 32 個排程區間每四個合為一次更新，實際呼叫 Transformer 八次。',
                '高速化 LoRA を 208 個の線形層に動的に適用。rank 64、alpha 64、倍率 1.0。PDD は 32 区間を 4 つずつまとめ、Transformer を 8 回呼び出します。',
                'The acceleration LoRA applies dynamically to 208 linear layers at rank 64, alpha 64 and scale 1.0. PDD groups the 32 schedule intervals in fours for eight transformer evaluations.',
              )}
            </p>
          </div>
          <div>
            <h3>
              <a href="https://github.com/phasyn/phasyn-studio/blob/v1.2.0/examples/components/dit-ref2va-fp8-pai8.json">
                Studio · h3_euler ↗
              </a>
            </h3>
            <p>
              {t(
                '用兩條噪聲排程控制更新步距，影像 shift 設 12，聲音設 3。50 層 DiT 採用 FP8 E4M3 權重，保留 adaln_proj 原精度。連結是基礎預設，實際參數見 JSON。',
                '映像は shift 12、音声は 3 でそれぞれの更新間隔を調整。50 層の DiT の重みは adaln_proj を除き FP8 E4M3。リンクは基本設定で、使用値は JSON に収録しています。',
                'Video shift 12 and audio shift 3 space the updates on separate noise schedules. The 50-layer DiT uses FP8 E4M3 weights except for adaln_proj. The link opens the base preset. The JSON lists the settings used here.',
              )}
            </p>
          </div>
        </div>
      </section>
      <KernelStudy />
      <section className="signal-split">
        <div>
          <p className="eyebrow">02 / H200 · Attention</p>
          <h2>{t('八步裡，哪幾層用稀疏運算？', '8 ステップのどこで疎な計算を使うか', 'Where sparsity kicks in')}</h2>
          <p>
            {t(
              '前兩步的 50 層都算完整注意力。後六步只保留第 0 層做完整運算，其餘改用 BF16 稀疏運算，每塊 64。每次共 400 次呼叫，稀疏佔 73.5%。11 次生成全部啟用自研核心，沒有回退。這個占比只表示呼叫次數。',
              '最初の 2 ステップは全 50 層で密に計算。残りは第 0 層だけ密なまま、他はタイル幅 64 の BF16 疎演算へ。全 400 回のうち 73.5% が疎演算です。11 テイクすべてで独自カーネルを使い、フォールバックはありませんでした。',
              'All 50 layers use dense attention for the first two steps. Only layer 0 stays dense for the next six. The rest use BF16 sparse attention with a tile size of 64. Sparse calls account for 73.5% of 400 calls per take. All 11 takes used the native kernel without a fallback.',
            )}
          </p>
        </div>
        <figure className="signal-box">
          <div className="signal-legend">
            <span>SDPA · 106</span>
            <span>Native sparse · 294</span>
          </div>
          <div aria-hidden="true" className="signal-grid">
            {steps.map((step) => (
              <div key={step}>
                <b>{step}</b>
                {layers.map((layer) => (
                  <i key={layer} className={step <= 2 || layer === 0 ? 'dense' : ''} />
                ))}
              </div>
            ))}
          </div>
          <figcaption>
            {t(
              '每列一步，每格一層，由左至右為第 0 至 49 層。',
              '各行は 1 ステップ、左から第 0〜49 層。',
              'One row per step. Each cell is one layer, from 0 to 49.',
            )}
          </figcaption>
        </figure>
      </section>
      <Measurements />
    </article>
  );
}

function Measurements() {
  const t = useStudyText();
  const locale = useLocale();
  const [active, setActive] = useState('R09');
  const selected = runs.find((r) => r.id === active);
  const title = (r: Run) =>
    WORKS.find((w) => w.slug === 'night-' + String(r.shot))?.title[locale] ?? t('未採用', '未使用', 'Unused take');
  const stages = [
    ['te_s', t('文字與圖像條件', '指示文と画像の処理', 'Prompt & image')],
    ['venc_s', t('參考圖編碼', '参照画の符号化', 'Reference encoding')],
    ['dit_s', t('音畫共同去噪', '映像と音声のノイズ除去', 'Joint denoising')],
    ['video_s', t('影像解碼與壓製', '映像の復号と圧縮', 'Decode & encode video')],
    ['audio_s', t('聲音解碼與輸出', '音声の復号と出力', 'Decode & save audio')],
  ] as const;
  return (
    <>
      <section id="timings">
        <p className="eyebrow">03 / NVIDIA H200 × 1</p>
        <h2>
          {t('生成 107 格，時間花在哪裡？', '107 フレームの生成にかかった時間', 'Where the time went for 107 frames')}
        </h2>
        <p>
          {t(
            '《雪夜信號》使用另一張卡 H200，沒有做密集對照。在 1,344 × 768、每秒 24 格的設定下，連續六次去噪的中位數為 44.17 秒。把其他批次也算進來，11 次的中位數為 44.53 秒。選一列，查看該次生成的五個階段。',
            'この作品は別の GPU、H200 で制作し、密な計算との比較は行っていません。1,344 × 768、24 fps で連続 6 回のノイズ除去時間の中央値は 44.17 秒。別バッチを含む全 11 回では 44.53 秒です。行を選ぶと 5 工程の内訳を確認できます。',
            'Night Signal ran on a different GPU, an H200, without a dense control. At 1,344 × 768 and 24 fps, median denoising took 44.17 seconds over six consecutive runs and 44.53 seconds across all 11. Select a row to inspect the five stages.',
          )}
        </p>
        <div className="signal-charts">
          <div className="signal-box">
            <h3>
              {t('各次去噪時間', '各テイクのノイズ除去時間', 'Denoising by take')} <small>DiT · 0–90 s</small>
            </h3>
            {runs.map((r) => (
              <button
                key={r.id}
                className="signal-row"
                type="button"
                onClick={() => {
                  setActive(r.id);
                }}
                aria-pressed={active === r.id}
              >
                <b>{r.id}</b>
                <span>{title(r)}</span>
                <span className="signal-track">
                  <i style={{ width: String((r.dit_s / 90) * 100) + '%' }} />
                </span>
                <b>{r.dit_s.toFixed(2)} s</b>
              </button>
            ))}
            <p className="signal-small">
              {t(
                'R01–R06 為同一批連續生成，包含載入後的第一次執行。',
                'R01〜R06 はロード直後の初回を含む連続 6 回です。',
                'R01–R06 form one consecutive batch, including its first call after loading.',
              )}
            </p>
          </div>
          {selected ? (
            <div className="signal-box signal-stages" aria-live="polite">
              <h3>
                {selected.id} · {title(selected)} <small>Seed {selected.seed}</small>
              </h3>
              {stages.map(([key, label]) => (
                <div key={key} className="signal-stage">
                  <span>{label}</span>
                  <b>{selected[key].toFixed(3)} s</b>
                  <div className="signal-track">
                    <i style={{ width: String((selected[key] / 120) * 100) + '%' }} />
                  </div>
                </div>
              ))}
              <p className="signal-small">{t('各階段量尺', '各工程の目盛り', 'Stage scale')} · 0–120 s</p>
              <p className="signal-cut">
                {selected.shot === null ? (
                  t(
                    '保留完整測量，未剪入成片。',
                    '計測値のみ記録。完成版では未使用です。',
                    'Measured in full and left out of the edit.',
                  )
                ) : (
                  <>
                    {t('取用原始格', '元フレーム', 'Source frames')} {selected.source_in}–
                    {selected.source_out_exclusive - 1} → {t('成片起點', '開始位置', 'Edit start')}{' '}
                    {selected.timeline_in} · {selected.frames_used} f
                  </>
                )}
              </p>
            </div>
          ) : null}
        </div>
        <p className="signal-small">
          {t(
            '計時涵蓋每次元件呼叫與結果寫入，不含事前載入模型。去噪時間只計算 DiT。不同批次會共用同一張卡並重疊執行，五項時間不能相加當作總工時。',
            '各工程は呼び出しから結果の保存までを計測し、モデルの事前ロードを除きます。ノイズ除去は DiT のみ。別バッチが同じ GPU で並行するため、5 項目の合計は総所要時間を示しません。',
            'Stage timers cover the component call and output handling, excluding prior model loading. Denoising covers only the DiT stage. Batches overlapped on the same GPU, so the stage times cannot be added to estimate production time.',
          )}
        </p>
      </section>
      <section id="cut">
        <p className="eyebrow">04 / Timeline v2</p>
        <h2>{t('把七個鏡頭剪成 23 秒', '7 カットを 23 秒に編集', 'Seven shots in 23 seconds')}</h2>
        <p>
          {t(
            '每格從 0 起算，片段寬度代表取用長度。點一下鏡頭，回看對應的生成資料。',
            'フレーム番号は 0 始まり。幅は採用した尺に比例します。カットを選ぶと生成データに戻ります。',
            'Frames start at zero. Each segment is proportional to its duration. Select a shot to revisit its measurements.',
          )}
        </p>
        <div className="signal-timeline">
          {cuts.map((r) => (
            <a
              key={r.id}
              href="#timings"
              onClick={() => {
                setActive(r.id);
              }}
              style={{ flexGrow: r.frames_used, flexBasis: 0 }}
              aria-current={active === r.id ? 'true' : undefined}
            >
              <small>{r.id}</small>
              <strong>{title(r)}</strong>
              <span>{r.frames_used} f</span>
            </a>
          ))}
        </div>
        <div className="signal-notes">
          <div>
            <h3>1344 × 768 · 24 fps</h3>
            <p>
              {t(
                '保留原始 552 格，不補格。以 libx264 壓製成 H.264，CRF 13、veryfast、yuv420p，色彩空間為 BT.709。',
                '補間せず元の 552 フレームを使用。libx264 で H.264 に圧縮。CRF 13、veryfast、yuv420p、BT.709 で出力しました。',
                'All 552 frames come from the original takes, without interpolation. The H.264 export uses libx264 at CRF 13 with the veryfast preset, yuv420p and BT.709.',
              )}
            </p>
          </div>
          <div>
            <h3>32 kHz → 48 kHz</h3>
            <p>
              {t(
                '現場聲來自 H3 的 32 kHz 浮點雙聲道 WAV。剪輯後以 48 kHz AAC-LC、224 kb/s 輸出，實測 −22.64 LUFS、真峰值 −4.82 dBTP。',
                '環境音は H3 の 32 kHz 浮動小数点ステレオ WAV。編集後は 48 kHz AAC-LC、224 kb/s に。実測で −22.64 LUFS、トゥルーピーク −4.82 dBTP です。',
                'H3 produced ambient sound as 32 kHz floating-point stereo WAV. The 48 kHz AAC-LC mix targets 224 kb/s and measured −22.64 LUFS with a true peak of −4.82 dBTP.',
              )}
            </p>
          </div>
          <div>
            <h3>{t('CPU 匯出', 'CPU 書き出し', 'CPU export')} · 4.50 s</h3>
            <p>
              {t(
                '音軌混好後，匯出一次花了 4.50 秒。連同準備和驗證共 7.60 秒。本機 Chrome 正常速度試播一次，播放 552 格，掉格數為 0。',
                '音声ミックス後の書き出し 1 回に 4.50 秒、準備と検証を含めて 7.60 秒。ローカルの Chrome で等速再生を 1 回確認。552 フレーム中、コマ落ちは 0 でした。',
                'One export with a prepared mix took 4.50 seconds, or 7.60 seconds including setup and verification. One local Chrome playback at normal speed reported zero dropped frames out of 552.',
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function KernelStudy() {
  const locale = useLocale();
  const t = useStudyText();
  const chart = t('/data/attention-1.2.zh-Hant.svg', '/data/attention-1.2.ja.svg', '/data/attention-1.2.svg');
  return (
    <section id="attention" className="kernel-study" lang={locale}>
      <p className="eyebrow">Studio 1.2 / CUDA · RTX 5080</p>
      <h2>
        {t(
          '我們重寫了 H3 的注意力核心。',
          'H3 のアテンションを独自の CUDA カーネルで。',
          'We wrote a CUDA kernel for H3 attention.',
        )}
      </h2>
      <p>
        {t(
          '畫面中哪些地方值得細算？Phasyn 讓每個注意力頭自己選。核心把影像切成區塊，挑出和當前內容最相關的區塊精算，其他區塊用加權摘要保留資訊。文字、聲音與參考素材的查詢仍使用完整注意力。',
          'どの部分を詳しく計算するかをヘッドごとに選びます。映像をブロックに分け、関連の強い部分を精密に計算し、残りも重み付きの要約として残します。テキスト、音声、参照素材からのクエリは引き続き全体を参照します。',
          'Each attention head picks which parts of the picture to compute in full. Our kernel ranks video blocks by content and uses weighted summaries for the rest. Text, audio and reference queries still attend to every valid key.',
        )}
      </p>
      <div className="kernel-compare">
        <a href={chart}>
          <img
            src={chart}
            width="1360"
            height="650"
            alt={t(
              'RTX 5080 逐組速度比中位數 1.83 倍。密集運算耗時中位數 54.44 毫秒，自研稀疏運算 29.76 毫秒。',
              'RTX 5080 で速度比の中央値は 1.83 倍。処理時間の中央値は密な計算で 54.44 ms、独自の疎演算で 29.76 ms。',
              'RTX 5080 median speedup 1.83×. Median time was 54.44 ms for dense attention and 29.76 ms for native sparse attention.',
            )}
          />
        </a>
        <div>
          <h3>{t('同一份輸入，跑兩種算法', '同じ入力で 2 方式を比較', 'Same input, two kernels')}</h3>
          <p>
            {t(
              '用 Flash SDPA 做密集對照。41 組重測全都更快，逐組耗時降幅的中位數是 45.38%。只量單層八個頭的注意力，整個鏡頭還要算上載入、編碼、其他去噪運算與解碼。',
              '密な Flash SDPA と比べ、再計測した 41 組すべてで高速化。各組の時間短縮率の中央値は 45.38% です。対象は 1 層の 8 ヘッドのみ。ロード、符号化、ほかのノイズ除去処理、復号は含みません。',
              'Against dense Flash SDPA, all 41 sets ran faster in the repeat test. Median time saved per pair was 45.38%. We measured eight heads in one layer. Loading, encoding, the rest of denoising and decoding take additional time.',
            )}
          </p>
          <div className="signal-links">
            <a download href="/data/attention-1.2-replay.csv">
              <Download size={16} /> {t('重測 CSV', '再計測 CSV', 'Retest CSV')}
            </a>
            <a download href="/data/attention-1.2.csv">
              <Download size={16} /> {t('首次 CSV', '初回 CSV', 'First CSV')}
            </a>
          </div>
        </div>
      </div>
      <details>
        <summary>
          {t(
            '檢視測量方法、輸出誤差與啟用條件',
            '計測方法・出力誤差・利用条件',
            'Method, output error and kernel selection',
          )}
        </summary>
        <p>
          {t(
            '兩輪都從相同三個校準案例取出 41 組 BF16 輸入。每組先暖機一次，兩個核心交替各量三次。先用密集耗時中位數除以稀疏中位數，再取 41 組速度比的中位數。圖上每一點代表一組，三種顏色分別代表 A、B、C 案例。',
            '両回とも調整に使用した 3 例から同じ BF16 入力を 41 組抽出。各組を 1 回暖機し、両方式を交互に 3 回ずつ計測しました。密な計算の時間中央値を疎演算の中央値で割り、41 組の比の中央値を算出。各点は 1 組で、色は事例 A、B、C を示します。',
            'Both tests replayed the same 41 BF16 inputs from three calibration cases. After one warm-up per set we alternated the kernels for three timed pairs. We divided the dense median by the sparse median for each set, then took the median of all 41 ratios. Each dot is a set, colored by case A, B or C.',
          )}
        </p>
        <p>
          {t(
            '首次用 PyTorch 2.14.1、CUDA 13.0，耗時中位數 53.94 → 30.05 ms，逐組中位加速 1.80 倍。以 PyTorch 2.15.0、CUDA 13.4 重測，分別為 54.44 → 29.76 ms、1.83 倍。兩次環境不同，只比較同一輪裡的兩種算法。',
            '初回は PyTorch 2.14.1、CUDA 13.0 で 53.94 → 30.05 ms、速度比中央値 1.80 倍。再計測は PyTorch 2.15.0、CUDA 13.4 で 54.44 → 29.76 ms、1.83 倍。環境が異なるため、同じ回の中で 2 方式を比較します。',
            'First test with PyTorch 2.14.1 and CUDA 13.0, 53.94 → 30.05 ms and 1.80×. Retest with PyTorch 2.15.0 and CUDA 13.4, 54.44 → 29.76 ms and 1.83×. Compare kernels within each test because the environments differ.',
          )}
        </p>
        <p>
          {t(
            '相較於密集結果，影像張量最大相對 L2 誤差 4.56%，其他有效列 0.13%。這是中間數值的差異，無法換算成畫質分數。相容的 FP8、PAI 八步近似模式會自動選用內建核心，需有 nvcc。設 ext_attn=false 可做密集對照。',
            '密な計算に対する最大相対 L2 誤差は映像のテンソルで 4.56%、他の有効行で 0.13%。中間値の差から画質は判定できません。対応する FP8、PAI 8 ステップの近似モードでは自動で選択され、nvcc が必要です。密な計算の指定は ext_attn=false です。',
            'Maximum relative L2 error against dense output was 4.56% on video tensors and 0.13% on other valid rows. These intermediate errors do not measure picture quality. Compatible FP8 PAI eight-step runs in approximate mode select the kernel automatically and require nvcc. Use ext_attn=false for the dense control.',
          )}
        </p>
        <a href="https://github.com/phasyn/phasyn-studio/tree/v1.2.0/runtimes/h3/src/phasyn_h3/recipe/runtime/native_sparse">
          {t('讀 CUDA 核心原始碼', 'CUDA カーネルのソース', 'Read the CUDA source')} ↗
        </a>
      </details>
    </section>
  );
}
