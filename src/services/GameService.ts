import { GameRepository } from "../repositories/GameRepository";
import type { Game, GameForm, GameValidationResult } from "../types/game.types";
import { slugify } from "../utils/slugify";

function getNow(): string {
  return new Date().toISOString();
}

export class GameService {
  static getGames(): Game[] {
    return GameRepository.getGames().sort(
      (firstGame, secondGame) => firstGame.sortOrder - secondGame.sortOrder
    );
  }

  static getActiveGames(): Game[] {
    return this.getGames().filter((game) => game.isActive);
  }

  static getGameById(gameId: string): Game | undefined {
    return GameRepository.getGameById(gameId);
  }

  static createGame(form: GameForm): Game {
    const now = getNow();

    const newGame: Game = {
      id: `game-${Date.now()}`,
      name: form.name,
      slug: form.slug,
      publisher: form.publisher,
      description: form.description,
      imageUrl: form.imageUrl,
      bannerUrl: form.bannerUrl,
      isActive: form.isActive,
      sortOrder: Number(form.sortOrder),
      createdAt: now,
      updatedAt: now,
    };

    return GameRepository.createGame(newGame);
  }

  static updateGame(gameId: string, form: GameForm): Game {
    const currentGame = GameRepository.getGameById(gameId);

    if (!currentGame) {
      throw new Error("Game tidak ditemukan.");
    }

    const updatedGame: Game = {
      ...currentGame,
      name: form.name,
      slug: form.slug,
      publisher: form.publisher,
      description: form.description,
      imageUrl: form.imageUrl,
      bannerUrl: form.bannerUrl,
      isActive: form.isActive,
      sortOrder: Number(form.sortOrder),
      updatedAt: getNow(),
    };

    return GameRepository.updateGame(gameId, updatedGame);
  }

  static deleteGame(gameId: string): void {
    GameRepository.deleteGame(gameId);
  }

  static resetGames(): Game[] {
    return GameRepository.resetGames();
  }

  static generateSlug(value: string): string {
    return slugify(value);
  }

  static validateGameForm(
    form: GameForm,
    ignoredGameId?: string
  ): GameValidationResult {
    const errors: GameValidationResult["errors"] = {};

    if (!form.name.trim()) {
      errors.name = "Nama game wajib diisi.";
    }

    if (!form.slug.trim()) {
      errors.slug = "Slug wajib diisi.";
    }

    if (form.slug && GameRepository.isSlugExists(form.slug, ignoredGameId)) {
      errors.slug = "Slug sudah digunakan game lain.";
    }

    if (!form.publisher.trim()) {
      errors.publisher = "Publisher wajib diisi.";
    }

    if (!form.description.trim()) {
      errors.description = "Deskripsi wajib diisi.";
    }

    if (!form.imageUrl.trim()) {
      errors.imageUrl = "Image URL wajib diisi.";
    }

    if (!form.bannerUrl.trim()) {
      errors.bannerUrl = "Banner URL wajib diisi.";
    }

    if (Number(form.sortOrder) < 0) {
      errors.sortOrder = "Sort order tidak boleh negatif.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}