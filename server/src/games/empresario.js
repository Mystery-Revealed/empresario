// empresario.js — Unit 3 game adapter: "Empresario" (SOLO, one class-wide
// group). Everyone plays Stephen F. Austin, 1821–1835. Six chapters × 2 graded
// decisions = 12 graded actions. There is no "pick" and no rival — the whole
// class walks the same fourteen years, so the Teacher Command Center reports ONE
// accuracy group.
//
// THE TEACHING IDEA (spec §1): Austin was the GREAT IN-BETWEENER — a loyal
// Mexican citizen AND the leader of Anglo settlers — and the era's tragedy is
// that the middle ground vanished. Playing his real choices (go to Mexico City,
// screen colonists, keep Mexican law, side AGAINST the Fredonian rebels, petition
// peacefully, counsel patience) teaches TEKS 7.3A's chain of events from the
// inside. This teaches 7.2E (Moses & Stephen F. Austin), 7.2F (settlement
// purposes), and 7.3A (the road to revolution).
//
// THE DESIGN THAT MAKES THIS GAME HONEST (spec §1, §3): accurate play STILL ends
// with Austin jailed in Mexico City and Texas at war. Standing (trust with the
// Mexican government) takes UNAVOIDABLE scripted hits in the late chapters — the
// Law of April 6, 1830; the rising tension of 1832; the 1834 arrest — that good
// play softens but cannot stop. The player watches the middle ground vanish while
// doing everything right. The debrief explains that this is the point: Austin's
// patience was never wasted — it bought Texas twelve years of growth that made
// everything after possible. There is NO early-fail; the meters just fall.
//
// SENSITIVITY (spec §6, Standing Rules 2 & 3): the slavery workarounds are named
// PLAINLY (Chapter 3, decision 2, and the debrief). Austin's colony grew cotton
// with enslaved labor and bent Mexican law to keep it; that truth belongs in the
// record alongside his patience and skill. The game grades KNOWING what Austin
// did; the feedback names the harm and never celebrates it. Tejano allies —
// Erasmo Seguín, who guided the first colonists and championed the colony's law —
// are named, and Tejano vaqueros are shown at work in the colony.
//
// THE ANSWER KEY LIVES HERE, ON THE SERVER (verdicts/effects/feedback). The
// factory ships labels only; the client submits { kind, choiceIndex }.
// Student-facing text is written at a 5th grade reading level.
//
// Every step is a 'decision' — a judgment call. This is a management game with a
// colony-status panel, not a map. ✅ right (+1) · ⚠️ partial (+0.5) · ❌ wrong (0).

import { createStepGame } from './_stepGame.js';

// ---------------------------------------------------------------------------
// Shared board metadata (shipped to clients at match:begin — display info only)
// ---------------------------------------------------------------------------

export const METERS = {
  colony:   { name: 'Colony',   icon: 'colony',   blurb: 'Your families, farms, and cotton gins — the colony itself, growing along the Brazos.' },
  standing: { name: 'Standing', icon: 'standing', blurb: 'Trust with the Mexican government. The middle ground you stand on — and in the late years, it cracks no matter what.' },
  order:    { name: 'Order',    icon: 'order',    blurb: 'Peace inside the colony: fair titles, calm tempers, and neighbors who trust each other.' },
};

// This game has no map, so there are no placed markers. Kept for engine symmetry.
export const MARKERS = {
  colony: { name: 'The colony' },
};

// All three meters begin at 50: a dying father's dream, a new nation to win over,
// and three hundred families who do not exist yet.
const START_METERS = { colony: 50, standing: 50, order: 50 };

// Colony Score = colony + standing + order (max 300).
export function colonyScore(meters) {
  return (meters.colony || 0) + (meters.standing || 0) + (meters.order || 0);
}

