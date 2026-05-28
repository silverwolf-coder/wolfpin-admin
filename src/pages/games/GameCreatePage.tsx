import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GameForm } from "../../components/games/GameForm";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { GameService } from "../../services/GameService";
import type { GameForm as GameFormType, GameValidationResult } from "../../types/game.types";

const initialForm: GameFormType = {
  name: "",
  slug: "",
  publisher: "",
  description: "",
  imageUrl: "",
  bannerUrl: "",
  isActive: true,
  sortOrder: 1,
};

export function GameCreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<GameFormType>(initialForm);
  const [errors, setErrors] = useState<GameValidationResult["errors"]>({});

  function handleChange(
    field: keyof GameFormType,
    value: string | number | boolean
  ) {
    setForm((previousForm) => {
      const nextForm = {
        ...previousForm,
        [field]: value,
      };

      if (field === "name") {
        nextForm.slug = GameService.generateSlug(String(value));
      }

      return nextForm;
    });

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit() {
    const validation = GameService.validateGameForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    GameService.createGame(form);
    navigate("/admin/games");
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Create Game"
        title="Tambah Game Baru"
        description="Tambahkan game baru beserta gambar card dan banner. Data masih tersimpan di localStorage."
      />

      <GameForm
        form={form}
        errors={errors}
        submitLabel="Create Game"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}