import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { type Copy, useCopy, useLocale } from '../../i18n/locale.tsx';
import { pagePath } from '../../site/config.ts';

interface Direction {
  title: string;
  steps: readonly [string, string, string];
  before: string;
  after: string;
  demo: string;
  options: readonly [string, string, string];
  cue: readonly [string, string, string];
  caption: string;
  tour: string;
}
const copy: Copy<Direction> = {
  'zh-hant': {
    title: '她先回頭，還是鐘先響？',
    steps: [
      '先排走位。把上一鏡的站位帶進反打機位，檢查兩人有沒有突然換邊。',
      '再試拍。在相容的 H3 有聲試拍流程，用彩色分鏡引導 22、39 或 56 格的動作，也可以只指定首尾。',
      '挑出她回頭的那一格，鎖定在短版原畫的新位置。原始影片和聲音都保留。',
    ],
    before: '原片 · 39 格',
    after: '短版原畫 · 31 格',
    demo: '回頭的姿勢要放在哪一格？',
    options: ['早四格', '早兩格', '維持原位'],
    cue: [
      '鐘聲在 F18。她先回頭，兩格後鐘才響。',
      '鐘聲在 F18。她在鐘響的同一格回頭。',
      '鐘聲在 F18。鐘響兩格後，她才回頭。',
    ],
    caption: '時間軸示意 · 格號從 0 起算，每秒 24 格',
    tour: '看 1.2 操作導覽',
  },
  ja: {
    title: '振り向くタイミングを、コマ単位で。',
    steps: [
      '前のカットの立ち位置を引き継いで、切り返しても二人の左右が入れ替わらないか確認します。',
      '対応する H3 の音声付きテスト撮影では、22、39、56 コマから選択。カラー絵コンテで動きを導くか、最初と最後だけを指定できます。',
      '振り向いたポーズを選び、短縮版の原画で表示するコマを指定します。元の映像と音は残ります。',
    ],
    before: '元の映像 · 39 コマ',
    after: '短縮版の原画 · 31 コマ',
    demo: 'どのコマで振り向く？',
    options: ['4 コマ早く', '2 コマ早く', 'そのまま'],
    cue: [
      'ベルは F18。振り向いて 2 コマ後に鳴ります。',
      'ベルは F18。鳴るのと同時に振り向きます。',
      'ベルは F18。鳴って 2 コマ後に振り向きます。',
    ],
    caption: 'タイミングの例 · 0 コマ始まり、24 fps',
    tour: '1.2 の操作ガイドへ',
  },
  en: {
    title: 'Four frames can change a glance.',
    steps: [
      'Carry the positions from the previous shot into a reverse angle. Check who ends up on which side of the frame.',
      'Try 22, 39 or 56 frames with sound on a compatible H3 pipeline. Guide the motion with a color storyboard or use just the first and last frames.',
      'Choose the pose where she turns. Pin it to a frame in the shorter drawing sequence. The original video and audio stay intact.',
    ],
    before: 'Source · 39 frames',
    after: 'Short cut · 31 frames',
    demo: 'When should she turn?',
    options: ['4 frames early', '2 frames early', 'Same timing'],
    cue: [
      'The bell rings at F18, two frames after she turns.',
      'At F18, she turns just as the bell rings.',
      'The bell rings at F18. Two frames later, she turns.',
    ],
    caption: 'Timing example · Frames start at 0 at 24 fps',
    tour: 'Tour Studio 1.2',
  },
};
const options = [16, 18, 20] as const;

function FrameTrack({ title, frames, pose }: { title: string; frames: number; pose: number }) {
  return (
    <div className="pose-track">
      <div>
        {title}
        <b>F{pose}</b>
      </div>
      <div className="pose-ruler" aria-hidden="true">
        <div style={{ width: String((100 * frames) / 39) + '%' }} />
        <i style={{ left: String((100 * pose) / 39) + '%' }} />
      </div>
    </div>
  );
}

export function Directing() {
  const t = useCopy(copy);
  const locale = useLocale();
  const [choice, setChoice] = useState(0);
  const pose = options[choice] ?? 16;
  return (
    <section className="directing site-container" id="direction" aria-labelledby="direction-title">
      <div>
        <p className="eyebrow text-brand-cyan">PHASYN 1.2 · 24 FPS</p>
        <h2 id="direction-title">{t.title}</h2>
        <ol>
          {t.steps.map((s, i) => (
            <li key={s}>
              <span>0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <a href={pagePath(locale, 'tour')}>
          {t.tour} <ArrowRight size={18} aria-hidden />
        </a>
      </div>
      <figure className="director-timeline">
        <h3>{t.demo}</h3>
        <div aria-live="polite">
          <FrameTrack title={t.before} frames={39} pose={20} />
          <FrameTrack title={t.after} frames={31} pose={pose} />
          <p className="pose-cue">{t.cue[choice]}</p>
        </div>
        <div className="pose-actions">
          {options.map((o, i) => (
            <button
              type="button"
              key={o}
              aria-pressed={o === pose}
              onClick={() => {
                setChoice(i);
              }}
            >
              {t.options[i]}
            </button>
          ))}
        </div>
        <figcaption>{t.caption}</figcaption>
      </figure>
    </section>
  );
}