// Ending tier from the final Colony Score (spec §3). Tuned so that ACCURATE play
// still reaches "Father of Texas" even though Standing falls in the late game —
// because playing Austin's real choices well IS the win, jail and war and all.
export const ENDINGS = {
  top: { key: 'top', title: 'Father of Texas',
         text: 'You played Austin as Austin played himself — patient, loyal, and tireless. Your three hundred families grew into the beating heart of Texas: farms and gins strung along the Brazos and the Colorado, clean land titles, and courts that held. You kept faith with two peoples at once for twelve long years. And when the middle ground finally vanished, it was history that took it, not any failure of yours. They will call you the Father of Texas — and they will be right. The patience you spent was never wasted. It bought Texas the years it needed to grow strong enough to stand.' },
  mid: { key: 'mid', title: 'The Middle Ground Held Awhile',
         text: 'You held the middle ground for a good while — long enough for the colony to grow and put down deep roots. Some calls cost you, and trust with Mexico frayed faster than it had to. But you kept the peace through hard years, and the colony you built outlasted every mistake. When the storm broke at last, Texas was still standing, thousands strong. In this era, simply lasting long enough was its own kind of victory — and you did.' },
  low: { key: 'low', title: 'The Colony Frays',
         text: 'The colony survived — but barely, and the trust that held it together came apart in your hands. Hot words and hasty choices handed Mexico every reason to fear the Anglos, and the middle ground crumbled early. Austin\'s real gift was patience: the long game, played coolly, even when every nerve screamed to shout back. The families still came, and Texas still grew. But the road to war ran shorter and rougher than it had to. There is another run in you — and a steadier path to walk.' },
};

export function endingFor(score) {
  if (score >= 200) return ENDINGS.top;
  if (score >= 110) return ENDINGS.mid;
  return ENDINGS.low;
}

// The universal debrief: the true chain of events, the honest slavery line, and
// the point of the whole game — the middle ground vanished, but Austin's patience
// bought the twelve years that made Texas possible. Bridges to the Revolution.
export const DEBRIEF =
  'Here is the true story your fourteen years just walked through. In 1820, Moses Austin won permission from Spain to settle three hundred families in Texas — then died in 1821, handing the dream to his son Stephen. Just then, Mexico won its independence from Spain, so the old grant was worthless paper. Stephen spent most of 1822 in Mexico City, learning Spanish and winning the grant all over again under the new nation\'s law. A Tejano leader named Erasmo Seguín guided him and championed the colony\'s law. The "Old Three Hundred" families arrived and spread along the Brazos and Colorado rivers, raising cotton with the help of Tejano vaqueros — and, it must be said plainly, with the forced labor of enslaved people. Mexico was moving to end slavery; Austin bent the law to keep it, because the colony\'s cotton wealth depended on it. His patience and skill were real, and so was this wrong. Both belong in the record. In 1826 a hot-headed empresario named Haden Edwards declared his own little country, the "Republic of Fredonia" — and Austin, loyal to Mexico, sent his own militia to help put it down. That loyalty bought years of trust. But a general named Mier y Terán toured Texas in 1828 and warned that too many Americans were coming, and in 1830 Mexico passed the Law of April 6: no more U.S. immigration, new taxes, more soldiers. Trouble flared at Anahuac; the Texans wrote the Turtle Bayou Resolutions, swearing they were not rebels but loyal citizens of Mexico\'s good Constitution of 1824. The Conventions of 1832 and 1833 petitioned for statehood WITHIN Mexico, and Austin carried the petition to Mexico City himself. Worn down by months of waiting, he wrote one frustrated letter urging Texas to organize a state government without waiting — and it was intercepted. In 1834 Austin was arrested and jailed for over a year, with no trial. He counseled patience even from his cell. He came home in 1835 a changed man, and finally said what he had spent twelve years trying to avoid: "War is our only resource." Within weeks, the first shot rang out at Gonzales. So here is the point of this whole game: even played perfectly, the story ends in a jail and a war — because the middle ground vanished, and no one man could hold it. But Austin\'s patience was never wasted. It bought Texas twelve years to grow from three hundred families into a country strong enough to fight for itself. That is why they call him the Father of Texas — and why the next chapter of Texas history is the Revolution.';

// ===========================================================================
// THE SIX CHAPTERS, 1821–1835. Standing is the thread — and in the late game it
// cracks no matter what. Player-facing text at a 5th grade reading level.
// ===========================================================================

