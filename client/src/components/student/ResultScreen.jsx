// ResultScreen.jsx — the end of the fourteen years. Two stories, in order: (1)
// how the colony fared (Colony Score + ending tier), (2) the score that matters
// to your teacher — accuracy — then the debrief: the honest timeline, the slavery
// truth named plainly, and why even a jailed Austin at war is the Father of Texas.

import { Art } from '../../services/assets.jsx';

const TIER_CLASS = { top: 'win', mid: 'mid', low: 'low' };

export default function ResultScreen({ state, onPlayAgain }) {
  const end = state.matchEnd;
  const meta = end.meta || state.match?.begin?.meta;
  const you = end.you;
  const ending = you.ending;
  const score = you.score ?? 0;

  return (
    <div className="card result-screen">
      <div className="event-kicker">Texas · 1821–1835</div>
      <h1 className={`result-headline ${TIER_CLASS[ending.key] || 'mid'}`}>{ending.title}</h1>

      <Art name="ending.jpg" alt="Stephen F. Austin, older and changed, speaking to determined Texans by torchlight in 1835" className="result-art" />

      <p className="fall-note">
        This game measured how well you held the <b>middle ground</b> between Mexico
        and the American settlers — and whether you played Austin's long, patient
        game. Ending in a jail and a war was the true history: the middle ground
        vanished, and no one could hold it forever. But Austin's patience was never
        wasted — it bought Texas the years it needed to grow strong enough to stand.
      </p>

      <div className="ending-block mission">
        <p>{ending.text}</p>
      </div>

      <div className="score-block" aria-label="Colony Score">
        <div className="score-head">
          <span className="score-title">🏡 Colony Score</span>
          <span className="score-num">{score}<span className="muted"> / 300</span></span>
        </div>
        <span className="score-bar-track">
          <span className={`score-bar ${TIER_CLASS[ending.key] || 'mid'}`} style={{ width: `${Math.min(100, (score / 300) * 100)}%` }} />
        </span>
        <div className="meter-final-row">
          {Object.entries(you.meters || {}).map(([k, v]) => (
            <span key={k} className="meter-final">{meta?.meters?.[k]?.name || k}: <b>{v}</b></span>
          ))}
        </div>
      </div>

      <div className="accuracy-block">
        <div className="accuracy-number">{you.accuracy}%</div>
        <div>
          <b>Your accuracy — the score your teacher sees.</b>
          <p>
            How well your calls matched what Stephen F. Austin really did — patience,
            loyalty to Mexico, and knowing that war had to be the very last resort.
          </p>
        </div>
      </div>

      <div className="debrief">
        <h3>What really happened</h3>
        <p>{you.debrief}</p>
      </div>

      <div className="btn-col">
        <button className="btn big" onClick={onPlayAgain}>Play the fourteen years again</button>
        <p className="replay-nudge muted">Try new choices — can you hold the middle ground even longer?</p>
      </div>
    </div>
  );
}
