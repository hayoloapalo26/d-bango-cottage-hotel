import { stay } from "@/lib/catalog";

export default function CategorySelect({ category, error }: { category?: string | null; error?: string[] }) {
  return (
    <div className="mb-4">
      <label htmlFor="room-category" className="block mb-1 font-medium">Kategori kamar</label>
      <select id="room-category" name="category" defaultValue={category ?? ""} className="py-2 px-4 rounded-sm border border-gray-400 w-full">
        <option value="">Belum ditetapkan</option>
        {stay.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
      </select>
      {error && <p role="alert" className="text-sm text-red-700">{error.join(" ")}</p>}
    </div>
  );
}
