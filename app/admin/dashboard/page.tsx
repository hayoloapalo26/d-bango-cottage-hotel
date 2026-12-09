import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { saveContent } from "@/lib/cms-actions";
import { cmsAssetUrl, editorSections } from "@/lib/cms-fields";
import { cmsWritable, readContent } from "@/lib/cms-store";

export const metadata = { title: "Editor Website" };
const pageSize = 12;
type Search = { section?: string; query?: string; page?: string; status?: string };

export default async function Dashboard({ searchParams }: { searchParams: Promise<Search> }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  if (session.user.role !== "admin") redirect("/");
  const params = await searchParams;
  const sectionNames = Object.keys(editorSections);
  const section = sectionNames.includes(params.section ?? "") ? params.section! : sectionNames[0];
  const query = typeof params.query === "string" ? params.query.trim().slice(0, 120) : "";
  let available = cmsWritable();
  const content = await readContent().catch(() => {
    available = false;
    return {} as Record<string, string>;
  });
  const fields = editorSections[section].filter((field) =>
    (field.label ?? field.value).toLowerCase().includes(query.toLowerCase()) ||
    (field.kind === "text" && content[field.key]?.toLowerCase().includes(query.toLowerCase()))
  );
  const total = Math.max(1, Math.ceil(fields.length / pageSize));
  const page = Math.min(total, Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1));

  return (
    <div className="site-container site-section">
      <div className="section-heading">
        <div><p className="eyebrow">Admin D’Bango</p><h1 className="text-4xl font-semibold">Editor website</h1><p>Pilih bagian dan simpan perubahannya untuk menayangkannya di website.</p></div>
        <div className="flex flex-wrap gap-2">
          <Link href="/" className="button button-outline">Lihat Website</Link>
          <Link href="/admin/journal" className="button button-outline">Kelola Journal</Link>
          {process.env.POSTGRES_PRISMA_URL && <Link href="/admin/room" className="button button-outline">Kelola Kamar</Link>}
          <form action={async () => { "use server"; await signOut({ redirectTo: "/admin/login" }); }}>
            <button className="button button-outline" type="submit">Keluar</button>
          </form>
        </div>
      </div>
      <nav className="topic-links" aria-label="Bagian editor">
        {sectionNames.map((name) => <Link key={name} href={{ query: { section: name } }} aria-current={section === name ? "page" : undefined}>{name}</Link>)}
      </nav>
      <form method="get" className="form-fields mb-6 max-w-xl">
        <input type="hidden" name="section" value={section} />
        <label>Cari di {section}<input name="query" defaultValue={query} maxLength={120} placeholder="Cari teks atau nama foto" /></label>
        <button type="submit" className="button button-outline w-fit">Cari</button>
      </form>
      {!available && <p className="notice mb-6">Penyimpanan belum tersedia. Periksa konfigurasi dan migrasi konten.</p>}
      {params.status === "saved" && <p role="status" className="notice mb-6">Perubahan sudah ditayangkan.</p>}
      {params.status === "error" && <p role="alert" className="form-error mb-6">Perubahan gagal disimpan. Periksa format, ukuran, dan pengaturan penyimpanan.</p>}
      {!fields.length && <p className="notice">Tidak ada konten yang cocok dengan pencarian ini.</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {fields.slice((page - 1) * pageSize, page * pageSize).map((field) => {
          const changed = Object.hasOwn(content, field.key);
          const action = saveContent.bind(null, section, field.key, query, page);
          return (
            <form key={field.key} className="form-panel form-fields m-0" action={action}>
              {field.kind === "image" ? (
                <>
                  <div className="site-photo aspect-video">
                    <Image src={changed ? cmsAssetUrl(field.value) : field.value} alt={field.value.split("/").pop() ?? "Foto"} fill unoptimized sizes="(max-width: 740px) 100vw, 50vw" />
                  </div>
                  <label>Ganti foto {field.value.split("/").pop()}<input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
                  <small>JPG, PNG, WebP, atau AVIF hingga 5 MB.</small>
                </>
              ) : (
                <label>
                  {field.label ?? field.value}
                  {field.kind === "color" ? <input name="value" type="color" defaultValue={content[field.key] ?? field.value} />
                    : <textarea name="value" maxLength={5000} rows={field.value.length > 90 ? 4 : 2} defaultValue={content[field.key] ?? field.value} />}
                </label>
              )}
              <div className="form-actions">
                <button className="button button-primary" type="submit" disabled={!available}>Simpan</button>
                {changed && <button className="button button-outline" name="operation" value="reset" type="submit" disabled={!available}>Pulihkan bawaan</button>}
              </div>
            </form>
          );
        })}
      </div>
      {total > 1 && <nav className="topic-links mt-6" aria-label="Halaman editor">
        {page > 1 && <Link href={{ query: { section, query, page: page - 1 } }}>Sebelumnya</Link>}
        <span className="self-center">Halaman {page} dari {total}</span>
        {page < total && <Link href={{ query: { section, query, page: page + 1 } }}>Selanjutnya</Link>}
      </nav>}
    </div>
  );
}
