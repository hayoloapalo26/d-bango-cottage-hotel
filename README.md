# D’Bango River Cottage & Dorm

Website Next.js untuk penginapan, program wisata, dan layanan D’Bango di Malang.

## Jalankan secara lokal

```sh
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Halaman publik dapat ditinjau dengan konfigurasi kontak dan reservasi yang masih kosong.

## Isi informasi klien

### Panel admin

Jalankan `npm run admin:setup -- email-admin@example.com` dengan alamat email pilihan Anda. Simpan kata sandi acak yang ditampilkan satu kali di terminal. Mulai ulang server dan masuk melalui `/admin/login`. Menjalankan perintah lagi mengganti kata sandi dan membatalkan sesi admin dengan kata sandi lama.

Editor mengelompokkan teks dan foto berdasarkan bagian website, termasuk konten katalog dan artikel yang sudah ada. Panel juga menyediakan kontak, warna dasar, dan pemulihan konten bawaan. Untuk kamar yang tersimpan di database, gunakan **Kelola Kamar**. Konten yang sama, seperti nama merek atau logo, diperbarui bersama di lokasi yang memakainya.

Jika PostgreSQL sudah dikonfigurasi, jalankan `npx prisma migrate deploy` sebelum menggunakan editor. Tanpa PostgreSQL, setup mengaktifkan penyimpanan pada `.dbango/content.json` untuk satu proses server lokal. Gunakan PostgreSQL untuk hosting dengan beberapa instance atau filesystem sementara.

### Database PostgreSQL lokal D’Bango

Cluster Windows dalam `.dbango/postgres` menyimpan database `dbango` pada `127.0.0.1:55432`. Jika perlu menjalankan ulang, buka dua terminal. Jalankan `npm run db:local` di terminal pertama dan `npm run dev` di terminal kedua. Buka `http://localhost:3000/admin/login` agar alamat login sesuai dengan `AUTH_URL` di `.env.local`.

Panel kamar memakai PostgreSQL untuk menyimpan foto ketika Vercel Blob belum dikonfigurasi. Data awal berisi pilihan fasilitas. Tambahkan unit kamar dan tarif sebenarnya melalui **Kelola Kamar**.

Simpan cadangan database secara berkala. Direktori `.dbango` dan kredensial lokal dikecualikan dari Git.

- Isi `DBANGO_WHATSAPP` dengan nomor berkode negara, `DBANGO_EMAIL` dengan email reservasi, serta `DBANGO_ADDRESS` dan `DBANGO_MAPS_URL` di `.env`. Formulir akan meneruskan pesan ke WhatsApp atau email setelah saluran tersebut diisi.
- Foto dalam `public/dbango` berasal dari ilustrasi pada brief. Ganti dengan foto yang disetujui klien dan perbarui keterangan di komponen foto. Detail fasilitas, wisata, dan kendaraan tersedia di `lib/catalog.ts`. Konten Journal tersedia di `lib/journal.ts`.
- Untuk mengaktifkan reservasi kamar, isi koneksi PostgreSQL, kredensial Google OAuth, Auth.js, Vercel Blob untuk unggahan admin, dan kunci Midtrans Sandbox sesuai `.env.example`. Jalankan `npx prisma migrate deploy` pada database tujuan agar kolom kategori tersedia. Lengkapi tarif, kapasitas, fasilitas, foto, dan kategori tiap kamar di **Kelola Kamar**.
- Saat mengaktifkan login pada server sendiri, atur `AUTH_URL` ke alamat website yang dipakai pengunjung dan daftarkan URL callback Google yang sesuai. [Dokumentasi deployment Auth.js](https://authjs.dev/getting-started/deployment)

## Pemeriksaan

```sh
npm run lint
npx tsc --noEmit
npm run build
```
