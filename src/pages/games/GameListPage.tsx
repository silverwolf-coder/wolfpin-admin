import { Edit, PlusCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { GameService } from "../../services/GameService";
import type { Game } from "../../types/game.types";

export function GameListPage() {
  const [games, setGames] = useState<Game[]>(() => GameService.getGames());

  function refreshGames() {
    setGames(GameService.getGames());
  }

  function handleDelete(gameId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus game ini?");

    if (!isConfirmed) {
      return;
    }

    GameService.deleteGame(gameId);
    refreshGames();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset game ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setGames(GameService.resetGames());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Games"
        title="Game Management"
        description="Kelola game yang akan tampil di website customer. Gambar dan banner game juga diatur dari sini."
        action={
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleReset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </span>
            </Button>

            <Link to="/admin/games/create">
              <Button>
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Create Game
                </span>
              </Button>
            </Link>
          </div>
        }
      />

      {games.length === 0 ? (
        <EmptyState
          title="Belum ada game"
          description="Tambahkan game pertama untuk mulai membuat voucher dan package top up."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[90px_1.4fr_1fr_100px_110px_120px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Image</div>
            <div>Game</div>
            <div>Publisher</div>
            <div>Sort</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {games.map((game) => (
              <div
                key={game.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[90px_1.4fr_1fr_100px_110px_120px] xl:items-center"
              >
                <img
                  src={game.imageUrl}
                  alt={game.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />

                <div>
                  <p className="font-black text-white">{game.name}</p>
                  <p className="mt-1 text-xs text-slate-500">/{game.slug}</p>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-400">
                    {game.description}
                  </p>
                </div>

                <div className="text-slate-400">{game.publisher}</div>

                <div className="font-bold text-white">{game.sortOrder}</div>

                <StatusBadge isActive={game.isActive} />

                <div className="flex gap-2">
                  <Link
                    to={`/admin/games/${game.id}/edit`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(game.id)}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-pink-300 transition hover:border-pink-300 hover:bg-pink-400/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}