export const journalCategories = [
  { slug: "history", label: "History", title: "Malang History", summary: "Jejak perkembangan kota dan cerita kawasan seperti Sawojajar." },
  { slug: "river-heritage", label: "River & Heritage", title: "River & Heritage", summary: "Sungai Bango, Kali Talang, serta hubungan air dan kehidupan warga." },
  { slug: "destinations", label: "Destinations", title: "Explore Malang", summary: "Panduan mengenal kawasan heritage, kampung tematik, dan museum." },
  { slug: "culinary", label: "Culinary", title: "Taste of Malang", summary: "Cerita tentang bakso, rawon, orem-orem, dan kuliner khas kota." },
  { slug: "culture", label: "Culture", title: "Culture & People", summary: "Tradisi, kesenian, dan keseharian warga Malang." },
] as const;

type JournalArticle = {
  slug: string;
  category: (typeof journalCategories)[number]["slug"];
  title: string;
  image: string;
  imageAlt: string;
  summary: string;
  sections: readonly { title: string; paragraphs: readonly string[] }[];
  sources: readonly { label: string; href: string }[];
};

export const journalArticles: readonly JournalArticle[] = [
  {
    slug: "membaca-jejak-kota-malang",
    category: "history",
    title: "Membaca jejak Kota Malang",
    image: "malang-archive",
    imageAlt: "Ilustrasi foto hitam putih kawasan perkotaan",
    summary: "Dari Tugu dan stasiun hingga Kayutangan, bangunan lama membantu kita melihat bagaimana Malang tumbuh.",
    sections: [
      { title: "Mulai dari pusat kota", paragraphs: [
        "Berdiri di sekitar Tugu memberi cara sederhana untuk membaca pusat Malang. Di satu kawasan ada gedung Balai Kota dan stasiun. Berjalanlah di ruang publik di sekitarnya dan amati bagaimana taman, bangunan pemerintahan, dan simpul perjalanan saling terhubung.",
        "Lanjutkan ke Kayutangan dan perhatikan bangunan di sepanjang koridor jalan, lalu bandingkan dengan rumah-rumah di gang kampung. Cara sebuah bangunan digunakan hari ini juga bagian dari ceritanya. Toko, kedai, dan rumah tinggal memperlihatkan bagaimana kawasan lama terus dipakai.",
      ] },
      { title: "Dari pusat kota ke Sawojajar", paragraphs: [
        "Untuk melihat sisi lain perkembangan Malang, lanjutkan pengamatan ke Sawojajar. Perhatikan bagaimana permukiman, jalan, dan ruang sehari-hari tersusun di kawasan tersebut. Gunakan peta dan arsip untuk membandingkan perubahan sebelum menarik kesimpulan tentang umur suatu jalan atau bangunan.",
      ] },
    ],
    sources: [{ label: "Sejarah Malang, Pemerintah Kota Malang", href: "https://malangkota.go.id/sejarah-malang/" }],
  },
  {
    slug: "dari-sungai-ke-saluran-irigasi",
    category: "river-heritage",
    title: "Dari sungai ke saluran irigasi",
    image: "river-archive",
    imageAlt: "Ilustrasi foto hitam putih bangunan air dan aliran sungai",
    summary: "Sungai Bango, Kali Talang, dan kawasan Kalisari membuka cara lain untuk mengenal bentang alam Malang.",
    sections: [
      { title: "Mengikuti jejak air", paragraphs: [
        "Dari kawasan D’Bango, Sungai Bango dan Kali Talang menjadi titik awal untuk memperhatikan bagaimana air membentuk tepian kampung. Lihat perubahan vegetasi, bentuk tepi sungai, dan pertemuan jalur air dengan ruang yang dipakai warga.",
        "Dalam kajian irigasi Kedungkandang, Kali Bango disebut ikut memasok air melalui saluran suplisi Kalisari. Hubungan itu memperlihatkan bagaimana satu aliran dapat berperan dalam jaringan yang lebih luas. Bendung Kalisari menjadi salah satu topik untuk ditelusuri lebih lanjut melalui peta dan arsip setempat.",
      ] },
      { title: "Membaca fungsi bendung", paragraphs: [
        "Saat melihat sebuah bendung dari jalur publik, coba perhatikan dari mana air datang dan ke mana saluran membawanya. Pertanyaan sederhana ini membantu menghubungkan bangunan air dengan kebutuhan lahan di sekitarnya. Untuk memahami perubahan dari waktu ke waktu, bandingkan arsip, peta, dan cerita warga.",
      ] },
    ],
    sources: [{ label: "Kajian alokasi air irigasi Kedungkandang, portal Garuda", href: "https://download.garuda.kemdikbud.go.id/article.php?article=625653&title=ANALISA+TINGKAT+EFISIENSI+ALOKASI+AIR+IRIGASI+DI+KEDUNGKANDANG+MALANG&val=7367" }],
  },
  {
    slug: "sehari-di-kayutangan-dan-jodipan",
    category: "destinations",
    title: "Sehari di Kayutangan dan Jodipan",
    image: "jodipan",
    imageAlt: "Ilustrasi gang dan rumah berwarna-warni di Jodipan",
    summary: "Susun perjalanan singkat dari koridor heritage ke permukiman warna-warni di tepian Brantas.",
    sections: [
      { title: "Pagi di Kayutangan", paragraphs: [
        "Mulailah dari koridor Kayutangan, lalu sisihkan waktu untuk masuk ke Kampung Heritage Kajoetangan. Wajah kampung paling mudah dibaca dengan berjalan kaki. Amati fasad rumah dari jalur umum, mampir ke usaha warga, dan minta izin jika ingin mengambil foto dari dekat.",
      ] },
      { title: "Lanjut ke Jodipan", paragraphs: [
        "Di tepian Brantas, Kampung Warna-Warni Jodipan menawarkan pemandangan yang berbeda. Beri waktu untuk berjalan di gang dan melihat mural. Bila masih punya waktu, tambahkan kunjungan museum di Malang dan cek jam buka langsung sebelum berangkat.",
      ] },
    ],
    sources: [
      { label: "Kampung Kayutangan, Pemerintah Kota Malang", href: "https://malangkota.go.id/2021/08/05/pesona-dan-cerita-bangunan-tua-kampung-kayutangan-malang/" },
      { label: "Kampung Warna-Warni Jodipan, Pemerintah Kota Malang", href: "https://malangkota.go.id/2016/09/05/kampung-warna-warni-jadi-ikon-wisata-baru-kota-malang/" },
    ],
  },
  {
    slug: "tiga-mangkuk-khas-malang",
    category: "culinary",
    title: "Tiga mangkuk untuk mengenal Malang",
    image: "bakso-malang",
    imageAlt: "Ilustrasi suasana warung bakso di Malang",
    summary: "Bakso, rawon, dan orem-orem memberi tiga alasan untuk menyisihkan waktu makan saat berkeliling.",
    sections: [
      { title: "Bakso dan rawon", paragraphs: [
        "Mulai dari bakso Malang. Satu mangkuk bisa memadukan bakso, tahu, pangsit, atau gorengan, mengikuti pilihan tiap warung. Cicipi kuahnya sebelum menambahkan sambal dan perhatikan bagaimana gorengan mengubah tekstur setiap suapan.",
        "Untuk makan berikutnya, cari rawon dengan kuah gelap dari kluwek. Rawon punya tempat dalam kuliner Jawa Timur dan mudah dijadikan pilihan makan siang saat berada di Malang. Tiap warung memiliki racikan dan pelengkapnya sendiri.",
      ] },
      { title: "Sisakan ruang untuk orem-orem", paragraphs: [
        "Orem-orem mempertemukan ketupat atau lontong dengan olahan tempe berkuah santan. Jika waktu terbatas, pilih warung yang searah dengan rute jalan kaki. Pasar dan gang kampung memberi kesempatan untuk mengenal jajanan lain di sela perjalanan.",
      ] },
    ],
    sources: [
      { label: "Makanan khas Malang, Indonesia Travel", href: "https://www.indonesia.travel/id/id/travel-ideas/gastronomy/makanan-khas-malang2" },
      { label: "Rawon, Indonesia Travel", href: "https://www.indonesia.travel/id/id/destination/java/east-java/rawon" },
      { label: "Orem-orem, Pemerintah Kota Malang", href: "https://malangkota.go.id/2021/12/31/kuliner-legenda-orem-orem-arema-eksis-hingga-kini/" },
    ],
  },
  {
    slug: "berkunjung-ke-kampung-warga",
    category: "culture",
    title: "Berkunjung ke kampung yang hidup",
    image: "malang-market",
    imageAlt: "Ilustrasi aktivitas warga dan pengunjung di pasar",
    summary: "Kenali Malang dari usaha kecil, kegiatan warga, dan cara menghargai ruang sehari-hari mereka.",
    sections: [
      { title: "Kenali keseharian tuan rumah", paragraphs: [
        "Di Kayutangan, usaha rumahan memberi kesempatan untuk berjumpa dengan warga. Mampirlah untuk membeli kudapan atau minuman dan tanyakan ceritanya bila suasana memungkinkan. Kegiatan seperti pasar warga, pertunjukan, atau lokakarya bisa menjadi alasan untuk kembali di hari lain.",
      ] },
      { title: "Datang dengan rasa ingin tahu", paragraphs: [
        "Jika berkunjung bersama rombongan, sepakati waktu dan jumlah peserta dengan tuan rumah. Ikuti jalur yang ditunjukkan dan minta izin sebelum memotret orang. Untuk kunjungan sekolah, ikuti pengaturan pihak sekolah dan utamakan kenyamanan para murid.",
      ] },
    ],
    sources: [{ label: "Pasar Krempyeng Kajoetangan, Pemerintah Kota Malang", href: "https://malangkota.go.id/2019/10/27/kampung-heritage-kajoetangan-kini-miliki-pasar-krempyeng/" }],
  },
];
