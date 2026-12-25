/* Les thèmes d'hiver et de Noël : calendrier, épaisseur de neige et décor.
   Noël est une couche posée sur l'hiver : même neige, avec les décorations en
   plus. Tout est calculé au build, comme l'automne (src/utils/season). */

import { GARLAND, GROUND } from "../../data/winter";
import type { BranchCurve, PixelRect } from "../../types/Autumn";
import type { Light, SnowClump } from "../../types/Winter";
import { branchCells, cellRects, PIXEL, PREVIEW_DAYS } from "../season";

/** Du 1er décembre au 19 mars inclus. Mois comptés à partir de 0. */
export const WINTER_START = { month: 11, day: 1 };
export const WINTER_END = { month: 2, day: 19 };
/** Noël commence avec l'hiver et s'arrête le 31 décembre inclus. */
export const CHRISTMAS_END = { month: 11, day: 31 };

const DAY = 86_400_000;

/** L'hiver est à cheval sur deux années : il porte celle de son mois de
    décembre. Hors saison, c'est l'hiver à venir. */
export function winterYear(date: Date): number {
  const year = date.getFullYear();
  const previousEnd = new Date(year, WINTER_END.month, WINTER_END.day + 1);
  return date < previousEnd ? year - 1 : year;
}

export function winterBounds(year: number): { start: Date; end: Date } {
  return {
    start: new Date(year, WINTER_START.month, WINTER_START.day),
    // Exclusive : le lendemain du dernier jour, à minuit
    end: new Date(year + 1, WINTER_END.month, WINTER_END.day + 1),
  };
}

export function isWinter(date: Date): boolean {
  const { start, end } = winterBounds(winterYear(date));
  return date >= start && date < end;
}

/** Faut-il générer le décor au build ? Pendant la saison, et juste avant. */
export function shouldRenderWinter(date: Date): boolean {
  const { start, end } = winterBounds(winterYear(date));
  return date >= new Date(start.getTime() - PREVIEW_DAYS * DAY) && date < end;
}

export function shouldRenderChristmas(date: Date): boolean {
  const end = new Date(
    winterYear(date),
    CHRISTMAS_END.month,
    CHRISTMAS_END.day + 1,
  );
  return shouldRenderWinter(date) && date < end;
}

/** Interpolation linéaire entre deux dates, bornée à [0, 1]. */
function between(date: Date, from: Date, to: Date): number {
  const ratio =
    (date.getTime() - from.getTime()) / (to.getTime() - from.getTime());
  return Math.min(1, Math.max(0, ratio));
}

/** Avancée de l'avent : 0 le 1er décembre, 1 le 24. */
export function christmasProgress(date: Date): number {
  const year = winterYear(date);
  return between(date, new Date(year, 11, 1), new Date(year, 11, 24));
}

/** Épaisseur de neige : 0,35 le 1er décembre, 1 début février, puis la fonte
    jusqu'à 0,05 le 19 mars. */
export function snowDepth(date: Date): number {
  const year = winterYear(date);
  const peak = new Date(year + 1, 1, 5);
  if (date < peak) {
    return 0.35 + 0.65 * between(date, new Date(year, 11, 1), peak);
  }
  return 1 - 0.95 * between(date, peak, new Date(year + 1, 2, 19));
}

/** Les perce-neige sortent à partir du 20 février, un à un. */
export function snowdropCount(date: Date, max: number): number {
  const year = winterYear(date) + 1;
  return Math.round(
    max * between(date, new Date(year, 1, 20), new Date(year, 2, 15)),
  );
}

/** Nombre de lumières allumées : un quart le 1er décembre, toutes le 24. */
export function litCount(progress: number, total: number): number {
  return Math.round(total * (0.25 + 0.75 * progress));
}

/** Nombre de flocons dans les marges, selon l'épaisseur de neige. */
export function flakeCount(depth: number, max: number): number {
  return Math.min(max, Math.max(2, Math.round(max * depth)));
}

