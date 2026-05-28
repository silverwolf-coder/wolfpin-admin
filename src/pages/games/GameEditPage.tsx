import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { GameForm } from "../../components/games/GameForm";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { GameService } from "../../services/GameService";
import type { GameForm as GameFormType, GameValidationResult } from "../../types/game.types";

export function GameEditPage() {
  const navigate = useNavigate();
  const { gameId } = useParams();

  const game = gameId ? GameService.getGameById(gameId) : undefined;

  const [form, setForm] = useState<GameFormType>(() => ({
    name: game?.name ?? "",
    slug: game?.slug ?? "",
    publisher: game?.publisher ?? "",
    description: game?.description ?? "",
    imageUrl: game?.imageUrl ?? "",
    bannerUrl: game?.bannerUrl ?? "",
    isActive: game?.isActive ?? true,
    sortOrder: game?.sortOrder ?? 1,
  }));

  const [errors, setErrors] = useState<GameValidationResult["errors"]>({});

  function handleChange(
    field: keyof GameFormType,
    value: string | number | boolean
  ) {
    setForm((previousForm) => ({
      ...previousForm,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit() {
    if (!gameId) {
      return;
    }

    const validation = GameService.validateGameForm(form, gameId);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    GameService.updateGame(gameId, form);
    navigate("/admin/games");
  }

  if (!game) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Game Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Game tidak ditemukan
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Game mungkin sudah dihapus dari localStorage.
        </p>

        <Link to="/admin/games" className="mt-6 inline-block">
          <Button>Kembali ke Games</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Edit Game"
        title={`Edit ${game.name}`}
        description="Update data game, gambar card, banner, status aktif, dan sort order."
      />

      <GameForm
        form={form}
        errors={errors}
        submitLabel="Save Changes"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}