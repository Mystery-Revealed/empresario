// games/index.js — registry of playable games. GameManager looks games up here,
// keeping the engine reusable across Texas History units.

import empresario from './empresario.js';

export const GAMES = {
  [empresario.id]: empresario,
};

export function getGame(id) {
  return GAMES[id] || null;
}
