import React from 'react';
import './BotanicalBackground.css';

/*
 * Delicate botanical wallpaper.
 *
 * Each corner composition is described with a few cubic-bezier "branches".
 * Leaves, buds and blossoms are placed by sampling those curves, so every
 * leaf really sits on its branch and the growth order follows the drawing.
 * All animation lives in BotanicalBackground.css (CSS only, no animation
 * library) and respects prefers-reduced-motion.
 */

const round = (value) => Math.round(value * 10) / 10;

/** Point on a cubic bezier at t (0..1). */
const pointAt = (points, t) => {
  const [a, b, c, d] = points;
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;

  return [
    mt2 * mt * a[0] + 3 * mt2 * t * b[0] + 3 * mt * t2 * c[0] + t2 * t * d[0],
    mt2 * mt * a[1] + 3 * mt2 * t * b[1] + 3 * mt * t2 * c[1] + t2 * t * d[1],
  ];
};

/** Direction of the curve at t, in degrees, measured from the +x axis. */
const angleAt = (points, t) => {
  const [a, b, c, d] = points;
  const mt = 1 - t;
  const dx =
    3 * mt * mt * (b[0] - a[0]) +
    6 * mt * t * (c[0] - b[0]) +
    3 * t * t * (d[0] - c[0]);
  const dy =
    3 * mt * mt * (b[1] - a[1]) +
    6 * mt * t * (c[1] - b[1]) +
    3 * t * t * (d[1] - c[1]);

  return (Math.atan2(dy, dx) * 180) / Math.PI;
};

/** A point sitting a little to one side of the branch. */
const pointBeside = (points, t, side, distance) => {
  const [x, y] = pointAt(points, t);
  const angle = ((angleAt(points, t) + 90 * side) * Math.PI) / 180;

  return [
    round(x + Math.cos(angle) * distance),
    round(y + Math.sin(angle) * distance),
  ];
};

const pathFrom = (points) =>
  `M ${points[0][0]} ${points[0][1]} C ${points[1][0]} ${points[1][1]} ${points[2][0]} ${points[2][1]} ${points[3][0]} ${points[3][1]}`;

/* ------------------------------------------------------------------ */
/* Reusable watercolor shapes (defined once, referenced by every SVG)  */
/* ------------------------------------------------------------------ */

const BotanicalDefs = () => (
  <svg className="botanical-defs" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="botanical-lavender" x1="0" y1="1" x2="0.16" y2="0">
        <stop offset="0" stopColor="#8f7ea6" stopOpacity="0.5" />
        <stop offset="0.55" stopColor="#b3a4c6" stopOpacity="0.4" />
        <stop offset="1" stopColor="#e2daec" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id="botanical-pink" x1="0" y1="1" x2="0.16" y2="0">
        <stop offset="0" stopColor="#b98a8a" stopOpacity="0.48" />
        <stop offset="0.55" stopColor="#d9b3ae" stopOpacity="0.38" />
        <stop offset="1" stopColor="#f0dedb" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id="botanical-blush" x1="0" y1="1" x2="0.16" y2="0">
        <stop offset="0" stopColor="#c79c98" stopOpacity="0.44" />
        <stop offset="0.55" stopColor="#e3c6c1" stopOpacity="0.34" />
        <stop offset="1" stopColor="#f5e7e4" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id="botanical-grey" x1="0" y1="1" x2="0.16" y2="0">
        <stop offset="0" stopColor="#8f8c85" stopOpacity="0.42" />
        <stop offset="0.55" stopColor="#b5b1a9" stopOpacity="0.32" />
        <stop offset="1" stopColor="#e3e0d9" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id="botanical-leaf-sage" x1="0.5" y1="1" x2="0.5" y2="0">
        <stop offset="0" stopColor="#77896f" stopOpacity="0.5" />
        <stop offset="0.6" stopColor="#9fb096" stopOpacity="0.38" />
        <stop offset="1" stopColor="#ccd6c4" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id="botanical-leaf-grey" x1="0.5" y1="1" x2="0.5" y2="0">
        <stop offset="0" stopColor="#8d8a82" stopOpacity="0.42" />
        <stop offset="0.6" stopColor="#b4b0a7" stopOpacity="0.32" />
        <stop offset="1" stopColor="#dedbd4" stopOpacity="0.1" />
      </linearGradient>

      {/* Soft pigment bleed behind each blossom. */}
      <radialGradient id="botanical-wash-lavender">
        <stop offset="0" stopColor="#b3a4c6" stopOpacity="0.2" />
        <stop offset="0.55" stopColor="#b3a4c6" stopOpacity="0.11" />
        <stop offset="1" stopColor="#b3a4c6" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="botanical-wash-pink">
        <stop offset="0" stopColor="#d9b3ae" stopOpacity="0.2" />
        <stop offset="0.55" stopColor="#d9b3ae" stopOpacity="0.11" />
        <stop offset="1" stopColor="#d9b3ae" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="botanical-wash-blush">
        <stop offset="0" stopColor="#e3c6c1" stopOpacity="0.2" />
        <stop offset="0.55" stopColor="#e3c6c1" stopOpacity="0.11" />
        <stop offset="1" stopColor="#e3c6c1" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="botanical-wash-grey">
        <stop offset="0" stopColor="#b5b1a9" stopOpacity="0.18" />
        <stop offset="0.55" stopColor="#b5b1a9" stopOpacity="0.1" />
        <stop offset="1" stopColor="#b5b1a9" stopOpacity="0" />
      </radialGradient>

      {/* A leaf: base at (0,0), tip at roughly (0,-24). */}
      <path
        id="botanical-leaf"
        d="M0 0 C -6.5 -4.5 -8.8 -13.5 -4.2 -20.5 C -1.4 -24.4 3.2 -23.4 5.2 -18.2 C 7.8 -11.2 4.8 -4 0 0 Z"
      />
      {/* A single petal: base at (0,0), tip at roughly (0,-27). */}
      <path
        id="botanical-petal"
        d="M0 0 C -5.6 -5.4 -7.4 -16.2 -3.2 -24.2 C -1 -28.4 1.6 -28.4 3.8 -24 C 7.8 -15.8 5.6 -5.6 0 0 Z"
      />
      {/* A closed bud. */}
      <path
        id="botanical-bud"
        d="M0 0 C -3.2 -3.6 -4.6 -8.6 -2 -12.6 C 0.4 -16.2 3.2 -14.4 3.4 -9.6 C 3.6 -5.2 1.8 -1.6 0 0 Z"
      />
    </defs>
  </svg>
);

