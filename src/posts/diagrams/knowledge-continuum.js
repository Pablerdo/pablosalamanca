// The "messages and weights" continuum figure for
// "The Use of Knowledge in the Enterprise".
//
// It is spliced into the post's markdown as a raw HTML block, so it must not
// contain blank lines (a blank line ends an HTML block in markdown).
// There are two drawings: a horizontal one, and a vertical one that the CSS
// swaps in on narrow screens so the text stays readable.

const ink = '#1a1a1a';
const muted = '#6f6a62';
const rule = '#bdb7ab';
const boxStroke = '#cfc9bd';
const track = '#ebe7df';
const accent = '#7a2f2f';
const accentTint = '#f4e9e5';

// `life` and `cost` are 0..1 and set the length of the bars.
const stops = [
  {
    name: 'Message / Prompt', sub: 'one context, now', highlight: true,
    lifespan: 'one session', life: 0.12,
    update: 'write a prompt', cost: 0.08,
  },
  {
    name: 'Skill', sub: 'many contexts',
    lifespan: 'until edited', life: 0.42,
    update: 'edit a file', cost: 0.28,
  },
  {
    name: 'SFT / RL', sub: 'imitated or rewarded',
    lifespan: 'until retrained', life: 0.7,
    update: 'a training run', cost: 0.64,
  },
  {
    name: 'Base model', sub: 'everyone, years',
    lifespan: 'years', life: 1,
    update: 'months of training', cost: 1,
  },
];

const ariaLabel =
  'A line from messages between autoregressors to model weights, with four stops: message or prompt, skill, SFT or RL, base model. ' +
  'Moving right, knowledge lasts longer and costs more to update: a message lasts one session and takes a prompt to change; ' +
  'a skill lasts until edited and takes a file edit; SFT or RL lasts until retrained and takes a training run; ' +
  'the base model lasts years and takes months of training. Knowledge goes deeper as it repeats and stays the same, ' +
  'and comes back up when it starts to change.';

