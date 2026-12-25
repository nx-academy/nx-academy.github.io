import type { SpriteRows } from "../types/Autumn";
import type { Light } from "../types/Winter";

// Décor des thèmes d'hiver et de Noël, en pixel art. Mêmes règles que
// l'automne : un pixel vaut 4 px à l'échelle 1, une chaîne par ligne.
// Les branches et l'écureuil viennent de src/data/autumn.ts.

export const SNOWFLAKE_ICON: SpriteRows = [
  "....f....",
  ".f..f..f.",
  "..f.f.f..",
  "...fff...",
  "fffffffff",
  "...fff...",
  "..f.f.f..",
  ".f..f..f.",
  "....f....",
];

export const FLAKES: Record<"small" | "medium" | "large", SpriteRows> = {
  small: ["f"],
  medium: [".f.", "fff", ".f."],
  large: ["f.f.f", ".fff.", "fffff", ".fff.", "f.f.f"],
};

export const FLAKE_CLASSES = { f: "wi-flake" };

// Le renard dort en boule, la queue ramenée devant lui
export const FOX_ASLEEP: SpriteRows = [
  "............k...k.",
  "............ko.ok.",
  "....ooooo...ooooo.",
  "..ooooooooooooooo.",
  ".oooooooooooooooo.",
  ".ooooooooooodoodoo",
  "ottttooooooowooowo",
  "wwttttttttoowwnww.",
  "wwwtttttttttwww...",
  ".wwttttttttt......",
];

// Réveillé : les yeux s'ouvrent, un pixel plus haut
export const FOX_AWAKE: SpriteRows = FOX_ASLEEP.map((row, i) =>
  i === 4 ? ".oooooooooooeooeo." : i === 5 ? ".oooooooooooeooeoo" : row,
);

export const FOX_CLASSES: Record<string, string> = {
  o: "wi-fox-body",
  t: "wi-fox-tail",
  w: "wi-fox-white",
  k: "wi-fox-ear",
  d: "wi-fox-ear",
  e: "wi-fox-eye",
  n: "wi-fox-eye",
};

/** Le bonnet, et sa place sur la tête du renard, en cellules. */
export const HAT: SpriteRows = ["..rrr..", ".rrrrr.", ".rrrr.w", "wwwwww."];
export const HAT_OFFSET = { x: 11, y: -2 };
export const HAT_CLASSES = { r: "wi-red", w: "wi-white" };

// « g » : l'aiguille, « d » : l'ombre, « s » : la neige, « t » : le tronc
export const FIR: SpriteRows = [
  "........s........",
  ".......sss.......",
  ".......sgg.......",
  "......sgggg......",
  ".....ssggggg.....",
  "....ssggggddd....",
  "......ggggg......",
  ".....sgggggg.....",
  "....ssggggggg....",
  "...ssggggggggd...",
  "..sssgggggddddd..",
  ".....ggggggg.....",
  "....sgggggggg....",
  "...ssgggggggggg..",
  "..ssgggggggggggd.",
  ".sssggggggggddddd",
  ".......ttt.......",
  ".......ttt.......",
  ".......ttt.......",
];

export const FIR_CLASSES: Record<string, string> = {
  g: "wi-fir",
  d: "wi-fir-d",
  s: "wi-snow-hi",
  t: "wi-trunk",
};

export const STAR: SpriteRows = ["..y..", ".yyy.", "yyyyy", ".yyy.", ".y.y."];
export const STAR_CLASSES = { y: "wi-gold" };

/** Les boules du sapin, dans l'ordre où elles s'allument. */
export const FIR_LIGHTS: Light[] = [
  { x: 8, y: 5, color: "red" },
  { x: 6, y: 9, color: "gold" },
  { x: 11, y: 14, color: "red" },
  { x: 10, y: 8, color: "blue" },
  { x: 5, y: 14, color: "blue" },
  { x: 8, y: 12, color: "gold" },
  { x: 12, y: 10, color: "gold" },
  { x: 8, y: 15, color: "red" },
];

export const GIFTS: SpriteRows[] = [
  ["..y.y..", "...y...", "rrryrrr", "rrryrrr", "yyyyyyy", "rrryrrr"],
  [".y.y.", "..y..", "bbybb", "bbybb", "bbybb"],
];
export const GIFT_CLASSES = { r: "wi-red", b: "wi-blue", y: "wi-gold" };

export const SNOWDROP: SpriteRows = [
  ".gg..",
  "g..g.",
  "g.www",
  "g.www",
  "g.w.w",
  "gg...",
  "g....",
];
export const SNOWDROP_CLASSES = { g: "wi-stalk", w: "wi-white" };

/** Places au sol (viewBox 1440 × 120). Le grand sapin et le renard sont près
    du centre pour rester visibles sur mobile, où le décor est rogné. */
export const GROUND = {
  width: 1440,
  height: 120,
  firs: [604, 132, 212, 1190],
  fox: 760,
  gifts: [676, 712],
  snowdrops: [860, 560, 340, 1060, 884, 420, 1010, 90],
};

/** La guirlande : un motif de 48 cellules répété sur toute la largeur.
    Les ampoules pendent au fil, dans l'ordre où elles s'allument. */
export const GARLAND = {
  width: 48,
  height: 6,
  swag: 24,
  bulbs: [
    { x: 4, color: "red" },
    { x: 28, color: "blue" },
    { x: 16, color: "green" },
    { x: 40, color: "gold" },
    { x: 10, color: "gold" },
    { x: 34, color: "red" },
    { x: 22, color: "blue" },
    { x: 46, color: "green" },
  ] satisfies Omit<Light, "y">[],
};
