/**
 * Labels for the home area-card maps (public/images/maps/area-*.svg, 4:3).
 * x/y = % of the card from left/top. Generated together with the maps from
 * U.S. Census Bureau 2023 state boundaries and TIGER/Line roads and water
 * (public domain): regenerate both rather than hand-edit.
 */
export type AreaMapPlace = { name: string; x: number; y: number; side: "left" | "right" | "below" };

export const AREA_MAP_PLACES: Record<"dc" | "va" | "md", AreaMapPlace[]> = {
  "dc": [
    {
      "name": "Georgetown",
      "x": 36.8,
      "y": 37.5,
      "side": "left"
    },
    {
      "name": "Downtown",
      "x": 47.2,
      "y": 41.8,
      "side": "right"
    },
    {
      "name": "Capitol Hill",
      "x": 57.6,
      "y": 48.0,
      "side": "right"
    },
    {
      "name": "The Wharf",
      "x": 49.1,
      "y": 53.8,
      "side": "below"
    }
  ],
  "va": [
    {
      "name": "Reston",
      "x": 18.1,
      "y": 24.7,
      "side": "below"
    },
    {
      "name": "Tysons",
      "x": 36.5,
      "y": 36.2,
      "side": "right"
    },
    {
      "name": "Arlington",
      "x": 59.9,
      "y": 46.7,
      "side": "right"
    },
    {
      "name": "Alexandria",
      "x": 67.2,
      "y": 68.7,
      "side": "right"
    }
  ],
  "md": [
    {
      "name": "Baltimore",
      "x": 64.8,
      "y": 13.3,
      "side": "right"
    },
    {
      "name": "Bethesda",
      "x": 30.5,
      "y": 51.2,
      "side": "left"
    },
    {
      "name": "Annapolis",
      "x": 73.2,
      "y": 51.3,
      "side": "right"
    },
    {
      "name": "National Harbor",
      "x": 36.0,
      "y": 75.3,
      "side": "right"
    }
  ]
};
