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
const accent = '#7a2f2f';
const accentTint = '#f4e9e5';

const stops = [
  { name: 'Message / Prompt', sub: 'one context, now', highlight: true },
  { name: 'Skill', sub: 'many contexts' },
  { name: 'SFT / RL', sub: 'imitated or rewarded' },
  { name: 'Base model', sub: 'everyone, years' },
];

function box(x, y, w, h, stop) {
  const cx = x + w / 2;
  const fill = stop.highlight ? accentTint : '#ffffff';
  const stroke = stop.highlight ? accent : boxStroke;
  const strokeWidth = stop.highlight ? 1.6 : 1.2;
  return [
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`,
    `<text x="${cx}" y="${y + h / 2 - 3}" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}">${stop.name}</text>`,
    `<text x="${cx}" y="${y + h / 2 + 15}" text-anchor="middle" font-size="12" fill="${muted}">${stop.sub}</text>`,
  ].join('');
}

// Horizontal layout (desktop): the line runs left to right.
function wide() {
  const W = 640;
  const boxW = 140;
  const gap = (W - stops.length * boxW) / (stops.length - 1);
  const boxY = 76;
  const boxH = 54;
  const axisY = 58;
  const centers = stops.map((_, i) => i * (boxW + gap) + boxW / 2);
  const first = centers[0];
  const last = centers[centers.length - 1];

  const parts = [
    `<svg class="Blog-figure-wide" viewBox="0 0 ${W} 242" role="img" aria-label="A line with messages between autoregressors at one end and model weights at the other. Four stops along it: message or prompt, skill, SFT or RL, base model. Knowledge goes deeper as it repeats and stays the same, and comes back up when it starts to change.">`,
    // End labels
    `<text x="0" y="16" font-size="14" font-weight="600" fill="${ink}">Messages between autoregressors</text>`,
    `<text x="0" y="36" font-size="12" fill="${muted}">in context: exact, editable, short-lived</text>`,
    `<text x="${W}" y="16" text-anchor="end" font-size="14" font-weight="600" fill="${ink}">Model weights</text>`,
    `<text x="${W}" y="36" text-anchor="end" font-size="12" fill="${muted}">in weights: lossy, permanent, long-lived</text>`,
    // Axis with arrowheads at both ends
    `<line x1="8" y1="${axisY}" x2="${W - 8}" y2="${axisY}" stroke="${rule}" stroke-width="1.4"/>`,
    `<path d="M0 ${axisY} L9 ${axisY - 4.5} L9 ${axisY + 4.5} Z" fill="${rule}"/>`,
    `<path d="M${W} ${axisY} L${W - 9} ${axisY - 4.5} L${W - 9} ${axisY + 4.5} Z" fill="${rule}"/>`,
    // Ticks and boxes
    ...centers.map((cx) => `<line x1="${cx}" y1="${axisY}" x2="${cx}" y2="${boxY}" stroke="${rule}" stroke-width="1.2"/>`),
    ...stops.map((stop, i) => box(i * (boxW + gap), boxY, boxW, boxH, stop)),
    `<text x="${first}" y="${boxY + boxH + 20}" text-anchor="middle" font-size="12" font-style="italic" fill="${muted}">where it proves it's needed</text>`,
    // Flow: deeper (accent) and back up (muted)
    `<text x="${(first + last) / 2}" y="180" text-anchor="middle" font-size="12.5" fill="${ink}">goes deeper as it repeats and stays the same</text>`,
    `<line x1="${first}" y1="192" x2="${last - 8}" y2="192" stroke="${accent}" stroke-width="1.8"/>`,
    `<path d="M${last} 192 L${last - 10} 187 L${last - 10} 197 Z" fill="${accent}"/>`,
    `<text x="${(first + last) / 2}" y="220" text-anchor="middle" font-size="12.5" fill="${muted}">comes back up when it starts to change</text>`,
    `<line x1="${first + 8}" y1="232" x2="${last}" y2="232" stroke="${rule}" stroke-width="1.6"/>`,
    `<path d="M${first} 232 L${first + 10} 227 L${first + 10} 237 Z" fill="${rule}"/>`,
    '</svg>',
  ];
  return parts.join('');
}