const Leaf = ({ leaf }) => {
  const { x, y, rot, scale, tone, delay, sway, swayDuration, swayDelay } = leaf;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <g className="leaf-grow" style={{ animationDelay: `${delay}s` }}>
        <g
          className={`leaf-sway${sway ? '' : ' leaf-sway--still'}`}
          style={
            sway
              ? { animationDuration: `${swayDuration}s`, animationDelay: `${swayDelay}s` }
              : undefined
          }
        >
          <use href="#botanical-leaf" className={`botanical-leaf botanical-leaf--${tone}`} />
        </g>
      </g>
    </g>
  );
};

const Blossom = ({ blossom }) => {
  const {
    x,
    y,
    rot,
    scale,
    tone,
    delay,
    petals,
    featured,
    swayDuration,
    swayDelay,
  } = blossom;
  const step = 360 / petals;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <g
        className={`blossom${featured ? ' blossom--featured' : ''}`}
        style={{ animationDelay: `${delay}s` }}
      >
        <g
          className="blossom-sway"
          style={{ animationDuration: `${swayDuration}s`, animationDelay: `${swayDelay}s` }}
        >
          <circle className={`blossom-wash blossom-wash--${tone}`} r="13" />
          {Array.from({ length: petals }, (_, index) => (
            <g
              key={index}
              transform={`rotate(${(index * step + (index % 2 === 0 ? -2.5 : 2.5)).toFixed(2)}) scale(${(
                0.97 +
                (index % 3) * 0.035
              ).toFixed(3)})`}
            >
              <use
                href="#botanical-petal"
                className={`botanical-petal botanical-petal--${tone}`}
              />
            </g>
          ))}
          <circle className="blossom-heart" r="1.9" />
        </g>
      </g>
    </g>
  );
};