const PHASES = [
  // ---- Chapter 1 — The Inheritance (1821–1822) ----
  {
    title: 'The Inheritance', date: '1821–1822 · a dying dream', image: 'event_mexico.jpg',
    event: 'Your father, Moses Austin, spent his last strength winning permission to settle three hundred families in Texas. Then he died — and the dream is yours now. But the timing could hardly be worse. Just as you inherit the grant, Mexico wins its independence from Spain. The old permission was signed by a Spanish government that no longer exists. It may be worthless paper. To save your father\'s dream, you must win it all over again, from a brand-new nation that does not yet know your name.',
    steps: [
      {
        kind: 'decision',
        prompt: 'The grant is in doubt and Mexico is newly independent. What now?',
        choices: [
          { label: 'Send letters and start settling families now. Time is money.',
            verdict: 'partial', effects: { colony: 5, standing: -10 },
            feedback: 'Settlers on unconfirmed land are just squatters. One legal challenge could void everything. Moving fast without the law behind you is a gamble with your father\'s dream.' },
          { label: 'Ignore Mexico — the land was already promised to us.',
            verdict: 'wrong', effects: { standing: -15 },
            feedback: 'Promised by a Spanish government that no longer exists. This path ends the colony before it starts. In the new Mexico, only the new law counts.' },
          { label: 'Go to Mexico City yourself — a year if it takes that long — and win the grant under the new nation\'s law.',
            verdict: 'right', effects: { standing: 12 },
            feedback: 'Austin spent most of 1822 in the capital, learning Spanish, making friends, and getting the colony law right. Patience was his superpower — and it saved the whole dream.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'The grant is won. Now you choose the "Old Three Hundred." Who do you take?',
        choices: [
          { label: 'Screen hard for steady farming families of good name — the kind who build and stay.',
            verdict: 'right', effects: { colony: 10, order: 5 },
            feedback: 'Austin chose carefully, looking for "industrious, moral" families. Good neighbors make a colony that lasts — and a colony Mexico can trust to keep the peace.' },
          { label: 'Take anyone who can pay the fees. Numbers are strength.',
            verdict: 'partial', effects: { colony: 10, order: -5 },
            feedback: 'The families come, but so does trouble. Take everyone and you take the quarrels, the debts, and the drifters too. Numbers without care cost you order down the road.' },
          { label: 'Recruit adventurers and speculators chasing quick land money.',
            verdict: 'wrong', effects: { order: -15 },
            feedback: 'Land speculators want to flip claims, not raise families. They bring lawsuits and feuds, not farms. A colony of gamblers frays before it grows.' },
        ],
      },
    ],
  },

  // ---- Chapter 2 — The Building Years (1822–1825) ----
  {
    title: 'The Building Years', date: '1822–1825 · along the Brazos', image: 'event_colony.jpg',
    event: 'The Old Three Hundred arrive and spread along the Brazos and Colorado rivers. You are everything at once: empresario, land agent, judge, and militia captain. A Tejano leader named Erasmo Seguín guided your first colonists and helped write the colony\'s law — a real friend to the settlement. Now the daily work of the in-betweener begins: keep faith with Mexico while your American settlers put down roots. It is slow, unglamorous work. It is also the whole game.',
    steps: [
      {
        kind: 'decision',
        prompt: 'The colony is growing fast. What do you spend your days on?',
        choices: [
          { label: 'Rush the surveys so you can settle families faster.',
            verdict: 'partial', effects: { colony: 10, order: -5 },
            feedback: 'Fast settling, messy titles. Two families handed the same creek bottom will feud for years. Do the land right once, or fight about it forever.' },
          { label: 'The hard paperwork: survey every league of land, file clean titles, and hold fair courts.',
            verdict: 'right', effects: { colony: 10, order: 5 },
            feedback: 'Boring — and the reason the colony held together. Austin\'s careful records and fair courts kept the peace at home and kept Mexico\'s trust. A well-run colony is a quiet one.' },
          { label: 'Skip the Mexican rules that slow you down — nobody\'s watching way out here.',
            verdict: 'wrong', effects: { standing: -15 },
            feedback: 'Mexico WAS watching. Ignoring the law you swore to keep is exactly how an empresario loses his grant — and his colony. The in-betweener cannot cut Mexico\'s corners.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'Colonists grumble about Mexican rules — become Catholic, obey Spanish-language law, swear loyalty. What do you tell them?',
        choices: [
          { label: 'Counsel patience: keep Mexican law and the oath you all took, even the parts that chafe.',
            verdict: 'right', effects: { standing: 8, order: 5 },
            feedback: 'Austin told settlers plainly: you chose to become Mexican citizens to get this land, so keep faith. That loyalty bought the colony years of freedom to grow. The faith rule was kept loosely in practice — but never openly defied.' },
          { label: 'Quietly look the other way while settlers ignore the rules they dislike.',
            verdict: 'partial', effects: { colony: 5, standing: -5 },
            feedback: 'In real life the rules were bent — but the more openly settlers flouted Mexican law, the more it chipped at the trust the whole colony lived on. Quiet is safer than loud.' },
          { label: 'Encourage the grumbling — these Mexican rules are beneath free Americans.',
            verdict: 'wrong', effects: { standing: -15, order: -5 },
            feedback: 'This is the talk that painted the colonists as disloyal outsiders. It hands ammunition to everyone in Mexico who already wanted the Anglos gone. The in-betweener\'s job is to cool this, not fan it.' },
        ],
      },
    ],
  },

  // ---- Chapter 3 — Fredonia & the Hardest Truth (1826–1827) ----
  {
    title: 'Fredonia & the Hardest Truth', date: '1826–1827 · loyalty and its cost', image: 'event_fredonia.jpg',
    event: 'Up at Nacogdoches, another empresario named Haden Edwards quarrels with the older Tejano settlers, then does something wild: he declares his own little country, the "Republic of Fredonia," and calls on all Anglos to revolt against Mexico. He wants your colonists to join him. And closer to home sits a harder truth: many of your settlers brought enslaved people to raise the cotton, even as Mexico moves to end slavery. Two tests of who you really are — one about loyalty, one about conscience.',
    steps: [
      {
        kind: 'decision',
        prompt: 'Haden Edwards has declared the Republic of Fredonia. He asks your colony to join the revolt. What do you do?',
        choices: [
          { label: 'Stay neutral — it is not your fight.',
            verdict: 'partial', effects: { standing: -5 },
            feedback: 'Neutral feels safe, but Mexico is watching closely to see whose side the Anglos take. Silence buys far less trust than standing up did. In a crisis, the middle ground has to be earned out loud.' },
          { label: 'Join the Fredonians — Americans should stick together.',
            verdict: 'wrong', effects: { standing: -15, order: -10 },
            feedback: 'This would have branded every colonist a traitor and ended the colony a decade early. Edwards\'s revolt collapsed in weeks. Austin was right to help crush it — patience over pride.' },
          { label: 'Side with Mexico. Send your own militia to help put down Edwards\'s rebellion.',
            verdict: 'right', effects: { standing: 12, order: 5 },
            feedback: 'This is the real, surprising history: Austin sided with Mexico AGAINST a fellow American\'s revolt. It proved his loyalty was no act, and it bought the colony years of hard-won trust. Rebellion in 1826 would have been suicide, and he knew it.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'Mexico is moving to abolish slavery. Your cotton planters demand you protect the forced labor their farms are built on. What do you do?',
        choices: [
          { label: 'Openly defy Mexico: tell the planters to keep their slaves and ignore the law entirely.',
            verdict: 'partial', effects: { colony: 5, standing: -15 },
            feedback: 'Open defiance would have handed Mexico every reason to crush the colony. Austin\'s workaround was quieter — and, it must be said, just as much about protecting slavery. The wrong was the same; only the risk was different.' },
          { label: 'Work the law, not a rebellion: petition for exemptions and use legal loopholes to shield the planters — the maneuver the real Austin used.',
            verdict: 'right', effects: { colony: 10, order: 5 },
            feedback: 'This is the real Austin — and the darkest thread in his story. Rather than break with Mexico OR free the enslaved, he bent the law to keep slavery alive, because the colony\'s cotton money depended on the forced labor of enslaved people. It kept the colony together. It was also a deep wrong, and history names it plainly, right beside his patience and skill.' },
          { label: 'Ignore the whole question and let each planter do as he likes.',
            verdict: 'wrong', effects: { order: -10, standing: -5 },
            feedback: 'Ignoring it invites chaos and gives Mexico an excuse to step in. And it dodges the truth: the colony\'s wealth was built on enslaved people\'s labor, a fact that cannot be wished away by looking the other way.' },
        ],
      },
    ],
  },

  // ---- Chapter 4 — The Law of April 6, 1830 (SCRIPTED STANDING HIT) ----
  {
    title: 'The Door Slams Shut', date: '1830 · the Law of April 6', image: 'event_law.jpg',
    eventEffects: { standing: -15 },
    event: 'A Mexican general named Mier y Terán toured Texas and sent home a warning: too many Americans, too little control. So Mexico answers with the Law of April 6, 1830. It slams the door on new immigration from the United States, piles on customs taxes, and sends soldiers to enforce it. Your colonists are furious. And here is the hard part: this blow lands no matter how well you have played. The storm you have watched on the horizon for years has finally rolled in. Now you must hold the middle ground while it shakes under your feet.',
    steps: [
      {
        kind: 'decision',
        prompt: 'The Law of April 6 has closed the border. Your colony wants to keep growing. What do you do?',
        choices: [
          { label: 'Protest loudly and publicly — but stay within the law.',
            verdict: 'partial', effects: { colony: 5, standing: -5 },
            feedback: 'The anger was real and fair. But shouting only hardened Mexico\'s fears about the Anglos. Austin\'s quieter, patient path won the colony far more than protest did.' },
          { label: 'Petition calmly and obey in public, while quietly winning an exemption for your own colony.',
            verdict: 'right', effects: { standing: 8, colony: 5 },
            feedback: 'Austin worked the system, not against it — and actually won his colony an exemption to keep growing while others could not. Loud anger felt good; patient petitions kept the colony alive and legal.' },
          { label: 'Smuggle new settlers in past the soldiers at the border.',
            verdict: 'wrong', effects: { colony: 10, standing: -15, order: -5 },
            feedback: 'Every smuggled family proved Mier y Terán right — that the Anglos could not be governed. It fed the exact fear that made everything worse. Short-term growth, long-term ruin.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'New customs officers and soldiers arrive at the ports to collect the taxes. Tempers are hot. What do you counsel?',
        choices: [
          { label: 'Let the merchants quietly dodge the customs house.',
            verdict: 'partial', effects: { colony: 5, order: -5 },
            feedback: 'Dodging the customs house was common — and it handed the soldiers every excuse to clamp down harder. Small cheats today, bigger crackdowns tomorrow.' },
          { label: 'Cheer the hotheads who take up arms against the customs soldiers.',
            verdict: 'wrong', effects: { standing: -15, order: -10 },
            feedback: 'Armed clashes at the ports were exactly the "proof" Mexico\'s hardliners wanted. Austin spent years trying to keep hotheads from lighting this fuse too early — because once lit, it could not be put out.' },
          { label: 'Pay the duties under protest and keep careful records to petition against the tax.',
            verdict: 'right', effects: { standing: 8, order: 5 },
            feedback: 'Austin urged colonists to obey the law while fighting it on paper. Keeping the moral high ground kept Mexican moderates on the colony\'s side — and moderates were the colony\'s last, best friends.' },
        ],
      },
    ],
  },

  // ---- Chapter 5 — Anahuac & the Conventions (1832–1833; SCRIPTED HIT) ----
  {
    title: 'The Conventions', date: '1832–1833 · loyal petitions', image: 'event_convention.jpg',
    eventEffects: { standing: -10 },
    event: 'At Anahuac, a hot-tempered commander jails some colonists, and fighting nearly breaks out. Angry Texans gather and pass the Turtle Bayou Resolutions, declaring plainly: we are not rebels — we are loyal to Mexico\'s good Constitution of 1824, and against the dictator Santa Anna who threw it out. The colonists call Conventions in 1832 and 1833 to petition for their rights, including separate statehood WITHIN Mexico. Tension rises another notch no matter what you do. They ask you, Austin, to carry their petition to the capital.',
    steps: [
      {
        kind: 'decision',
        prompt: 'The colonists are angry after Anahuac. How do you channel it?',
        choices: [
          { label: 'Into the Convention: petition peacefully for statehood within Mexico, loyal to the 1824 Constitution.',
            verdict: 'right', effects: { standing: 8, order: 10 },
            feedback: 'This was Austin\'s genius — turn a mob into a petition. The Turtle Bayou Resolutions said it plainly: not rebels, but loyal citizens asking for their rights under Mexico\'s own Constitution. Anger with an address is far stronger than anger with a gun.' },
          { label: 'Let the Conventions demand statehood — but in heated, threatening language.',
            verdict: 'partial', effects: { colony: 5, standing: -10 },
            feedback: 'The goal was right; the tone was wrong. Threats let Mexico read a lawful petition as the first step to revolt. Austin knew the words mattered as much as the ask.' },
          { label: 'Call for the colonists to break away from Mexico right now.',
            verdict: 'wrong', effects: { standing: -15, order: -10 },
            feedback: 'In 1833 this was far too soon and far too rash. Austin still believed the middle ground could hold — and most colonists agreed. A premature break would have split Texas and doomed it.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'The statehood petition is ready. Someone must take it to Mexico City. What do you do?',
        choices: [
          { label: 'After months of waiting with no answer, write home urging Texas to organize a state government without waiting.',
            verdict: 'partial', effects: { colony: 5, standing: -10 },
            feedback: 'Austin, worn down by the long silence, really did write this letter in 1833 — and it was intercepted and used to arrest him. Understandable, human, and costly. Even his patience had limits.' },
          { label: 'Give up on Mexico entirely and tell Texas to prepare to fight.',
            verdict: 'wrong', effects: { standing: -15, order: -10 },
            feedback: 'In 1833 the colonists were not ready and the moment was not right. Austin\'s whole gift was timing — knowing that war, if it came, had to be the LAST resort, not the first move.' },
          { label: 'Carry the petition to Mexico City yourself and argue it in person — long road, real risk, and all.',
            verdict: 'right', effects: { standing: 8, colony: 5 },
            feedback: 'Austin went himself, as he always did, to make the colony\'s case face to face. Nobody could speak for Texas like the man who built it. It was the right call — even though it led him into a trap.' },
        ],
      },
    ],
  },

  // ---- Chapter 6 — The Arrest & the Turn (1834–1835; SCRIPTED HIT) ----
  {
    title: 'The Arrest & the Turn', date: '1834–1835 · a cell, then a war', image: 'event_cell.jpg',
    eventEffects: { standing: -20 },
    event: 'On his way home, Austin is arrested and dragged back to Mexico City. He sits in prison for over a year — much of it in a dark stone cell, with no trial and no charge that will hold. This is the sharpest blow of all, and it falls no matter how loyal you have been: the middle ground you spent twelve years defending is nearly gone. From behind bars, the great in-betweener must decide what to tell the Texas he can no longer see.',
    steps: [
      {
        kind: 'decision',
        prompt: 'You are jailed without trial, and Texas is boiling. What do you send home?',
        choices: [
          { label: 'Calm letters, urging Texas to stay peaceful and patient a little longer.',
            verdict: 'right', effects: { order: 10, standing: 5 },
            feedback: 'Even jailed without trial, Austin told Texans to keep the peace. He still hoped the middle ground could hold — and his steady word from prison bought a little more time and cooled a few tempers.' },
          { label: 'Nothing — wait quietly for release and say no more.',
            verdict: 'partial', effects: { order: -5 },
            feedback: 'Silence was safe for Austin, but Texas was near to boiling over. A steady word from its most trusted man might have cooled tempers. He chose to send one — and it mattered.' },
          { label: 'Smuggle out letters calling for immediate revolt.',
            verdict: 'wrong', effects: { standing: -15, order: -15 },
            feedback: 'A call to arms from his cell would have kept Austin jailed for good and branded all of Texas as traitors. Even now — even here — he counseled patience. That was the discipline that made him trusted.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'Freed at last, you come home in 1835 to a Texas on the brink. What do you tell them?',
        choices: [
          { label: 'Stay silent about war, and keep hoping Mexico will soften.',
            verdict: 'partial', effects: { colony: 5, order: -5 },
            feedback: 'Austin had hoped for exactly this for twelve years. By 1835 the hope was gone, and pretending otherwise only left Texas unready for the storm already breaking over it.' },
          { label: 'The hard truth you have finally reached, spoken to unite them: "War is our only resource."',
            verdict: 'right', effects: { colony: 10, order: 10 },
            feedback: 'The great in-betweener finally said it. After twelve years of patience, even Austin saw the middle ground was gone. But he said it only when it was truly the LAST resort — and that timing united Texas instead of splitting it. Gonzales, the first shot, came within weeks.' },
          { label: 'Rush ahead of everyone and demand a fight before Texas is ready or united.',
            verdict: 'wrong', effects: { order: -15, standing: -10 },
            feedback: 'Austin\'s gift was timing and unity — bringing Texas together only when war truly was the last resort. A reckless, early, solo call would have split the colonists and doomed the whole cause.' },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Assemble the single class-wide role into a one-variant game. One side, no
// rival — so the Command Center reports ONE class accuracy group (spec §1).
// ---------------------------------------------------------------------------

export const VARIANTS = {
  colony: {
    name: "Austin's Colony",
    sub: 'Stephen F. Austin, the great in-betweener · 1821–1835',
    phases: PHASES,
    waypoints: [], // no map: the colony-status panel tells the story instead
  },
};

export { PHASES };

export default createStepGame({
  id: 'empresario',
  title: 'Empresario',
  meters: METERS,
  markers: MARKERS,
  startMeters: () => ({ ...START_METERS }),
  scoreMeters: colonyScore,
  endingFor,
  debrief: DEBRIEF,
  variants: VARIANTS,
  // No failCheck / failEnding: accurate play still ends in jail and war. The
  // meters just fall; there is no early game-over. That is the whole point.
});
