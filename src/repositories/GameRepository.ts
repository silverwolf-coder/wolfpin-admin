import { dummyGames } from "../data/games.data";
import type { Game } from "../types/game.types";

const GAME_STORAGE_KEY = "wolfpin_admin_games";

export class GameRepository {
  static getGames(): Game[] {
    const storedGames = localStorage.getItem(GAME_STORAGE_KEY);

    if (!storedGames) {
      this.seedGames();
      return dummyGames;
    }

    try {
      return JSON.parse(storedGames) as Game[];
    } catch {
      this.seedGames();
      return dummyGames;
    }
  }

  static saveGames(games: Game[]): void {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(games));
  }

  static seedGames(): void {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(dummyGames));
  }

  static resetGames(): Game[] {
    this.seedGames();
    return dummyGames;
  }

  static getGameById(gameId: string): Game | undefined {
    return this.getGames().find((game) => game.id === gameId);
  }

  static getGameBySlug(slug: string): Game | undefined {
    return this.getGames().find((game) => game.slug === slug);
  }

  static createGame(game: Game): Game {
    const games = this.getGames();

    this.saveGames([game, ...games]);

    return game;
  }

  static updateGame(gameId: string, updatedGame: Game): Game {
    const games = this.getGames();

    const nextGames = games.map((game) => {
      if (game.id !== gameId) {
        return game;
      }

      return updatedGame;
    });

    this.saveGames(nextGames);

    return updatedGame;
  }

  static deleteGame(gameId: string): void {
    const nextGames = this.getGames().filter((game) => game.id !== gameId);

    this.saveGames(nextGames);
  }

  static isSlugExists(slug: string, ignoredGameId?: string): boolean {
    return this.getGames().some((game) => {
      if (ignoredGameId && game.id === ignoredGameId) {
        return false;
      }

      return game.slug === slug;
    });
  }
}