/** La neige posée sur une branche, regroupée en paquets. Elle ne tient que
    sur le dessus, et s'épaissit avec la saison. */
export function branchSnow(curves: BranchCurve[], depth: number): SnowClump[] {
  const cells = branchCells(curves);
  const clumps = new Map<string, [number, number, string][]>();
  const seen = new Set<string>();

  for (const key of cells) {
    const [x, y] = key.split(",").map(Number);
    if (cells.has(`${x},${y - 1}`)) continue;
    // Des bosses douces plutôt qu'une couche régulière
    const bump = 0.75 + 0.45 * Math.sin(x * 0.6) + 0.2 * Math.sin(x * 0.23);
    const height = Math.round(depth * 2.4 * bump);
    for (let k = 1; k <= height; k++) {
      const top = y - k;
      const id = `${x},${top}`;
      if (top < 0 || cells.has(id) || seen.has(id)) continue;
      seen.add(id);
      const clump = `${Math.floor(x / 9)}:${Math.floor(y / 14)}`;
      if (!clumps.has(clump)) clumps.set(clump, []);
      clumps
        .get(clump)!
        .push([x, top, k === height ? "wi-cap-hi" : "wi-cap-lo"]);
    }
  }
  return [...clumps.values()].map(cellRects);
}

/** Hauteur de la surface de la neige en x, en px depuis le bas du décor. */
export function snowHeight(
  x: number,
  depth: number,
  layer: "front" | "back" = "front",
): number {
  const wave =
    layer === "front"
      ? Math.sin(x / 95) * 7 + Math.sin(x / 37 + 1) * 3
      : Math.sin(x / 140 + 2) * 9 + Math.sin(x / 61) * 4;
  const base = layer === "front" ? 16 + 20 * depth : 22 + 36 * depth;
  return Math.max(
    8,
    Math.round((base + wave * (0.3 + 0.7 * depth)) / PIXEL) * PIXEL,
  );
}

/** Le tracé en escalier d'une couche de neige, fermé jusqu'en bas. */
export function snowPath(depth: number, layer: "front" | "back"): string {
  const { width, height } = GROUND;
  let current = height - snowHeight(0, depth, layer);
  let path = `M0 ${height}V${current}`;
  for (let x = PIXEL; x < width; x += PIXEL) {
    const y = height - snowHeight(x, depth, layer);
    if (y === current) continue;
    path += `H${x}V${y}`;
    current = y;
  }
  return `${path}H${width}V${height}Z`;
}

/** Pose un élément sur la neige, enfoncé de `sink` cellules. Coordonnées en
    px. */
export function restOnSnow(
  x: number,
  columns: number,
  rows: number,
  depth: number,
  sink = 2,
): { x: number; y: number; width: number; height: number } {
  const width = columns * PIXEL;
  const height = rows * PIXEL;
  const surface = snowHeight(x + width / 2, depth);
  return {
    x,
    y: GROUND.height - surface - height + sink * PIXEL,
    width,
    height,
  };
}

/** Un motif de guirlande : le fil, et les ampoules pendues dessous. */
export function garland(progress: number): {
  wire: PixelRect[];
  bulbs: (Light & { lit: boolean })[];
} {
  const { width, swag, bulbs } = GARLAND;
  const wireY = (x: number) => Math.round(3 * Math.sin((Math.PI * x) / swag));
  const dip = (x: number) => Math.abs(wireY(x % swag));
  const wire = Array.from(
    { length: width },
    (_, x) => [x, dip(x), "wi-wire"] as [number, number, string],
  );
  const lit = litCount(progress, bulbs.length);
  return {
    wire: cellRects(wire),
    bulbs: bulbs.map((bulb, i) => ({
      ...bulb,
      y: dip(bulb.x) + 1,
      lit: i < lit,
    })),
  };
}
