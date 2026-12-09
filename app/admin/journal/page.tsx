import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { journalCategories } from "@/lib/journal";
import { getAllJournalArticles } from "@/lib/journal-store";
import {
  createJournalArticle,
  deleteJournalArticle,
  togglePinJournalArticle,
} from "@/lib/journal-actions";

export const metadata = { title: "Kelola Journal & News" };

export default async function AdminJournalPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  if (session.user.role !== "admin") redirect("/");

  const params = await searchParams;
  const articles = await getAllJournalArticles(true);

  return (
    <div className="site-container site-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Admin D’Bango</p>
          <h1 className="text-4xl font-semibold">Kelola Journal &amp; News</h1>
          <p>Tambah artikel baru dan pin artikel unggulan untuk ditampilkan di slideshow.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/dashboard" className="button button-outline">
            Editor Website
          </Link>
          <Link href="/journal" className="button button-outline">
            Lihat Journal
          </Link>
        </div>
      </div>

      {params.status === "saved" && (
        <p role="status" className="notice mb-6">
          Artikel journal baru berhasil ditambahkan dan ditayangkan!
        </p>
      )}
      {params.status === "error" && (
        <p role="alert" className="form-error mb-6">
          Gagal menyimpan artikel. Pastikan judul, ringkasan, dan isi artikel terisi lengkap.
        </p>
      )}

      <div className="grid gap-8 lg:grid-cols-[400px_1fr] items-start">
        <form action={createJournalArticle} className="form-panel form-fields">
          <h2 className="text-xl font-semibold">Tambah Artikel / News Baru</h2>
          <label>
            Judul Artikel
            <input
              type="text"
              name="title"
              required
              maxLength={140}
              placeholder="Contoh: Festival Sungai Bango 2026"
            />
          </label>
          <label>
            Kategori
            <select name="category" defaultValue="history">
              {journalCategories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.title} ({cat.label})
                </option>
              ))}
            </select>
          </label>
          <label>
            URL Foto (opsional)
            <input
              type="text"
              name="image"
              placeholder="/dbango/malang-city.webp"
            />
          </label>
          <label>
            Ringkasan Singkat
            <textarea
              name="summary"
              required
              rows={2}
              maxLength={280}
              placeholder="Ringkasan singkat yang muncul di kartu slideshow..."
            />
          </label>
          <label>
            Isi Artikel Lengkap (pisahkan paragraf dengan Enter 2x)
            <textarea
              name="content"
              required
              rows={5}
              placeholder="Tulis isi lengkap artikel atau berita di sini..."
            />
          </label>
          <label className="flex items-center gap-2 cursor-pointer" style={{ flexDirection: "row" }}>
            <input type="checkbox" name="pinned" className="w-4 h-4" />
            <span>Pin sebagai artikel unggulan (tampil paling awal)</span>
          </label>
          <button type="submit" className="button button-primary w-full">
            Publikasikan Artikel
          </button>
        </form>

        <div className="grid gap-4">
          <h2 className="text-xl font-semibold">
            Daftar Artikel ({articles.length})
          </h2>
          {articles.map((article) => {
            const togglePin = togglePinJournalArticle.bind(null, article.slug);
            const removeArticle = deleteJournalArticle.bind(null, article.slug);
            return (
              <div
                key={article.slug}
                className="form-panel flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
              >
                <div className="flex gap-4 items-center">
                  <Image
                    src={article.image.startsWith("/") || article.image.startsWith("http") ? article.image : `/dbango/${article.image}.webp`}
                    alt={article.imageAlt}
                    width={96}
                    height={68}
                    className="rounded-sm object-cover shrink-0"
                    style={{ width: 96, height: 68 }}
                  />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {article.pinned && (
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: "999px",
                            background: "#dac194",
                            color: "#253a2f",
                          }}
                        >
                          PINNED / UNGGULAN
                        </span>
                      )}
                      {article.custom && (
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            padding: "2px 8px",
                            borderRadius: "999px",
                            background: "#dce2ce",
                            color: "#253a2f",
                          }}
                        >
                          ARTIKEL ADMIN
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg mt-1">{article.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{article.summary}</p>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <form action={togglePin}>
                    <button
                      type="submit"
                      className={article.pinned ? "button button-primary" : "button button-outline"}
                    >
                      {article.pinned ? "Unpin" : "Pin Unggulan"}
                    </button>
                  </form>
                  {article.custom && (
                    <form action={removeArticle}>
                      <button type="submit" className="button button-outline">
                        Hapus
                      </button>
                    </form>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
