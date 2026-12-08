export type CatalogItem = {
  slug: string;
  title: string;
  menuLabel?: string;
  summary: string;
  image: string;
  imageAlt: string;
  details?: readonly [string, string][];
  gallery?: readonly { image: string; imageAlt: string }[];
  itinerary?: readonly string[];
};

export const stay = [
  {
    slug: "family-room",
    title: "Family Room",
    summary: "Ruang bersama untuk keluarga yang ingin beristirahat dan menjelajahi Malang.",
    image: "family-room",
    imageAlt: "Ilustrasi kamar keluarga dengan dua tempat tidur",
  },
  {
    slug: "private-room",
    title: "Private Room",
    summary: "Pilihan menginap yang lebih privat untuk tamu solo atau pasangan.",
    image: "private-room",
    imageAlt: "Ilustrasi kamar privat dengan tempat tidur ganda",
  },
  {
    slug: "dormitory",
    title: "Dormitory",
    summary: "Akomodasi bersama untuk backpacker dan rombongan yang datang ke Malang.",
    image: "dormitory",
    imageAlt: "Ilustrasi kamar asrama dengan tempat tidur bertingkat",
  },
] as const satisfies readonly CatalogItem[];

export const roomCategories = stay.map(({ slug }) => slug);
export type RoomCategory = (typeof roomCategories)[number];

export const facilities: readonly CatalogItem[] = [
  {
    slug: "restaurant",
    title: "Restaurant",
    summary: "Tempat menikmati makanan dan minuman selama menginap atau setelah menjelajahi Malang.",
    image: "restaurant",
    imageAlt: "Ilustrasi restoran terbuka di antara pepohonan",
    details: [["Layanan", "Makanan dan minuman"], ["Menu", "Informasi menu akan diperbarui."], ["Jam operasional", "Jadwal akan diperbarui."]],
  },
  {
    slug: "cafe",
    title: "Cafe",
    summary: "Ruang santai untuk menikmati minuman, berbincang, atau beristirahat sejenak.",
    image: "cafe",
    imageAlt: "Ilustrasi meja kayu di kafe terbuka",
    details: [["Layanan", "Minuman dan tempat bersantai"], ["Menu", "Informasi menu akan diperbarui."], ["Jam operasional", "Jadwal akan diperbarui."]],
  },
  {
    slug: "fishing-pond",
    title: "Fishing Pond",
    summary: "Pilihan kegiatan santai di area pemancingan untuk mengisi waktu di D’Bango.",
    image: "fishing-pond",
    imageAlt: "Ilustrasi pengunjung memancing di tepi kolam",
    details: [["Layanan", "Area pemancingan"], ["Peralatan", "Informasi peralatan dan ketentuan akan diperbarui."], ["Jam operasional", "Jadwal akan diperbarui."]],
  },
  {
    slug: "swimming-pool",
    title: "Swimming Pool",
    summary: "Fasilitas kolam renang untuk meluangkan waktu di sela kegiatan menginap.",
    image: "swimming-pool",
    imageAlt: "Ilustrasi kolam renang terbuka dengan pepohonan di sekelilingnya",
    details: [["Layanan", "Kolam renang"], ["Akses", "Informasi akses dan ketentuan kolam akan diperbarui."], ["Jam operasional", "Jadwal akan diperbarui."]],
  },
];

