import { SectionHeader } from "../components/ui/SectionHeader";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div>
      <SectionHeader
        eyebrow="Coming Soon"
        title={title}
        description={description}
      />

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-300">
          Module Placeholder
        </p>

        <h2 className="mt-3 text-3xl font-black text-white">
          {title} akan dibuat di part berikutnya
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
          Halaman ini sengaja dibuat dulu supaya route admin lengkap dan tidak
          error.
        </p>
      </div>
    </div>
  );
}