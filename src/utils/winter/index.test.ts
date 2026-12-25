import { describe, expect, it } from "vitest";

import { BRANCH_LEFT } from "../../data/autumn";
import * as sprites from "../../data/winter";
import { isAutumn, PIXEL } from "../season";
import {
  branchSnow,
  christmasProgress,
  flakeCount,
  garland,
  isWinter,
  litCount,
  restOnSnow,
  shouldRenderChristmas,
  shouldRenderWinter,
  snowDepth,
  snowdropCount,
  snowHeight,
  snowPath,
  winterYear,
} from "./index";

describe("isWinter", () => {
  it("couvre du 1er décembre au 19 mars inclus", () => {
    expect(isWinter(new Date(2026, 10, 30, 23, 59))).toBe(false);
    expect(isWinter(new Date(2026, 11, 1))).toBe(true);
    expect(isWinter(new Date(2027, 0, 1))).toBe(true);
    expect(isWinter(new Date(2027, 2, 19, 23, 59))).toBe(true);
    expect(isWinter(new Date(2027, 2, 20))).toBe(false);
    expect(isWinter(new Date(2027, 6, 14))).toBe(false);
  });

  it("prend le relais de l'automne sans chevauchement", () => {
    for (let day = 0; day < 365; day++) {
      const date = new Date(2026, 6, 1 + day, 12);
      expect(isWinter(date) && isAutumn(date)).toBe(false);
    }
  });
});

describe("winterYear", () => {
  it("garde l'année de décembre après le jour de l'an", () => {
    expect(winterYear(new Date(2026, 11, 31))).toBe(2026);
    expect(winterYear(new Date(2027, 0, 1))).toBe(2026);
    expect(winterYear(new Date(2027, 2, 20))).toBe(2027);
  });
});

describe("génération du décor", () => {
  it("commence une semaine avant le 1er décembre", () => {
    expect(shouldRenderWinter(new Date(2026, 10, 23))).toBe(false);
    expect(shouldRenderWinter(new Date(2026, 10, 24))).toBe(true);
    expect(shouldRenderChristmas(new Date(2026, 10, 24))).toBe(true);
  });

  it("retire Noël au 1er janvier, et garde l'hiver", () => {
    expect(shouldRenderChristmas(new Date(2026, 11, 31, 23, 59))).toBe(true);
    expect(shouldRenderChristmas(new Date(2027, 0, 1))).toBe(false);
    expect(shouldRenderWinter(new Date(2027, 0, 1))).toBe(true);
    expect(shouldRenderWinter(new Date(2027, 2, 20))).toBe(false);
  });
});

describe("la saison qui avance", () => {
  it("s'allume jusqu'au 24 décembre", () => {
    expect(christmasProgress(new Date(2026, 11, 1))).toBe(0);
    expect(christmasProgress(new Date(2026, 11, 24))).toBe(1);
    expect(christmasProgress(new Date(2026, 11, 31))).toBe(1);
    expect(litCount(0, 8)).toBe(2);
    expect(litCount(1, 8)).toBe(8);
  });

  it("épaissit la neige jusqu'à début février, puis la fait fondre", () => {
    const december = snowDepth(new Date(2026, 11, 1));
    const january = snowDepth(new Date(2027, 0, 5));
    const february = snowDepth(new Date(2027, 1, 5));
    const march = snowDepth(new Date(2027, 2, 19));
    expect(january).toBeGreaterThan(december);
    expect(february).toBe(1);
    expect(march).toBeCloseTo(0.05);
  });

  it("fait sortir les perce-neige à la fin de l'hiver", () => {
    expect(snowdropCount(new Date(2027, 1, 5), 8)).toBe(0);
    expect(snowdropCount(new Date(2027, 2, 5), 8)).toBeGreaterThan(2);
    expect(snowdropCount(new Date(2027, 2, 19), 8)).toBe(8);
    expect(snowdropCount(new Date(2026, 11, 25), 8)).toBe(0);
  });

  it("garde toujours quelques flocons", () => {
    expect(flakeCount(1, 12)).toBe(12);
    expect(flakeCount(0.05, 12)).toBe(2);
  });
});

describe("branchSnow", () => {
  const size = (depth: number) =>
    branchSnow(BRANCH_LEFT.curves, depth)
      .flat()
      .reduce((total, rect) => total + rect.width, 0);

  it("suit l'épaisseur de neige", () => {
    expect(size(1)).toBeGreaterThan(size(0.5));
    expect(size(0.05)).toBe(0);
  });

  it("reste sur la grille et sous le header", () => {
    for (const rect of branchSnow(BRANCH_LEFT.curves, 1).flat()) {
      expect(Math.abs(rect.x % PIXEL)).toBe(0);
      expect(rect.y).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("le sol enneigé", () => {
  it("monte avec la neige, sans dépasser le décor", () => {
    for (let x = 0; x < sprites.GROUND.width; x += 40) {
      expect(snowHeight(x, 1)).toBeGreaterThan(snowHeight(x, 0.05));
      expect(snowHeight(x, 1, "back")).toBeLessThan(sprites.GROUND.height);
    }
  });

  it("ferme le tracé jusqu'en bas", () => {
    expect(snowPath(0.5, "front")).toMatch(/^M0 120V\d+.*H1440V120Z$/);
  });

  it("enfonce plus ou moins ce qu'on y pose", () => {
    const deep = restOnSnow(100, 8, 6, 0.5);
    const flat = restOnSnow(100, 8, 6, 0.5, 0);
    expect(deep.y - flat.y).toBe(2 * PIXEL);
  });

  it("garde le grand sapin et son étoile dans le cadre", () => {
    const { FIR, GROUND } = sprites;
    const fir = restOnSnow(GROUND.firs[0], FIR[0].length, FIR.length, 1);
    expect(fir.y).toBeGreaterThanOrEqual(2 * PIXEL);
  });
});

describe("garland", () => {
  it("allume les ampoules au fil de l'avent", () => {
    const lit = (progress: number) =>
      garland(progress).bulbs.filter((bulb) => bulb.lit).length;
    expect(lit(0)).toBe(2);
    expect(lit(1)).toBe(8);
  });

  it("tient dans son motif", () => {
    for (const bulb of garland(1).bulbs) {
      expect(bulb.y + 2).toBeLessThanOrEqual(sprites.GARLAND.height);
    }
  });
});

describe("sprites", () => {
  const { FLAKES, FOX_ASLEEP, FOX_AWAKE, HAT, FIR, STAR, GIFTS, SNOWDROP } =
    sprites;

  it("ont des lignes de même longueur", () => {
    const all = [
      sprites.SNOWFLAKE_ICON,
      ...Object.values(FLAKES),
      FOX_ASLEEP,
      FOX_AWAKE,
      HAT,
      FIR,
      STAR,
      ...GIFTS,
      SNOWDROP,
    ];
    for (const rows of all) {
      expect(new Set(rows.map((row) => row.length)).size).toBe(1);
    }
  });

  it("accrochent chaque boule sur le sapin", () => {
    for (const { x, y } of sprites.FIR_LIGHTS) {
      expect(FIR[y][x]).toMatch(/[gd]/);
    }
  });
});