function box(x, y, w, h, stop, nameY, subY, nameSize = 14) {
  const cx = x + w / 2;
  const fill = stop.highlight ? accentTint : '#ffffff';
  const stroke = stop.highlight ? accent : boxStroke;
  const strokeWidth = stop.highlight ? 1.6 : 1.2;
  return [
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`,
    `<text x="${cx}" y="${y + nameY}" text-anchor="middle" font-size="${nameSize}" font-weight="600" fill="${ink}">${stop.name}</text>`,
    `<text x="${cx}" y="${y + subY}" text-anchor="middle" font-size="12" fill="${muted}">${stop.sub}</text>`,
  ].join('');
}

function bar(x, y, w, fraction, color) {
  return [
    `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="${track}"/>`,
    `<rect x="${x}" y="${y}" width="${Math.max(6, w * fraction)}" height="5" rx="2.5" fill="${color}"/>`,
  ].join('');
}

// Horizontal layout (desktop): the line runs left to right, with a row of
// lifespan bars and a row of update-cost bars under the boxes.
function wide() {
  const W = 640;
  const labelCol = 84;
  const gap = 12;
  const boxW = (W - labelCol - gap * (stops.length - 1)) / stops.length;
  const xs = stops.map((_, i) => labelCol + i * (boxW + gap));
  const centers = xs.map((x) => x + boxW / 2);
  const first = centers[0];
  const last = centers[centers.length - 1];
  const axisY = 58;
  const boxY = 76;
  const boxH = 54;
  const lifeY = 156;
  const costY = 206;
  const deeperY = 276;
  const backY = 314;

  const parts = [
    `<svg class="Blog-figure-wide" viewBox="0 0 ${W} 326" role="img" aria-label="${ariaLabel}">`,
    // End labels
    `<text x="${labelCol}" y="16" font-size="14" font-weight="600" fill="${ink}">Messages between autoregressors</text>`,
    `<text x="${labelCol}" y="36" font-size="12" fill="${muted}">in context: exact, editable, short-lived</text>`,
    `<text x="${W}" y="16" text-anchor="end" font-size="14" font-weight="600" fill="${ink}">Model weights</text>`,
    `<text x="${W}" y="36" text-anchor="end" font-size="12" fill="${muted}">in weights: lossy, permanent, long-lived</text>`,
    // Axis with arrowheads at both ends
    `<line x1="${labelCol + 8}" y1="${axisY}" x2="${W - 8}" y2="${axisY}" stroke="${rule}" stroke-width="1.4"/>`,
    `<path d="M${labelCol} ${axisY} L${labelCol + 9} ${axisY - 4.5} L${labelCol + 9} ${axisY + 4.5} Z" fill="${rule}"/>`,
    `<path d="M${W} ${axisY} L${W - 9} ${axisY - 4.5} L${W - 9} ${axisY + 4.5} Z" fill="${rule}"/>`,
    // Ticks and boxes
    ...centers.map((cx) => `<line x1="${cx}" y1="${axisY}" x2="${cx}" y2="${boxY}" stroke="${rule}" stroke-width="1.2"/>`),
    ...stops.map((stop, i) => box(xs[i], boxY, boxW, boxH, stop, 23, 41, 13.5)),
    // Lifespan row
    `<text x="0" y="${lifeY + 6}" font-size="12" font-weight="600" fill="${ink}">Lifespan</text>`,
    ...stops.map((stop, i) => bar(xs[i], lifeY, boxW, stop.life, rule)),
    ...stops.map((stop, i) => `<text x="${xs[i]}" y="${lifeY + 21}" font-size="12" fill="${ink}">${stop.lifespan}</text>`),
    // Update-cost row
    `<text x="0" y="${costY + 6}" font-size="12" font-weight="600" fill="${ink}">Update cost</text>`,
    ...stops.map((stop, i) => bar(xs[i], costY, boxW, stop.cost, accent)),
    ...stops.map((stop, i) => `<text x="${xs[i]}" y="${costY + 21}" font-size="12" fill="${ink}">${stop.update}</text>`),
    // Flow: deeper (accent) and back up (muted)
    `<text x="${first - 12}" y="${deeperY - 3}" text-anchor="end" font-size="11.5" font-style="italic" fill="${muted}">starts where</text>`,
    `<text x="${first - 12}" y="${deeperY + 11}" text-anchor="end" font-size="11.5" font-style="italic" fill="${muted}">it's needed</text>`,
    `<circle cx="${first}" cy="${deeperY}" r="3.2" fill="${accent}"/>`,
    `<text x="${(first + last) / 2}" y="${deeperY - 10}" text-anchor="middle" font-size="12.5" fill="${ink}">goes deeper as it repeats and stays the same</text>`,
    `<line x1="${first}" y1="${deeperY}" x2="${last - 8}" y2="${deeperY}" stroke="${accent}" stroke-width="1.8"/>`,
    `<path d="M${last} ${deeperY} L${last - 10} ${deeperY - 5} L${last - 10} ${deeperY + 5} Z" fill="${accent}"/>`,
    `<text x="${(first + last) / 2}" y="${backY - 10}" text-anchor="middle" font-size="12.5" fill="${muted}">comes back up when it starts to change</text>`,
    `<line x1="${first + 8}" y1="${backY}" x2="${last}" y2="${backY}" stroke="${rule}" stroke-width="1.6"/>`,
    `<path d="M${first} ${backY} L${first + 10} ${backY - 5} L${first + 10} ${backY + 5} Z" fill="${rule}"/>`,
    '</svg>',
  ];
  return parts.join('');
}

