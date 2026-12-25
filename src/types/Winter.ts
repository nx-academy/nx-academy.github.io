import type { PixelRect } from "./Autumn";

/** Un paquet de neige posé sur une branche : il tombe d'un bloc au clic. */
export type SnowClump = PixelRect[];

/** Un élément du décor posé au sol. x : bord gauche, en px (viewBox). */
export type GroundItem = {
  x: number;
  /** Taille en cellules. */
  width: number;
  height: number;
};

export type LightColor = "red" | "gold" | "green" | "blue";

/** Une lumière du sapin ou de la guirlande, en cellules. */
export type Light = { x: number; y: number; color: LightColor };
