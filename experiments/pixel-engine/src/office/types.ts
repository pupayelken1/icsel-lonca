// Minimal upstream TileType subset; only used in isolated test.
export const TileType = {
  WALL: 0, FLOOR_1: 1, FLOOR_2: 2, FLOOR_3: 3, FLOOR_4: 4,
  FLOOR_5: 5, FLOOR_6: 6, FLOOR_7: 7, FLOOR_8: 8, FLOOR_9: 9, VOID: 255,
} as const;
export type TileType = (typeof TileType)[keyof typeof TileType];