// Vertical layout (phones): the line runs top to bottom, and each box
// carries its own lifespan and update-cost bars.
function narrow() {
  const W = 340;
  const axisX = 12;
  const boxX = 34;
  const boxW = 266;
  const boxH = 104;
  const boxGap = 12;
  const firstBoxY = 62;
  const boxYs = stops.map((_, i) => firstBoxY + i * (boxH + boxGap));
  const axisTop = 48;
  const axisBottom = boxYs[boxYs.length - 1] + boxH + 18;
  const bottomLabelY = axisBottom + 22;
  const legendY = bottomLabelY + 50;
  const barX = boxX + 112;
  const barW = boxW - 112 - 14;

  const stat = (y, label, value, fraction, color) => [
    `<text x="${boxX + 14}" y="${y + 5}" font-size="11.5" fill="${muted}">${label}</text>`,
    bar(barX, y - 4, barW, fraction, color),
    `<text x="${barX}" y="${y + 16}" font-size="12" fill="${ink}">${value}</text>`,
  ].join('');

  const parts = [
    `<svg class="Blog-figure-narrow" viewBox="0 0 ${W} ${legendY + 52}" role="img" aria-label="${ariaLabel}">`,
    `<text x="0" y="16" font-size="14" font-weight="600" fill="${ink}">Messages between autoregressors</text>`,
    `<text x="0" y="34" font-size="12" fill="${muted}">in context: exact, editable, short-lived</text>`,
    // Axis with arrowheads at both ends
    `<line x1="${axisX}" y1="${axisTop + 8}" x2="${axisX}" y2="${axisBottom - 8}" stroke="${rule}" stroke-width="1.4"/>`,
    `<path d="M${axisX} ${axisTop} L${axisX - 4.5} ${axisTop + 9} L${axisX + 4.5} ${axisTop + 9} Z" fill="${rule}"/>`,
    `<path d="M${axisX} ${axisBottom} L${axisX - 4.5} ${axisBottom - 9} L${axisX + 4.5} ${axisBottom - 9} Z" fill="${rule}"/>`,
    ...boxYs.map((y) => `<line x1="${axisX}" y1="${y + 30}" x2="${boxX}" y2="${y + 30}" stroke="${rule}" stroke-width="1.2"/>`),
    ...stops.map((stop, i) => {
      const y = boxYs[i];
      const fill = stop.highlight ? accentTint : '#ffffff';
      const stroke = stop.highlight ? accent : boxStroke;
      const strokeWidth = stop.highlight ? 1.6 : 1.2;
      return [
        `<rect x="${boxX}" y="${y}" width="${boxW}" height="${boxH}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`,
        `<text x="${boxX + 14}" y="${y + 24}" font-size="14" font-weight="600" fill="${ink}">${stop.name}</text>`,
        `<text x="${boxX + boxW - 14}" y="${y + 24}" text-anchor="end" font-size="12" fill="${muted}">${stop.sub}</text>`,
        stat(y + 50, 'Lifespan', stop.lifespan, stop.life, rule),
        stat(y + 80, 'Update cost', stop.update, stop.cost, accent),
      ].join('');
    }),
    `<text x="0" y="${bottomLabelY}" font-size="14" font-weight="600" fill="${ink}">Model weights</text>`,
    `<text x="0" y="${bottomLabelY + 18}" font-size="12" fill="${muted}">in weights: lossy, permanent, long-lived</text>`,
    // Legend for the two flows
    `<line x1="6" y1="${legendY - 10}" x2="6" y2="${legendY + 1}" stroke="${accent}" stroke-width="1.8"/>`,
    `<path d="M6 ${legendY + 6} L1.5 ${legendY - 2} L10.5 ${legendY - 2} Z" fill="${accent}"/>`,
    `<text x="20" y="${legendY + 2}" font-size="12.5" fill="${ink}">starts where it's needed, goes deeper</text>`,
    `<text x="20" y="${legendY + 18}" font-size="12.5" fill="${ink}">as it repeats and stays the same</text>`,
    `<line x1="6" y1="${legendY + 46}" x2="6" y2="${legendY + 35}" stroke="${rule}" stroke-width="1.8"/>`,
    `<path d="M6 ${legendY + 30} L1.5 ${legendY + 38} L10.5 ${legendY + 38} Z" fill="${rule}"/>`,
    `<text x="20" y="${legendY + 44}" font-size="12.5" fill="${muted}">comes back up when it starts to change</text>`,
    '</svg>',
  ];
  return parts.join('');
}

const knowledgeContinuum = [
  '<figure class="Blog-figure">',
  '<p class="Blog-figure-title">Messages and weights are two ends of one line</p>',
  '<p class="Blog-figure-subtitle">Every piece of a company\'s knowledge rests somewhere on it. The further right it sits, the longer it lasts and the more it costs to change.</p>',
  wide(),
  narrow(),
  '</figure>',
].join('');

export default knowledgeContinuum;