// Vertical layout (phones): the line runs top to bottom.
function narrow() {
  const W = 340;
  const axisX = 12;
  const boxX = 34;
  const boxW = 192;
  const boxH = 50;
  const boxGap = 12;
  const firstBoxY = 62;
  const boxYs = stops.map((_, i) => firstBoxY + i * (boxH + boxGap));
  const axisTop = 48;
  const axisBottom = boxYs[boxYs.length - 1] + boxH + 18;
  const bottomLabelY = axisBottom + 22;
  const legendY = bottomLabelY + 50;

  const parts = [
    `<svg class="Blog-figure-narrow" viewBox="0 0 ${W} ${legendY + 36}" role="img" aria-label="A line with messages between autoregressors at one end and model weights at the other. Four stops along it: message or prompt, skill, SFT or RL, base model. Knowledge goes deeper as it repeats and stays the same, and comes back up when it starts to change.">`,
    `<text x="0" y="16" font-size="14" font-weight="600" fill="${ink}">Messages between autoregressors</text>`,
    `<text x="0" y="34" font-size="12" fill="${muted}">in context: exact, editable, short-lived</text>`,
    // Axis with arrowheads at both ends
    `<line x1="${axisX}" y1="${axisTop + 8}" x2="${axisX}" y2="${axisBottom - 8}" stroke="${rule}" stroke-width="1.4"/>`,
    `<path d="M${axisX} ${axisTop} L${axisX - 4.5} ${axisTop + 9} L${axisX + 4.5} ${axisTop + 9} Z" fill="${rule}"/>`,
    `<path d="M${axisX} ${axisBottom} L${axisX - 4.5} ${axisBottom - 9} L${axisX + 4.5} ${axisBottom - 9} Z" fill="${rule}"/>`,
    ...boxYs.map((y) => `<line x1="${axisX}" y1="${y + boxH / 2}" x2="${boxX}" y2="${y + boxH / 2}" stroke="${rule}" stroke-width="1.2"/>`),
    ...stops.map((stop, i) => box(boxX, boxYs[i], boxW, boxH, stop)),
    `<text x="${boxX + boxW + 12}" y="${boxYs[0] + 22}" font-size="11.5" font-style="italic" fill="${muted}">where it proves</text>`,
    `<text x="${boxX + boxW + 12}" y="${boxYs[0] + 37}" font-size="11.5" font-style="italic" fill="${muted}">it's needed</text>`,
    `<text x="0" y="${bottomLabelY}" font-size="14" font-weight="600" fill="${ink}">Model weights</text>`,
    `<text x="0" y="${bottomLabelY + 18}" font-size="12" fill="${muted}">in weights: lossy, permanent, long-lived</text>`,
    // Legend for the two flows
    `<line x1="6" y1="${legendY - 10}" x2="6" y2="${legendY + 1}" stroke="${accent}" stroke-width="1.8"/>`,
    `<path d="M6 ${legendY + 6} L1.5 ${legendY - 2} L10.5 ${legendY - 2} Z" fill="${accent}"/>`,
    `<text x="20" y="${legendY + 2}" font-size="12.5" fill="${ink}">goes deeper as it repeats and stays the same</text>`,
    `<line x1="6" y1="${legendY + 30}" x2="6" y2="${legendY + 19}" stroke="${rule}" stroke-width="1.8"/>`,
    `<path d="M6 ${legendY + 14} L1.5 ${legendY + 22} L10.5 ${legendY + 22} Z" fill="${rule}"/>`,
    `<text x="20" y="${legendY + 28}" font-size="12.5" fill="${muted}">comes back up when it starts to change</text>`,
    '</svg>',
  ];
  return parts.join('');
}

const knowledgeContinuum = [
  '<figure class="Blog-figure">',
  '<p class="Blog-figure-title">Messages and weights are two ends of one line</p>',
  '<p class="Blog-figure-subtitle">Every piece of a company\'s knowledge rests somewhere on it</p>',
  wide(),
  narrow(),
  '</figure>',
].join('');

export default knowledgeContinuum;