const Bud = ({ bud }) => {
  const { x, y, rot, scale, tone, delay } = bud;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <use
        href="#botanical-bud"
        className={`botanical-bud botanical-bud--${tone}`}
        style={{ animationDelay: `${delay}s` }}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Build leaves / buds / flowers from a branch description             */
/* ------------------------------------------------------------------ */

const buildFoliage = (branch, branchIndex) => {
  const nodes = [];

  if (branch.leaf) {
    const {
      count = 6,
      t0 = 0.2,
      t1 = 0.95,
      tone = 'sage',
      min = 0.6,
      max = 1.05,
    } = branch.leaf;

    for (let index = 0; index < count; index += 1) {
      const t = t0 + ((t1 - t0) * index) / Math.max(count - 1, 1);
      const side = index % 2 === 0 ? 1 : -1;
      const [x, y] = pointBeside(branch.p, t, side, 3.2);
      const rot = angleAt(branch.p, t) + 90 + side * (50 + (index % 3) * 7);
      const scale = min + ((max - min) * ((index * 7) % 5)) / 4;
      const delay = branch.delay + branch.duration * t * 0.9 + 0.35;
      const sway = index % 3 === 0;

      nodes.push(
        <Leaf
          key={`leaf-${branchIndex}-${index}`}
          leaf={{
            x,
            y,
            rot: round(rot),
            scale: scale.toFixed(2),
            tone,
            delay: delay.toFixed(2),
            sway,
            swayDuration: (8.5 + (index % 5) * 1.2).toFixed(1),
            swayDelay: (-((index * 1.6) % 9)).toFixed(1),
          }}
        />
      );
    }
  }

  (branch.buds || []).forEach((bud, index) => {
    const t = bud.t ?? 1;
    const side = bud.side ?? 1;
    const [x, y] = pointBeside(branch.p, t, side, bud.offset ?? 4);
    const rot = angleAt(branch.p, t) + 90 + side * 34;
    const delay = branch.delay + branch.duration * t + 1.6;

    nodes.push(
      <Bud
        key={`bud-${branchIndex}-${index}`}
        bud={{
          x,
          y,
          rot: round(rot),
          scale: (bud.size ?? 0.85).toFixed(2),
          tone: bud.tone ?? 'sage',
          delay: delay.toFixed(2),
        }}
      />
    );
  });

  (branch.flowers || []).forEach((flower, index) => {
    const t = flower.t ?? 1;
    const side = flower.side ?? 1;
    const [x, y] = pointBeside(branch.p, t, side, flower.offset ?? 7);
    const rot = angleAt(branch.p, t) + 90 + side * 16;
    const delay = branch.delay + branch.duration * t + 2.6;

    nodes.push(
      <Blossom
        key={`flower-${branchIndex}-${index}`}
        blossom={{
          x,
          y,
          rot: round(rot),
          scale: (flower.size ?? 0.8).toFixed(2),
          tone: flower.tone ?? 'lavender',
          petals: flower.petals ?? 5,
          featured: Boolean(flower.featured),
          delay: delay.toFixed(2),
          swayDuration: (15 + (index % 4) * 1.4).toFixed(1),
          swayDelay: (-(index * 2.3)).toFixed(1),
        }}
      />
    );
  });

  return nodes;
};

const BotanicalCorner = ({ cluster }) => (
  <svg
    className={`botanical ${cluster.className}`}
    viewBox={cluster.viewBox}
    aria-hidden="true"
    focusable="false"
  >
    <g className="botanical-branches">
      {cluster.branches.map((branch, index) => (
        <path
          key={`branch-${index}`}
          className="branch"
          pathLength="1"
          d={pathFrom(branch.p)}
          style={{
            animationDelay: `${branch.delay}s`,
            animationDuration: `${branch.duration}s`,
          }}
        />
      ))}
    </g>

    <g className="botanical-foliage">
      {cluster.branches.map((branch, index) => (
        <React.Fragment key={`foliage-${index}`}>
          {buildFoliage(branch, index)}
        </React.Fragment>
      ))}
    </g>
  </svg>
);

/* ------------------------------------------------------------------ */
/* Composition: two large corner arrangements + two quiet details      */
/* ------------------------------------------------------------------ */

const CLUSTERS = [
  {
    id: 'top-right',
    className: 'botanical--tr',
    viewBox: '0 0 640 640',
    branches: [
      {
        p: [[700, -60], [574, 44], [516, 150], [404, 336]],
        delay: 0.15,
        duration: 3.6,
        leaf: { count: 10, t0: 0.16, t1: 0.94, tone: 'sage', min: 0.62, max: 1.12 },
        flowers: [
          { t: 0.46, side: 1, tone: 'pink', petals: 5, size: 0.9, featured: true, offset: 10 },
          { t: 0.99, side: 0, tone: 'lavender', petals: 5, size: 1, featured: true },
        ],
        buds: [
          { t: 0.3, side: -1, tone: 'grey' },
          { t: 0.74, side: -1, tone: 'sage' },
        ],
      },
      {
        p: [[656, 44], [566, 44], [486, 86], [366, 178]],
        delay: 0.45,
        duration: 3.2,
        leaf: { count: 8, t0: 0.2, t1: 0.95, tone: 'grey', min: 0.55, max: 0.95 },
        flowers: [
          { t: 0.63, side: -1, tone: 'lavender', petals: 5, size: 0.72 },
          { t: 1, side: 0, tone: 'pink', petals: 4, size: 0.68 },
        ],
        buds: [{ t: 0.3, side: 1, tone: 'sage' }],
      },
      {
        p: [[690, 140], [608, 150], [552, 208], [470, 314]],
        delay: 0.75,
        duration: 3,
        leaf: { count: 7, t0: 0.22, t1: 0.95, tone: 'sage', min: 0.6, max: 1.05 },
        flowers: [
          { t: 1, side: 0, tone: 'pink', petals: 5, size: 0.85, featured: true },
          { t: 0.55, side: 1, tone: 'lavender', petals: 4, size: 0.55 },
        ],
        buds: [{ t: 0.78, side: -1, tone: 'grey' }],
      },
      {
        p: [[682, 262], [620, 300], [586, 376], [540, 492]],
        delay: 1.05,
        duration: 3.4,
        leaf: { count: 8, t0: 0.2, t1: 0.92, tone: 'sage', min: 0.6, max: 1 },
        flowers: [
          { t: 0.58, side: -1, tone: 'lavender', petals: 5, size: 0.8 },
          { t: 1, side: 0, tone: 'grey', petals: 4, size: 0.62 },
        ],
        buds: [{ t: 0.3, side: 1, tone: 'pink' }],
      },
      {
        p: [[600, 42], [556, 20], [520, 22], [484, 44]],
        delay: 0.9,
        duration: 2.2,
        leaf: { count: 4, t0: 0.3, t1: 0.95, tone: 'grey', min: 0.5, max: 0.8 },
        buds: [{ t: 1, side: 0, tone: 'pink' }],
      },
      {
        p: [[516, 150], [482, 148], [452, 160], [430, 182]],
        delay: 1.2,
        duration: 2,
        leaf: { count: 3, t0: 0.3, t1: 0.95, tone: 'sage', min: 0.45, max: 0.72 },
        flowers: [{ t: 1, side: 0, tone: 'lavender', petals: 4, size: 0.55 }],
      },
      {
        p: [[586, 376], [552, 372], [522, 388], [504, 416]],
        delay: 1.5,
        duration: 2,
        leaf: { count: 3, t0: 0.25, t1: 0.95, tone: 'sage', min: 0.45, max: 0.7 },
        buds: [{ t: 1, side: 0, tone: 'pink' }],
      },
      {
        p: [[552, 208], [524, 196], [502, 200], [486, 214]],
        delay: 1.35,
        duration: 1.8,
        leaf: { count: 2, t0: 0.35, t1: 0.9, tone: 'grey', min: 0.42, max: 0.62 },
        buds: [{ t: 1, side: 0, tone: 'grey' }],
      },
    ],
  },
  {
    id: 'bottom-left',
    className: 'botanical--bl',
    viewBox: '0 0 640 640',
    branches: [
      {
        p: [[-60, 700], [60, 600], [130, 520], [250, 392]],
        delay: 0.55,
        duration: 3.6,
        leaf: { count: 9, t0: 0.16, t1: 0.94, tone: 'sage', min: 0.62, max: 1.12 },
        flowers: [
          { t: 0.5, side: 1, tone: 'pink', petals: 5, size: 0.88, featured: true, offset: 10 },
          { t: 0.98, side: 0, tone: 'lavender', petals: 5, size: 1, featured: true },
        ],
        buds: [
          { t: 0.3, side: 1, tone: 'grey' },
          { t: 0.76, side: -1, tone: 'sage' },
        ],
      },
      {
        p: [[-30, 610], [60, 560], [118, 486], [196, 402]],
        delay: 0.9,
        duration: 3.2,
        leaf: { count: 7, t0: 0.2, t1: 0.95, tone: 'grey', min: 0.55, max: 0.95 },
        flowers: [
          { t: 0.95, side: 1, tone: 'pink', petals: 4, size: 0.7 },
          { t: 0.5, side: -1, tone: 'lavender', petals: 4, size: 0.55 },
        ],
        buds: [{ t: 0.7, side: 1, tone: 'sage' }],
      },
      {
        p: [[20, 700], [130, 650], [210, 600], [330, 536]],
        delay: 1.15,
        duration: 3.2,
        leaf: { count: 8, t0: 0.2, t1: 0.95, tone: 'sage', min: 0.6, max: 1.05 },
        flowers: [
          { t: 1, side: 0, tone: 'lavender', petals: 5, size: 0.85, featured: true },
          { t: 0.58, side: -1, tone: 'grey', petals: 4, size: 0.6 },
        ],
        buds: [{ t: 0.32, side: 1, tone: 'pink' }],
      },
      {
        p: [[-40, 560], [50, 510], [100, 442], [170, 362]],
        delay: 1.45,
        duration: 2.8,
        leaf: { count: 6, t0: 0.2, t1: 0.95, tone: 'grey', min: 0.55, max: 0.95 },
        flowers: [{ t: 0.98, side: 0, tone: 'pink', petals: 5, size: 0.75 }],
        buds: [{ t: 0.55, side: 1, tone: 'lavender' }],
      },
      {
        p: [[120, 540], [100, 510], [92, 486], [96, 458]],
        delay: 1.8,
        duration: 2,
        leaf: { count: 3, t0: 0.3, t1: 0.95, tone: 'sage', min: 0.45, max: 0.72 },
        buds: [{ t: 1, side: 0, tone: 'sage' }],
      },
      {
        p: [[210, 600], [200, 566], [206, 540], [222, 520]],
        delay: 2,
        duration: 1.8,
        leaf: { count: 2, t0: 0.3, t1: 0.9, tone: 'grey', min: 0.42, max: 0.65 },
        flowers: [{ t: 1, side: 0, tone: 'lavender', petals: 4, size: 0.55 }],
      },
      {
        p: [[60, 560], [44, 528], [44, 504], [58, 482]],
        delay: 1.7,
        duration: 1.9,
        leaf: { count: 2, t0: 0.3, t1: 0.9, tone: 'sage', min: 0.42, max: 0.65 },
        buds: [{ t: 1, side: 0, tone: 'pink' }],
      },
      {
        p: [[330, 536], [322, 510], [330, 486], [348, 470]],
        delay: 2.2,
        duration: 1.8,
        leaf: { count: 2, t0: 0.35, t1: 0.9, tone: 'sage', min: 0.42, max: 0.62 },
      },
    ],
  },
  {
    id: 'top-left',
    className: 'botanical--tl',
    viewBox: '0 0 320 320',
    branches: [
      {
        p: [[-40, -30], [50, 20], [110, 44], [188, 86]],
        delay: 1.5,
        duration: 2.8,
        leaf: { count: 5, t0: 0.28, t1: 0.95, tone: 'grey', min: 0.55, max: 0.9 },
        flowers: [{ t: 0.97, side: 1, tone: 'lavender', petals: 4, size: 0.55 }],
        buds: [{ t: 0.65, side: -1, tone: 'sage' }],
      },
      {
        p: [[-10, -20], [46, 4], [78, 18], [116, 40]],
        delay: 1.9,
        duration: 2.4,
        leaf: { count: 3, t0: 0.3, t1: 0.9, tone: 'sage', min: 0.45, max: 0.7 },
        buds: [{ t: 0.9, side: -1, tone: 'pink' }],
      },
      {
        p: [[30, -30], [70, -6], [90, 10], [112, 34]],
        delay: 2.2,
        duration: 2,
        leaf: { count: 2, t0: 0.35, t1: 0.9, tone: 'sage', min: 0.4, max: 0.6 },
      },
    ],
  },
  {
    id: 'bottom-right',
    className: 'botanical--br',
    viewBox: '0 0 320 320',
    branches: [
      {
        p: [[350, 350], [260, 300], [200, 270], [132, 224]],
        delay: 2,
        duration: 2.8,
        leaf: { count: 5, t0: 0.28, t1: 0.95, tone: 'sage', min: 0.55, max: 0.9 },
        flowers: [{ t: 0.97, side: 1, tone: 'pink', petals: 5, size: 0.55 }],
        buds: [{ t: 0.6, side: -1, tone: 'grey' }],
      },
      {
        p: [[320, 330], [262, 302], [232, 284], [196, 252]],
        delay: 2.3,
        duration: 2.4,
        leaf: { count: 3, t0: 0.3, t1: 0.9, tone: 'grey', min: 0.45, max: 0.7 },
        buds: [{ t: 0.9, side: 1, tone: 'sage' }],
      },
      {
        p: [[300, 350], [272, 332], [254, 322], [232, 306]],
        delay: 2.5,
        duration: 2,
        leaf: { count: 2, t0: 0.35, t1: 0.9, tone: 'sage', min: 0.4, max: 0.6 },
        flowers: [{ t: 1, side: 0, tone: 'lavender', petals: 4, size: 0.5 }],
      },
    ],
  },
];

const BotanicalBackground = () => (
  <div className="botanical-background" aria-hidden="true">
    <BotanicalDefs />
    {CLUSTERS.map((cluster) => (
      <BotanicalCorner key={cluster.id} cluster={cluster} />
    ))}
  </div>
);

export default BotanicalBackground;