export const explore: readonly CatalogItem[] = [
  {
    slug: "river-heritage",
    title: "River Heritage Tour",
    menuLabel: "River Heritage",
    summary: "Susuri bentang sungai di sekitar D’Bango sambil mengenal sejarah kawasan dan kaitannya dengan kehidupan warga.",
    image: "river-heritage",
    imageAlt: "Ilustrasi susur sungai di antara pepohonan",
    itinerary: [
      "Mulai dengan pengenalan Sungai Bango dan Kali Talang.",
      "Pilih susur sungai dengan berjalan kaki atau jelajahi kawasan dengan sepeda.",
      "Pilihan eksplorasi air mencakup perahu dan rakit botol plastik, sesuai kondisi sungai dan konfirmasi penyelenggara.",
    ],
    details: [["Durasi", "Menyesuaikan rute dan aktivitas."], ["Harga", "Tarif program akan diperbarui."], ["Fasilitas termasuk", "Pendamping, peralatan, dan cakupan layanan dikonfirmasi per keberangkatan."]],
  },
  {
    slug: "east-java-adventure",
    title: "East Java Adventure Tour",
    menuLabel: "East Java Adventure",
    summary: "Jadikan Malang titik berangkat untuk perjalanan menuju Bromo, Tumpak Sewu, atau Ijen.",
    image: "bromo",
    imageAlt: "Ilustrasi perjalanan jip di kawasan Bromo",
    gallery: [
      { image: "tumpak-sewu", imageAlt: "Ilustrasi perjalanan ke air terjun Tumpak Sewu" },
      { image: "ijen", imageAlt: "Ilustrasi perjalanan ke Kawah Ijen" },
    ],
    itinerary: [
      "Bromo Tour mencakup pilihan kunjungan ke kawasan gunung dan lautan pasir.",
      "Tumpak Sewu Tour berfokus pada lanskap air terjun. Pilihan jalur mengikuti kondisi setempat.",
      "Ijen Tour berfokus pada kawasan kawah. Keberangkatan mengikuti akses dan jadwal yang dikonfirmasi.",
    ],
    details: [["Durasi", "Menyesuaikan destinasi yang dipilih."], ["Harga", "Tarif program akan diperbarui."], ["Fasilitas termasuk", "Transportasi, tiket masuk, dan pendamping dikonfirmasi per paket."]],
  },
  {
    slug: "social-cultural",
    title: "Social & Cultural Tour",
    menuLabel: "Social & Cultural",
    summary: "Kenali Malang melalui perjumpaan dengan warga, cerita kampung, dan kegiatan budaya setempat.",
    image: "village-visit",
    imageAlt: "Ilustrasi perjumpaan pengunjung dan warga kampung",
    gallery: [{ image: "local-culture", imageAlt: "Ilustrasi kegiatan budaya bersama warga" }],
    itinerary: [
      "School Visit mencakup pilihan kunjungan ke TK, SD, SMP, atau SMA berdasarkan persetujuan sekolah.",
      "Village Visit mengenalkan lingkungan kampung dan keseharian masyarakat sekitar.",
      "Local Culture Experience memberi ruang untuk mengenal tradisi dan kegiatan lokal yang dijadwalkan bersama tuan rumah.",
    ],
    details: [["Durasi", "Menyesuaikan kegiatan dan jadwal tuan rumah."], ["Harga", "Tarif program akan diperbarui."], ["Fasilitas termasuk", "Pendamping dan materi kegiatan dikonfirmasi setelah rencana kunjungan disepakati."]],
  },
  {
    slug: "malang-city-tour",
    title: "Malang City Tour",
    summary: "Jelajahi cerita kota melalui kawasan heritage, kampung tematik, dan kuliner Malang.",
    image: "malang-city",
    imageAlt: "Ilustrasi suasana jalan di kawasan heritage Malang",
    gallery: [
      { image: "jodipan", imageAlt: "Ilustrasi suasana Kampung Warna-Warni Jodipan" },
      { image: "malang-night", imageAlt: "Ilustrasi suasana wisata kuliner malam" },
    ],
    itinerary: [
      "Awali dari koridor Kayutangan Heritage untuk melihat jejak sejarah Kota Malang.",
      "Masuk ke Kampung Heritage Kajoetangan dan lanjutkan ke Kampung Warna-Warni Jodipan.",
      "Akhiri dengan singgah untuk mencicipi kuliner khas Malang.",
    ],
    details: [["Durasi", "Menyesuaikan rute dan waktu singgah."], ["Harga", "Tarif program akan diperbarui."], ["Fasilitas termasuk", "Transportasi, tiket, dan konsumsi dikonfirmasi per paket."]],
  },
];

export const services: readonly CatalogItem[] = [
  {
    slug: "motorcycle",
    title: "Motorcycle Rental",
    menuLabel: "Motorcycle",
    summary: "Pilihan kendaraan untuk perjalanan singkat di dalam kota maupun rute sekitar Malang.",
    image: "motorcycle",
    imageAlt: "Ilustrasi sepeda motor di kawasan pertokoan",
    details: [["Harga sewa", "Tarif akan diperbarui."], ["Durasi", "Menyesuaikan jadwal sewa yang disepakati."], ["Persyaratan", "Dokumen pengendara dan ketentuan sewa dikonfirmasi saat pemesanan."], ["Fasilitas tambahan", "Informasi helm dan perlengkapan dikonfirmasi saat pemesanan."]],
  },
  {
    slug: "bicycle",
    title: "Bicycle Rental",
    menuLabel: "Bicycle",
    summary: "Pilihan untuk berkeliling santai dan menikmati lingkungan di sekitar D’Bango.",
    image: "bicycle",
    imageAlt: "Ilustrasi rombongan bersepeda di jalan kota",
    details: [["Harga sewa", "Tarif akan diperbarui."], ["Durasi", "Menyesuaikan jadwal sewa yang disepakati."], ["Persyaratan", "Ukuran sepeda dan titik pengambilan dikonfirmasi saat pemesanan."], ["Fasilitas tambahan", "Informasi helm dan perlengkapan dikonfirmasi saat pemesanan."]],
  },
  {
    slug: "car-rental",
    title: "Car Rental",
    summary: "Pilihan perjalanan untuk keluarga atau rombongan dengan tujuan di dalam maupun luar kota.",
    image: "car",
    imageAlt: "Ilustrasi mobil untuk perjalanan rombongan",
    details: [["Harga sewa", "Tarif akan diperbarui."], ["Durasi", "Menyesuaikan rute dan jadwal perjalanan."], ["Persyaratan", "Jumlah penumpang, rute, dan ketentuan sewa dikonfirmasi saat pemesanan."], ["Fasilitas tambahan", "Ketersediaan pengemudi dan layanan tambahan dikonfirmasi saat pemesanan."]],
  },
];
