import { Edit, PlusCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { BannerService } from "../../services/BannerService";
import type { Banner } from "../../types/banner.types";

export function BannerListPage() {
  const [banners, setBanners] = useState<Banner[]>(() =>
    BannerService.getBanners()
  );

  function refreshBanners() {
    setBanners(BannerService.getBanners());
  }

  function handleDelete(bannerId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus banner ini?");

    if (!isConfirmed) {
      return;
    }

    BannerService.deleteBanner(bannerId);
    refreshBanners();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset banner ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setBanners(BannerService.resetBanners());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Banners"
        title="Banner Management"
        description="Kelola banner homepage, promo, checkout, dashboard, dan game detail."
        action={
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleReset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </span>
            </Button>

            <Link to="/admin/banners/create">
              <Button>
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Create Banner
                </span>
              </Button>
            </Link>
          </div>
        }
      />

      {banners.length === 0 ? (
        <EmptyState
          title="Belum ada banner"
          description="Tambahkan banner pertama untuk customer website."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[140px_1.3fr_1fr_1fr_110px_120px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Image</div>
            <div>Banner</div>
            <div>Placement</div>
            <div>Period</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {banners.map((banner) => (
              <div
                key={banner.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[140px_1.3fr_1fr_1fr_110px_120px] xl:items-center"
              >
                <img
                  src={banner.imageUrl}
                  alt={banner.title}
                  className="h-20 w-32 rounded-2xl object-cover"
                />

                <div>
                  <p className="font-black text-white">{banner.title}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {banner.subtitle}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-400">
                    {banner.description}
                  </p>
                </div>

                <div className="font-bold text-cyan-300">
                  {banner.placement}
                </div>

                <div className="text-slate-400">
                  <p>{banner.startsAt}</p>
                  <p>{banner.endsAt}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Sort: {banner.sortOrder}
                  </p>
                </div>

                <StatusBadge isActive={banner.isActive} />

                <div className="flex gap-2">
                  <Link
                    to={`/admin/banners/${banner.id}/edit`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(banner.id)}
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