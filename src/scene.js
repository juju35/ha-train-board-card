// ---------------------------------------------------------------------------
// The illustration: a station at the right of the banner, 230 × 80 (x 200 to 430), standing on the track strip and fading
// in after the text: hills, the brick station with its clock tower and its glass canopy, a departures board in the status'
// colour, the catenary and a generic train.
// Drawn in the card's own colours (no operator livery, no logo, no external picture). No ids, so that two cards on a page
// never share one.
// ---------------------------------------------------------------------------

// Sky positions of the stars (night).
const TB_STARS = [[212, 8], [222, 30], [252, 6], [262, 30], [292, 12], [306, 22], [318, 6], [398, 8], [412, 20], [424, 6]];

// The banner picture. `status`: the class of the header's status (its --c colours the board).
const tbSceneSvg = (night, status = "") => {
  const k = (day, dark) => (night ? dark : day);
  const stars = night ? TB_STARS.map(([x, y], i) => `<circle class="tb-star${i % 3 ? "" : " tw"}" cx="${x}" cy="${y}" r=".8"/>`).join("") : "";
  return `<div class="tb-track" aria-hidden="true"></div><svg class="tb-scene" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    ${stars}${night ? `<circle cx="234" cy="15" r="19.5" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="234" cy="15" r="6.5" fill="#f1ecd2"/><g fill="#d6cfae" opacity=".8"><circle cx="232" cy="13.5" r="1.56"/><circle cx="236.2" cy="16.4" r="1.95"/><circle cx="233.4" cy="18.4" r="0.97"/></g>` : `<circle cx="234" cy="15" r="22.5" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="234" cy="15" r="7.5" fill="#ffb400"/>`}<g transform="translate(268 16) scale(0.65)"><g fill="${k("#e7f0f9", "#485c7e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${k("1", "0.22")}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g><path d="M0 74Q70 62 140 68T268 56T372 58T430 52V90H0Z" fill="${k("#b2daa4", "#214250")}"/><path d="M0 82Q110 74 200 76T330 70T430 73V90H0Z" fill="${k("#85c366", "#1e4536")}"/><rect x="300" y="30" width="122" height="44" fill="${k("#c9714f", "#5c392f")}"/><path d="M300 38h122M300 46h122M300 54h122M300 62h122" stroke="${k("#fff", "#000")}" stroke-width="0.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".25"/><rect x="296" y="27" width="130" height="4.5" fill="${k("#f3e6d3", "#8b7f70")}" rx="1"/><rect x="340" y="12" width="42" height="62" fill="${k("#d17b58", "#643f34")}"/><path d="M335 14L361 -3L387 14Z" fill="${k("#4f6b7f", "#33485a")}"/>
    <circle cx="361" cy="22" r="7.5" fill="#fff" stroke="#24384f" stroke-width="1.4"/><g transform="translate(361 22)" stroke="#24384f" stroke-width="1.4" stroke-linecap="round"><path class="tb-hand hh" d="M0 0V-3.8"/><path class="tb-hand mm" d="M0 0V-5.6"/></g>
    <path d="M306 56V42a6 6 0 0 1 12 0V56Z" fill="${k("#cdeafc", "#ffd86b")}" stroke="#f3e6d3" stroke-width="1.3"/><path d="M322 56V42a6 6 0 0 1 12 0V56Z" fill="${k("#cdeafc", "#ffd86b")}" stroke="#f3e6d3" stroke-width="1.3"/><path d="M388 56V42a6 6 0 0 1 12 0V56Z" fill="${k("#cdeafc", "#ffd86b")}" stroke="#f3e6d3" stroke-width="1.3"/><path d="M404 56V42a6 6 0 0 1 12 0V56Z" fill="${k("#cdeafc", "#ffd86b")}" stroke="#f3e6d3" stroke-width="1.3"/><rect x="345" y="33" width="32" height="8" fill="#1c4f7a" rx="1"/><text x="361" y="39.3" text-anchor="middle" font-size="5.6" font-weight="700" fill="#fff">STATION</text>
    <g class="tb-board ${status}"><rect x="376" y="34" width="42" height="13" fill="#0f1722" rx="2"/><path d="M380 38.500h20M404 38.500h10" stroke="#ffb347" stroke-width="2" stroke-dasharray="3 1"/><path d="M380 43h16" stroke="var(--c, #4ade80)" stroke-width="2.4" stroke-dasharray="3 1"/></g>
    <path d="M286 50Q361 34 436 50V54Q361 39 286 54Z" fill="${k("#5a7a8c", "#3b5262")}"/><path d="M296 52V74M328 47V74M394 47V74M426 52V74" stroke="${k("#5a7a8c", "#7b8fa0")}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M298 50.32l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M315 49.06l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M332 48.09l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M349 47.57l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M366 47.57l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M383 48.09l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M400 49.05l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M417 50.31l6 -3" stroke="#cfe6f0" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="270" y="73" width="160" height="7" fill="${k("#c3ccd3", "#59636f")}" rx="1"/><rect x="270" y="73" width="160" height="1.6" fill="#ffd257"/><path d="M226 80V26h18M262 80V26h-18" stroke="${k("#6b7786", "#8b9bb0")}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M200 34H300M200 47.500H430" stroke="${k("#6b7786", "#8b9bb0")}" stroke-width=".9"/>
    <g class="tb-move"><g transform="translate(0 2)"><path class="tb-beam" d="M219 69L190 62V77Z"/><path d="M216 78V68q0 -9 14 -12q6 -1.5 14 -1.5H392q4 0 4 4V78Z" fill="${k("#fff", "#cfd8e3")}"/><path d="M216 78V72H396V78Z" fill="#1c4f9c"/><rect x="216" y="70" width="180" height="1.8" fill="#e5383b"/><path d="M221 65q3 -5 12 -7h6v7Z" fill="#24384f"/><rect x="246" y="58" width="144" height="7" fill="#24384f" rx="1.5"/><rect x="248" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="264" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="280" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="296" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="312" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="328" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="344" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="360" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><rect x="376" y="59" width="12.5" height="5" fill="${k("#8fc4e8", "#ffd86b")}" rx="1"/><path d="M318 56V77M322 56V77" stroke="#8b98a8" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="219.5" cy="69" r="1.3" fill="#fff3b0"/><path d="M300 54l5 -8.500h8" stroke="#59636f" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle class="tb-spark" cx="309" cy="45.5" r="2.2"/></g></g>
  </svg>`;
};


// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".tb-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};

// The illustration's animations. The train waits at the platform and leaves to the left, fading out before the text
// (departures), or comes in from the right and stops (arrivals): each tab has its own keyframes, so that the
// animation starts over when the tab changes.
const TB_SCENE_STYLE = `
  .banner { position: relative; overflow: hidden; height: var(--tb-banner-h, 90px); color: #10283f;
            background: linear-gradient(#e3f2fd, #9fd0f5); }
  .banner.night { color: #fff; background: linear-gradient(#14233f, #294468); }
  /* The picture stands on the track and fades in after the text; --k is its scale. */
  .tb-scene { position: absolute; right: 0; bottom: var(--tb-track-h, 10px); width: calc(230px * var(--k, 1)); height: calc(80px * var(--k, 1)); overflow: hidden;
              -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); }
  .banner:has(.zoom) .tb-scene { right: 26px; --sf2: 14px; }
  @container tbcard (max-width: 340px) { .banner { --k: .75; } }
  .tb-star { fill: #fff; opacity: .8; }
  .tb-star.tw { animation: tb-twinkle 3.2s ease-in-out infinite alternate; }
  .tb-hand { transform-box: fill-box; transform-origin: 50% 100%; }
  .tb-hand.mm { animation: tb-turn 6s linear infinite; }
  .tb-hand.hh { animation: tb-turn 72s linear infinite; }
  /* The track is a 10 px strip under the whole banner, edge to edge, like the ground strip of the other
     illustrated cards: rail on top, sleepers every 10 px, ballast below. */
  .tb-track { --rail: #7d8894; --sleeper: #8b6c4d; --ballast: #c3b39d;
              position: absolute; left: 0; right: 0; bottom: 0; height: var(--tb-track-h, 10px);
              background:
                linear-gradient(var(--rail), var(--rail)) 0 0 / 100% 2px no-repeat,
                repeating-linear-gradient(270deg, var(--sleeper) 0 5px, transparent 0 10px) 0 3px / 100% 3px no-repeat,
                var(--ballast); }
  .night .tb-track { --rail: #9aa5b2; --sleeper: #4a3d33; --ballast: #2b3341; }
  .tb-spark { fill: #bfe3ff; opacity: 0; animation: tb-spark 4.6s linear infinite; }
  .tb-beam { fill: #fff6c8; opacity: 0; } .night .tb-beam { opacity: .35; }
  .tb-move { will-change: transform; }
  .dep .tb-move { animation: tb-depart 9s infinite; }
  .arr .tb-move { animation: tb-arrive 9s infinite; }
  @keyframes tb-depart {
    0% { transform: translateX(0); opacity: 0; }
    6%, 40% { transform: translateX(0); opacity: 1; animation-timing-function: cubic-bezier(.55, 0, .9, .45); }
    82% { transform: translateX(-215px); opacity: 1; }
    83%, 100% { transform: translateX(-215px); opacity: 0; }
  }
  @keyframes tb-arrive {
    0% { transform: translateX(230px); opacity: 1; animation-timing-function: cubic-bezier(.12, .6, .3, 1); }
    46%, 90% { transform: translateX(0); opacity: 1; }
    97%, 100% { transform: translateX(0); opacity: 0; }
  }
  @keyframes tb-turn { to { transform: rotate(360deg); } }
  @keyframes tb-twinkle { from { opacity: .35; } to { opacity: 1; } }
  @keyframes tb-spark { 0%, 61% { opacity: 0; } 62% { opacity: 1; } 64%, 79% { opacity: 0; } 80% { opacity: .85; } 81.5%, 100% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .tb-move, .tb-hand, .tb-spark, .tb-star.tw { animation: none !important; }
  }
`;
