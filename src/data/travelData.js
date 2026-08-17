// ============================================================================
// DATA MASTER & KATALOG UTAMA LIGHT WATER TOUR & TRAVEL
// ----------------------------------------------------------------------------
// Berisi informasi profil perusahaan, nomor izin resmi Kemenag RI,
// katalog paket Umroh & Haji Khusus, artikel blog, serta galeri dokumentasi.
// ============================================================================

export const companyInfo = {
  name: "PT. Light Water",
  brandName: "Light Water Tour & Travel",

  tagline: "Biro Perjalanan Umroh & Haji Plus Terpercaya di Jambi",
  logoUrl: "/logo-white-stroke.png",
  establishedYear: 2008,
  yearsOfExperience: 18,
  address: "Jl. Dr. Abdul Rachman Saleh, The Hok, Kec. Jambi Selatan, Kota Jambi 36138",
  phone: "0813-7806-1188",
  bookingPhone: "0813-7781-7623",
  waNumber: "6281378061188",
  email: "lightwater_tours@yahoo.com",
  operatingHours: "Senin - Sabtu: 08.00 - 17.00 WIB",
  legalities: [
    { label: "Izin PPIU Kemenag", code: "No. 9120202871144", status: "Terverifikasi Aktif", icon: "ShieldCheck" },
    { label: "Izin PIHK (Haji Plus)", code: "No. 415/2021", status: "Terverifikasi Aktif", icon: "Award" },
    { label: "Anggota Resmi", code: "AMPHURI & ASITA", status: "Mitra Resmi", icon: "CheckCircle2" },
    { label: "Sertifikasi Airline", code: "Agent Resmi Garuda & Saudia", status: "5-Star Partner", icon: "Plane" },
  ],
  usps: [
    {
      title: "5-Star Airlines",
      desc: "Terbang langsung dengan Garuda Indonesia & Saudia Airlines",
      icon: "PlaneTakeoff",
    },
    {
      title: "Hotel Depan Masjid",
      desc: "Akses selangkah ke Masjidil Haram & Masjid Nabawi (Bintang 5)",
      icon: "Building2",
    },
    {
      title: "Program Khusus",
      desc: "Rute favorit 'Mekkah dulu, baru Madinah' untuk kekhusyukan maksimal",
      icon: "Sparkles",
    },
    {
      title: "Audio Guide Manasik",
      desc: "Bimbingan ibadah terlengkap dengan teknologi audio receiver jemaah",
      icon: "Headphones",
    },
    {
      title: "Garansi All-In",
      desc: "Termasuk biaya paspor, visa, perlengkapan & tour tanpa biaya tersembunyi",
      icon: "ShieldAlert",
    },
  ]
};

export const packagesData = [
  {
    id: "umroh-vip",
    title: "Paket Umroh VIP Bintang 5",
    category: "VIP",
    badge: "Paling Populer",
    duration: "12 Hari",
    airline: "Saudia Airlines / Garuda Indonesia (Direct)",
    hotelMakkah: "Pullman Zamzam / Al Safwa Hotel (⭐️5)",
    hotelMadinah: "Grand Millennium Al Haram / Leader Muna Kareem (⭐️5)",
    brosurUrl: "/images/BROSUR-202646.jpg",
    prices: {
      quad: 45000000,
      triple: 48500000,
      double: 52000000,
    },
    remainingSeats: 6,
    totalSeats: 45,
    departureDates: ["12 September 2026", "10 Oktober 2026", "14 November 2026"],
    highlights: [
      "Hotel Bintang 5 persis di pelataran Masjidil Haram & Nabawi",
      "Penerbangan Langsung (Direct Flight) Garuda / Saudia",
      "Makan buffet menu Indonesia 3x sehari",
      "Audio Guide Wireless selama Thawaf & Sai",
      "Ziarah Lanjutan Makkah & Madinah Al Munawwarah",
      "Termasuk paspor, visa, & perlengkapan premium 12 item"
    ],
    itinerary: [
      { day: 1, title: "Keberangkatan Jambi - Jakarta - Jeddah", desc: "Berkumpul di Bandara Sultan Thaha Jambi menuju Soekarno-Hatta, dilanjutkan penerbangan ke Jeddah." },
      { day: 2, title: "Tiba di Makkah - Umroh Pertama", desc: "Check-in hotel Pullman Zamzam / Al Safwa Makkah, istirahat sejenak lalu melaksanakan Ibadah Umroh Pertama (Thawaf, Sai, Tahallul)." },
      { day: 3, title: "Memperbanyak Ibadah di Masjidil Haram", desc: "Program mandiri & ceramah hikmah ibadah bersama Pembimbing Ibadah." },
      { day: 4, title: "Ziarah Kota Makkah & Jabal Rahmah", desc: "Mengunjungi Jabal Thawr, Jabal Rahmah, Arafah, Mina, & Muzdalifah serta mengambil Miqat Umroh Kedua." },
      { day: 5, title: "Ibadah Khusyuk Makkah", desc: "Memperbanyak thafaw & shalat di pelataran Masjidil Haram." },
      { day: 6, title: "Perjalanan Makkah ke Madinah", desc: "Check-out hotel Makkah, perjalanan bus executive ke hotel Grand Millennium / Leader Muna Madinah." },
      { day: 7, title: "Ziarah Raudhah Syarifah & Masjid Nabawi", desc: "Ziarah ke Raudhah (Taman Surga) & Makam Rasulullah SAW serta para Sahabat." },
      { day: 8, title: "Ziarah Kota Madinah", desc: "Mengunjungi Masjid Quba, Perkebunan Kurma, Jabal Uhud, dan Masjid Qiblatain." },
      { day: 9, title: "Ibadah Khusyuk Masjid Nabawi", desc: "Memperbanyak shalat berjamaah & dzikir di Masjid Nabawi." },
      { day: 10, title: "Persiapan Kepulangan & Shopping Souvenir", desc: "Kegiatan mandiri jemaah dan belanja oleh-oleh di Kota Madinah." },
      { day: 11, title: "Tawaf Wada' & Kepulangan ke Indonesia", desc: "Persiapan check-out dan transfer ke Bandara Madinah/Jeddah." },
      { day: 12, title: "Tiba di Tanah Air (Jambi)", desc: "Insya Allah tiba dengan selamat di Jambi dan mendapat predikat Umroh Maqboolah." }
    ]
  },
  {
    id: "umroh-hemat",
    title: "Paket Umroh Hemat (Ummat)",
    category: "Ummat",
    badge: "Pilihan Ummat",
    duration: "12 Hari",
    airline: "Saudia Airlines / Garuda Indonesia",
    hotelMakkah: "Elaf Kindi / Royal Majestik (⭐️4)",
    hotelMadinah: "Mirage Al Salam / Surfah (⭐️4)",
    brosurUrl: "/images/BROSUR-202647.jpg",
    prices: {
      quad: 35500000,
      triple: 37500000,
      double: 39500000,
    },
    remainingSeats: 5,
    totalSeats: 50,
    departureDates: ["28 September 2026", "25 Oktober 2026"],
    highlights: [
      "Program Umroh Hemat Berstandar Pelayanan Resmi Light Water",
      "Fasilitas lengkap & pembimbing berpengalaman penuh dari Jambi",
      "Transportasi Bus AC Executive selama di Saudi Arabia",
      "Termasuk paspor, visa umroh, & perlengkapan jemaah",
      "Pendampingan Raudhah & Ziarah Makkah-Madinah"
    ],
    itinerary: [
      { day: 1, title: "Keberangkatan Jemaah Jambi", desc: "Penerbangan dari Jambi ke Jakarta & lanjut ke Jeddah." },
      { day: 2, title: "Tiba Makkah & Pelaksanaan Umroh Utama", desc: "Check in hotel & pelaksanaan ibadah umroh pertama." },
      { day: 3, title: "Ibadah Mandiri Makkah", desc: "Memperbanyak shalat di Masjidil Haram." },
      { day: 4, title: "Ziarah Kota Makkah", desc: "Mengunjungi Arafah, Mina, Muzdalifah, & Jabal Rahmah." },
      { day: 5, title: "Ibadah Khusyuk Makkah", desc: "Program ceramah & iktikaf mandiri." },
      { day: 6, title: "Menuju Kota Madinah", desc: "Perjalanan bus AC Executive ke Madinah Al Munawwarah." },
      { day: 7, title: "Ziarah Raudhah & Masjid Nabawi", desc: "Bimbingan Raudhah & shalat berjamaah di Nabawi." },
      { day: 8, title: "Ziarah Kota Madinah", desc: "Mengunjungi Masjid Quba & Pasar Kurma." },
      { day: 9, title: "Ibadah Mandiri Madinah", desc: "Memperbanyak shalat 40 waktu di Masjid Nabawi." },
      { day: 10, title: "Persiapan Packing & Kepulangan", desc: "Persiapan check-out hotel Madinah." },
      { day: 11, title: "Penerbangan Pulang ke Indonesia", desc: "Menuju Bandara & terbang kembali ke Jakarta." },
      { day: 12, title: "Tiba di Jambi", desc: "Tiba di Jambi dengan selamat dan predikat Umroh Maqbool." }
    ]
  },
  {
    id: "umroh-reguler",
    title: "Paket Umroh Reguler Nyaman",
    category: "Reguler",
    badge: "Best Value",
    duration: "12 Hari",
    airline: "Garuda Indonesia / Saudia Airlines",
    hotelMakkah: "Le Meridien / Anjum Makkah (⭐️4)",
    hotelMadinah: "Grand Plaza / Concorde (⭐️4)",
    brosurUrl: "/images/BROSUR-202648.jpg",
    prices: {
      quad: 40000000,
      triple: 42500000,
      double: 45000000,
    },
    remainingSeats: 12,
    totalSeats: 45,
    departureDates: ["20 September 2026", "18 Oktober 2026", "22 November 2026"],
    highlights: [
      "Jarak hotel ke masjid hanya ±150-250 meter",
      "Pembimbing berpengalaman resmi bersertifikat dari Jambi",
      "City tour lengkap Kota Makkah & Madinah",
      "Air Zamzam 5 Liter (sesuai regulasi otoritas)",
      "Termasuk paspor & visa umroh resmi"
    ],
    itinerary: [
      { day: 1, title: "Jambi ke Jakarta - Terbang ke Jeddah", desc: "Persiapan keberangkatan jemaah rombongan Jambi." },
      { day: 2, title: "Prosesi Umroh Pertama di Makkah", desc: "Tiba di Makkah Al Mukarramah dan melaksanakan Umroh Utama." },
      { day: 3, title: "Ibadah Khusyuk di Masjidil Haram", desc: "Kegiatan ibadah mandiri dan bimbingan thaharah/dzikir." },
      { day: 4, title: "Ziarah Makkah & Miqat Ji'ranah", desc: "Kunjungan ke situs bersejarah di Makkah." },
      { day: 5, title: "Ibadah Mandiri Makkah", desc: "Perbanyak shalat & iktikaf." },
      { day: 6, title: "Kepindahan ke Kota Madinah", desc: "Perjalanan bus VIP Executive ke Kota Madinah." },
      { day: 7, title: "Ziarah Raudhah & Ziarah Dalam", desc: "Mengunjungi Raudhah Syarifah dan salam ke Maqam Rasul." },
      { day: 8, title: "Ziarah Luar Kota Madinah", desc: "Kunjungan ke Masjid Quba & Kebun Kurma." },
      { day: 9, title: "Ibadah Khusyuk Nabawi", desc: "Perbanyak shalat berjamaah." },
      { day: 10, title: "Persiapan Kepulangan", desc: "Packing & persiapan check-out." },
      { day: 11, title: "Kepulangan ke Indonesia", desc: "Transfer ke Bandara Madinah." },
      { day: 12, title: "Tiba di Jambi", desc: "Penyambutan jemaah di Bandara Sultan Thaha Jambi." }
    ]
  },
  {
    id: "umroh-ramadhan-awal",
    title: "Paket Umroh Ramadhan Awal",
    category: "Ramadhan",
    badge: "Ramadhan Awal (15 Hari)",
    duration: "15 Hari",
    airline: "Saudia Airlines / Garuda Indonesia",
    hotelMakkah: "Le Meridien Makkah (⭐️4)",
    hotelMadinah: "Grand Plaza Madinah (⭐️4)",
    brosurUrl: "/images/umroh-ramadan.jpg",
    prices: {
      quad: 46000000,
      triple: 49500000,
      double: 53000000,
    },
    remainingSeats: 8,
    totalSeats: 35,
    departureDates: ["Maret 2027 (Awal Ramadhan)"],
    highlights: [
      "Merasakan suasana Syahrul Mubarak Ramadhan di Masjidil Haram",
      "Iftar & Sahur Bersama Jemaah Rombongan Jambi",
      "Bimbingan Ibadah Malam & Tarawih Khusyuk",
      "Termasuk paspor, visa, & perlengkapan eksklusif"
    ],
    itinerary: [
      { day: 1, title: "Keberangkatan Jambi - Saudi Arabia", desc: "Terbang ke Saudi untuk menyambut awal Ramadhan." },
      { day: 2, title: "Pelaksanaan Umroh Ramadhan", desc: "Check-in hotel & ibadah umroh di Masjidil Haram." },
      { day: 3, title: "Ibadah Puasa & Tarawih Makkah", desc: "Khusyuk berpuasa & Tarawih di Masjidil Haram." }
    ]
  },
  {
    id: "umroh-ramadhan-akhir",
    title: "Paket Umroh Ramadhan Akhir",
    category: "Ramadhan",
    badge: "Ramadhan Akhir (15 Hari)",
    duration: "15 Hari",
    airline: "Saudia Airlines / Garuda Indonesia",
    hotelMakkah: "Le Meridien Makkah (⭐️4)",
    hotelMadinah: "Grand Plaza Madinah (⭐️4)",
    brosurUrl: "/images/umroh-ramadan.jpg",
    prices: {
      quad: 52000000,
      triple: 55500000,
      double: 59000000,
    },
    remainingSeats: 6,
    totalSeats: 35,
    departureDates: ["Maret 2027 (Akhir Ramadhan)"],
    highlights: [
      "Mengejar Keutamaan Lailatul Qadr di 10 Malam Terakhir",
      "Salat Idul Fitri di Masjidil Haram Makkah / Nabawi",
      "Bimbingan Iftardan Sahur Berjamaah",
      "Termasuk perlengkapan & visa umroh"
    ],
    itinerary: [
      { day: 1, title: "Keberangkatan 10 Hari Terakhir Ramadhan", desc: "Penerbangan menuju Makkah Al Mukarramah." },
      { day: 2, title: "Puncak Malam Lailatul Qadr", desc: "Khusyuk I'tikaf & Qiyamul Lail di Masjidil Haram." }
    ]
  },
  {
    id: "umroh-ramadhan-itikaf",
    title: "Paket Umroh I'tikaf Ramadhan",
    category: "Ramadhan",
    badge: "Itikaf 15 Hari",
    duration: "15 Hari",
    airline: "Saudia Airlines / Garuda Indonesia",
    hotelMakkah: "Le Meridien Makkah (⭐️4)",
    hotelMadinah: "Grand Plaza Madinah (⭐️4)",
    brosurUrl: "/images/umroh-ramadan.jpg",
    prices: {
      quad: 50000000,
      triple: 53500000,
      double: 57000000,
    },
    remainingSeats: 5,
    totalSeats: 30,
    departureDates: ["Maret 2027 (Khusus I'tikaf)"],
    highlights: [
      "Fokus I'tikaf Khusyuk 10 Malam Terakhir di Masjidil Haram",
      "Bimbingan Pembimbing Ibadah khusus I'tikaf Ramadhan",
      "Fasilitas lengkap & pembimbing dari Jambi"
    ],
    itinerary: [
      { day: 1, title: "Pemberangkatan Khusus Program I'tikaf", desc: "Terbang langsung ke Jeddah/Madinah." }
    ]
  },
  {
    id: "umroh-ramadhan-full",
    title: "Paket Umroh Full Ramadhan",
    category: "Ramadhan",
    badge: "Full Ramadhan (30 Hari)",
    duration: "30 Hari",
    airline: "Saudia Airlines / Garuda Indonesia",
    hotelMakkah: "Le Meridien Makkah (⭐️4)",
    hotelMadinah: "Grand Plaza Madinah (⭐️4)",
    brosurUrl: "/images/umroh-ramadan.jpg",
    prices: {
      quad: 68000000,
      triple: 73000000,
      double: 78000000,
    },
    remainingSeats: 4,
    totalSeats: 25,
    departureDates: ["Maret 2027 (Full Month Ramadhan)"],
    highlights: [
      "Satu Bulan Full Berpuasa & Beribadah di Tanah Suci Makkah & Madinah",
      "Merayakan Salat Idul Fitri Bersama di Masjidil Haram",
      "Pengalaman Ibadah Tertinggi Sepanjang Bulan Suci Ramadhan"
    ],
    itinerary: [
      { day: 1, title: "Keberangkatan Awal Bulan Ramadhan", desc: "Penerbangan ke Saudi Arabia untuk tinggal 30 Hari penuh." }
    ]
  },
  {
    id: "haji-plus",
    title: "Program Haji Plus Khusus",
    category: "Haji",
    badge: "Kuota Terbatas",
    duration: "25-30 Hari",
    airline: "Saudia Airlines / Garuda Indonesia (Direct)",
    hotelMakkah: "Fairmount Makkah Clock Tower (⭐️5)",
    hotelMadinah: "Dar Al Taqwa Madinah (⭐️5)",
    brosurUrl: "/images/WhatsApp-Image-2025-11-23-at-12.22.41.jpeg",
    prices: {
      quad: 165000000,
      triple: 175000000,
      double: 190000000,
    },
    remainingSeats: 4,
    totalSeats: 20,
    departureDates: ["Musim Haji 1448 H / 2027 M"],
    highlights: [
      "Izin Resmi PIHK Kementerian Agama RI (No. 415/2021)",
      "Masa tunggu jauh lebih singkat dibanding Haji Reguler",
      "Tenda AC VIP di Arafah & Mina",
      "Pembimbing Kyai & Ulama Ternama dari Jambi",
      "Dokter pendamping kesehatan 24 jam"
    ],
    itinerary: [
      { day: 1, title: "Pemberangkatan Jemaah Haji", desc: "Pelepasan resmi jemaah haji Light Water di Jambi." },
      { day: 2, title: "Persiapan Armuzna & Ibadah di Makkah", desc: "Pengondisian di Hotel Makkah menjelang puncak haji." },
      { day: 3, title: "Puncak Wukuf di Arafah", desc: "Hari Arafah di tenda VIP AC." },
      { day: 4, title: "Muzdalifah & Mabit di Mina", desc: "Melontar Jumrah Aqabah & Tahallul Awal." },
      { day: 5, title: "Tawaf Ifadhah & Sai Haji", desc: "Melengkapi rukun haji utama di Masjidil Haram." },
      { day: 6, title: "Masa Tinggal Madinah & Ziarah", desc: "Ibadah 40 waktu (Arba'in) di Masjid Nabawi." }
    ]
  }
];

export const youtubeVideos = [
  {
    id: "1",
    title: "Keindahan & Suasana Khusyuk Thawaf di Masjidil Haram Makkah",
    embedUrl: "https://www.youtube.com/embed/g6j3k-a4y-U?autoplay=1",
    youtubeUrl: "https://www.youtube.com/watch?v=g6j3k-a4y-U",
    poster: "/images/pullman_zamzam_makkah.jpg",
    desc: "Dokumentasi visual keagungan Ka'bah & Thawaf jemaah di pelataran Masjidil Haram Makkah Al Mukarramah.",
    category: "Makkah Live"
  },
  {
    id: "2",
    title: "Panduan Bimbingan Manasik Umroh Lengkap & Praktis",
    embedUrl: "https://www.youtube.com/embed/0g_Gj_4xS6k?autoplay=1",
    youtubeUrl: "https://www.youtube.com/watch?v=0g_Gj_4xS6k",
    poster: "/images/BROSUR-202646.jpg",
    desc: "Bimbingan rukun & tata cara ibadah Umroh (Niat, Ihram, Thawaf, Sai, & Tahallul) sesuai sunnah.",
    category: "Bimbingan Manasik"
  },
  {
    id: "3",
    title: "Keberkahan Kota Madinah Al Munawwarah & Ziarah Raudhah",
    embedUrl: "https://www.youtube.com/embed/5-J6Z1N1t2k?autoplay=1",
    youtubeUrl: "https://www.youtube.com/watch?v=5-J6Z1N1t2k",
    poster: "/images/dar_al_taqwa_madinah.jpg",
    desc: "Dokumentasi keindahan Masjid Nabawi, Taman Raudhah Syarifah, & ziarah ke maqam Rasulullah SAW.",
    category: "Ziarah Madinah"
  }
];

export const scheduleList = [
  { month: "September 2026", date: "12 Sep - 23 Sep 2026", duration: "12 Hari", category: "VIP", seatTotal: 45, seatFilled: 39, status: "Tersisa 6 Seat" },
  { month: "September 2026", date: "28 Sep - 09 Okt 2026", duration: "12 Hari", category: "Ummat", seatTotal: 50, seatFilled: 45, status: "Tersisa 5 Seat" },
  { month: "Oktober 2026", date: "10 Okt - 21 Okt 2026", duration: "12 Hari", category: "VIP", seatTotal: 45, seatFilled: 38, status: "Tersisa 7 Seat" },
  { month: "Oktober 2026", date: "25 Okt - 05 Nov 2026", duration: "12 Hari", category: "Ummat", seatTotal: 50, seatFilled: 42, status: "Tersisa 8 Seat" },
  { month: "November 2026", date: "14 Nov - 25 Nov 2026", duration: "12 Hari", category: "VIP", seatTotal: 45, seatFilled: 35, status: "Tersisa 10 Seat" },
  { month: "Ramadhan 2027", date: "Maret 2027 (15-30 Hari)", duration: "15-30 Hari", category: "Ramadhan", seatTotal: 40, seatFilled: 32, status: "Tersisa 8 Seat" },
];

export const equipmentData = {
  male: [
    { name: "Koper Bagasi Hardcase 28 Inch", qty: "1 Pcs", desc: "Kapasitas besar dengan roda 360°" },
    { name: "Koper Kabin 20 Inch", qty: "1 Pcs", desc: "Untuk barang pribadi di pesawat" },
    { name: "Kain Ihram Premium 1 Set", qty: "2 Lembar", desc: "Bahan katun dingin menyerap keringat" },
    { name: "Sabuk/Ikat Pinggang Ihram", qty: "1 Pcs", desc: "Dilengkapi dompet rahasia" },
    { name: "Tas Dada / Sling Bag Dokumen", qty: "1 Pcs", desc: "Untuk paspor & uang tunai" },
    { name: "Seragam Batik Light Water", qty: "1 Stel", desc: "Bahan katun halus eksklusif" },
    { name: "Syal Identitas Jemaah", qty: "1 Pcs", desc: "Identitas rombongan Light Water" },
    { name: "Sajadah Travel", qty: "1 Pcs", desc: "Ringkas & lipat praktis" },
    { name: "Audio Guide Wireless Receiver", qty: "1 Unit", desc: "Untuk mendengar panduan Thawaf" },
    { name: "Dompet Paspor & ID Card Tag", qty: "1 Set", desc: "Pelindung dokumen resmi" },
  ],
  female: [
    { name: "Koper Bagasi Hardcase 28 Inch", qty: "1 Pcs", desc: "Kapasitas besar dengan roda 360°" },
    { name: "Koper Kabin 20 Inch", qty: "1 Pcs", desc: "Untuk barang pribadi di pesawat" },
    { name: "Mukena Set Exclusive", qty: "1 Set", desc: "Bahan adem premium bersulam logo" },
    { name: "Jilbab Syar'i Seragam", qty: "2 Pcs", desc: "Warna senada batik eksklusif" },
    { name: "Tas Dada / Sling Bag Dokumen", qty: "1 Pcs", desc: "Untuk paspor & perlengkapan kecil" },
    { name: "Seragam Batik Light Water", qty: "1 Stel", desc: "Bahan katun halus eksklusif" },
    { name: "Syal Identitas Jemaah", qty: "1 Pcs", desc: "Identitas rombongan Light Water" },
    { name: "Sajadah Travel", qty: "1 Pcs", desc: "Ringkas & lipat praktis" },
    { name: "Audio Guide Wireless Receiver", qty: "1 Unit", desc: "Untuk mendengar panduan Thawaf" },
    { name: "Dompet Paspor & ID Card Tag", qty: "1 Set", desc: "Pelindung dokumen resmi" },
  ]
};

export const testimonials = [
  {
    name: "IBU SITI",
    city: "Jambi",
    package: "Paket Umroh VIP Bintang 5",
    rating: 5,
    comment: "Pelayanan yang diberikan sangat profesional. Mulai dari keberangkatan hingga kembali ke Indonesia, semuanya diatur dengan sangat baik. Saya sangat puas dengan layanan dan fasilitasnya. Semoga bisa berangkat lagi bersama Light Water Tour di kesempatan berikutnya!",
    date: "Mei 2026"
  },
  {
    name: "H. RIDWAN",
    city: "Jambi",
    package: "Paket Umroh Plus Wisata",
    rating: 5,
    comment: "Saya sangat merekomendasikan Light Water Tour untuk siapa saja yang ingin melaksanakan haji atau umroh. Proses pendaftarannya mudah, fasilitasnya sangat nyaman, dan yang paling penting, timnya sangat peduli dengan kebutuhan jemaah. Alhamdulillah, ibadah saya berjalan lancar.",
    date: "Maret 2026"
  },
  {
    name: "BAPAK AHMAD",
    city: "Jambi",
    package: "Paket Umroh Reguler Super Hemat",
    rating: 5,
    comment: "Perjalanan umroh bersama Light Water Tour sangat mengesankan. Semua fasilitas sesuai dengan yang dijanjikan, dan bimbingan ibadah dari ustadz yang ramah dan sabar sangat membantu saya selama di Tanah Suci. Terima kasih Light Water Tour!",
    date: "Januari 2026"
  },
  {
    name: "IBU YULIA",
    city: "Jambi",
    package: "Paket Umroh Hemat (Ummat)",
    rating: 5,
    comment: "Umroh saya kali ini begitu berkesan. Dari awal sampai akhir, semua dipersiapkan dengan matang oleh Light Water Tour. Hotel dekat dengan Masjidil Haram, makanannya pun sesuai selera. Bimbingan ibadah juga sangat lengkap. Saya akan merekomendasikan biro ini ke teman-teman saya.",
    date: "November 2025"
  }
];

export const blogPosts = [
  {
    id: "1",
    title: "Panduan Persiapan Umroh Pertama Bagi Jemaah Asal Jambi",
    category: "Tips & Panduan",
    readTime: "5 menit",
    date: "1 Agustus 2026",
    author: "Ustaz H. Muhammad Jufri, S.Ag (Pembimbing Manasik Light Water)",
    summary: "Simak hal-hal krusial yang perlu disiapkan jemaah Jambi dari dokumen Kemenag, vaksinasi, hingga fisik sebelum berangkat ke tanah suci.",
    image: "/images/BROSUR-202646.jpg",
    quickTakeaways: [
      "Persiapkan paspor dengan minimal 3 suku kata nama sesuai aturan Imigrasi Jambi & Kemenag.",
      "Vaksinasi Meningitis & Meningokokus wajib dilakukan di Kantor Kesehatan Pelabuhan (KKP) Jambi.",
      "Mulai rutin jalan kaki 30 menit setiap pagi 1 bulan sebelum keberangkatan.",
      "Pastikan membawa obat-obatan pribadi dan suplemen fisik yang direkomendasikan dokter."
    ],
    fullContent: `
      Menjalankan ibadah umroh untuk pertama kalinya merupakan impian besar setiap muslim, khususnya masyarakat di Provinsi Jambi. Namun, tanpa persiapan yang matang, perjalanan fisik dan spiritual ini bisa terasa melelahkan.

      Berikut 4 pilar persiapan wajib bagi jemaah umroh asal Jambi:

      ### 1. Persiapan Dokumen Administrasi Lengkap
      Paspor RI harus memiliki masa berlaku minimal 8 bulan dari tanggal keberangkatan. Nama di paspor disarankan terdiri dari 3 kata (contoh: Muhammad Ridwan Ahmad). Tim Light Water Tour & Travel Jambi akan mendampingi penuh proses penerbitan rekomendasi Kemenag.

      ### 2. Kesehatan & Vaksinasi Wajib
      Sebelum terbang dari Bandara Sultan Thaha Jambi, jemaah wajib mendapatkan Vaksinasi Meningitis di KKP Jambi. Jangan lupa membawa Kartu Kuning (ICV) asli.

      ### 3. Persiapan Fisik & Mental
      Ibadah Thawaf dan Sai membutuhkan stamina fisik yang prima. Kami menyarankan jemaah melakukan latihan jalan kaki rutin setiap pagi di sekitar tempat tinggal.

      ### 4. Manasik & Pemahaman Rukun
      Ikuti bimbingan manasik gratis yang diselenggarakan oleh Light Water di Jambi. Pelajari niat, larangan ihram, serta doa-doa ma'tsur agar ibadah berjalan khusyuk dan sesuai sunnah.
    `
  },
  {
    id: "2",
    title: "Program Paket Umroh Hemat (Ummat): Kesempatan Ibadah Nyaman dan Terjangkau!",
    category: "Promo & Event",
    readTime: "4 menit",
    date: "25 Juli 2026",
    author: "Tim Manajemen PT. Light Water Jambi",
    summary: "Spesial pelayanan ummat di Provinsi Jambi. Dapatkan Paket Umroh Hemat (Ummat) Rp 35.500.000,- all-in tanpa biaya tersembunyi.",
    image: "/images/BROSUR-202647.jpg",
    quickTakeaways: [
      "Program perjalanan Umroh Hemat (Ummat) berstandar pelayanan resmi Light Water melayani jemaah Jambi sejak 2008.",
      "Harga paket promo hemat mulai dari Rp 35.500.000,- (Garansi All-In).",
      "Kesempatan ibadah khusyuk dengan akomodasi hotel bintang 4 dekat pelataran.",
      "Bonus perlengkapan eksklusif 12 item & audio receiver manasik wireless."
    ],
    fullContent: `
      PT. Light Water Tour & Travel dengan bangga menghadirkan Paket Umroh Hemat (Ummat) bagi masyarakat Provinsi Jambi.

      ### Program Umroh Hemat (Ummat)
      Sebagai bentuk pelayanan terbaik, kami menghadirkan **Paket Umroh Hemat (Ummat)** seharga Rp 35.500.000,- all-in tanpa biaya tersembunyi.

      ### Keunggulan Ibadah Bersama Light Water
      Setiap jemaah yang mendaftar paket keberangkatan musim 2026/2027 mendapatkan pendampingan penuh dari pembimbing ibadah resmi bersertifikat dari Jambi.

      ### Fasilitas Unggulan Umroh Hemat (Ummat):
      - Penerbangan dengan maskapai 5-Star (Saudia / Garuda Indonesia).
      - Akomodasi hotel bintang 4 berjarak dekat dari Masjidil Haram & Masjid Nabawi.
      - Pembimbing ibadah dan mutawwif berpengalaman asal Jambi.
      - Free Ziarah Kota Makkah, Madinah, dan Kuliner Khas Arab.
    `
  },
  {
    id: "3",
    title: "Ciri-Ciri Travel Umroh Berizin Resmi PPIU Kemenag di Provinsi Jambi",
    category: "Edukasi & Legalitas",
    readTime: "6 menit",
    date: "12 Juli 2026",
    author: "Divisi Legalitas & Operasional Light Water Jambi",
    summary: "Hindari penipuan travel umroh bodong. Ketahui cara cek nomor izin PPIU resmi secara mandiri di situs Kemenag RI.",
    image: "/images/BROSUR-202648.jpg",
    quickTakeaways: [
      "Pastikan travel memiliki Izin Resmi PPIU dari Kementerian Agama RI (Cek via aplikasi SIMPU).",
      "Perhatikan prinsip 5 Pasti Umroh: Pasti Travelnya, Pasti Jadwalnya, Pasti Terbangnya, Pasti Hotelnya, Pasti Visanya.",
      "Hindari iming-iming harga umroh di bawah batas wajar Kemenag tanpa kejelasan akomodasi.",
      "PT. Light Water terverifikasi resmi dengan Izin PPIU No. 9120202871144 & PIHK No. 415/2021."
    ],
    fullContent: `
      Meningkatnya antusiasme warga Jambi untuk beribadah umroh harus diimbangi dengan kewaspadaan dalam memilih biro perjalanan.

      ### Cara Mengecek Legalitas Travel Umroh via SIMPU Kemenag:
      1. Buka situs resmi **simpu.kemenag.go.id** atau aplikasi Umrah Cerdas.
      2. Ketik nama travel: **PT. Light Water**.
      3. Verifikasi Nomor Izin PPIU: **No. 9120202871144**.
      4. Pastikan status izin aktif dan tidak sedang terkena sanksi.

      ### Terapkan 5 Pasti Umroh Kemenag RI:
      - **Pasti Travel Berizin**: Memiliki SK PPIU resmi.
      - **Pasti Jadwal Keberangkatan**: Memiliki tanggal terbang pasti dan kode booking pesawat.
      - **Pasti Terbang**: Menggunakan maskapai konsorsium resmi seperti Saudia / Garuda.
      - **Pasti Hotel**: Kejelasan nama hotel dan jarak ke Masjidil Haram/Nabawi.
      - **Pasti Visa**: Visa umroh diterbitkan secara sah oleh Kementerian Haji Saudi Arabia.
    `
  }
];

export const galleryImages = [
  { title: "Rombongan Jemaah Umroh Hemat (Ummat) Light Water", category: "Keberangkatan", url: "/images/WhatsApp-Image-2025-02-15-at-12.29.20.jpeg" },
  { title: "Jemaah Umroh Akhir Ramadhan di Tanah Suci Makkah", category: "Makkah", url: "/images/WhatsApp-Image-2025-03-22-at-16.33.421-2048x1536.jpeg" },
  { title: "Grup Umroh Plus Turkey di Landmark Cappadocia", category: "Turkey", url: "/images/WhatsApp-Image-2025-02-20-at-16.20.17-scaled.jpeg" },
  { title: "Kunjungan Ziarah Jemaah di Situs Historical Petra", category: "Ziarah", url: "/images/WhatsApp-Image-2025-11-06-at-03.16.58-scaled.jpeg" },
  { title: "Ziarah Jemaah Umroh Plus Aqsha di Masjidil Aqsa", category: "Aqsha", url: "/images/WhatsApp-Image-2025-11-05-at-23.00.40-2048x1536.jpeg" },
  { title: "Pelayanan Brosur & Informasi Paket Haji Plus Jambi", category: "Haji", url: "/images/WhatsApp-Image-2025-11-23-at-12.22.41.jpeg" },
  { title: "Dokumentasi Jemaah Umroh Jambi di Masjid Nabawi", category: "Madinah", url: "/images/WhatsApp-Image-2024-12-31-at-22.13.52-scaled.jpeg" },
  { title: "Brosur Umroh Hemat (Ummat) Light Water Jambi", category: "Keberangkatan", url: "/images/WhatsApp-Image-2025-11-05-at-11.09.11.jpeg" },
  { title: "Manasik & Pembekalan Jemaah Umroh Jambi", category: "Keberangkatan", url: "/images/WhatsApp-Image-2025-11-06-at-16.04.58-2048x1536.jpeg" },
  { title: "Ziarah Kota Makkah Jemaah Light Water", category: "Makkah", url: "/images/WhatsApp-Image-2025-11-06-at-23.19.37-scaled.jpeg" },
  { title: "Kebersamaan Jemaah Umroh Jambi di Tanah Suci", category: "Makkah", url: "/images/WhatsApp-Image-2025-11-06-at-23.21.15-scaled.jpeg" },
  { title: "City Tour Ziarah Kebun Kurma Madinah", category: "Madinah", url: "/images/WhatsApp-Image-2025-11-07-at-22.29.54.jpeg" },
  { title: "Pelepasan Rombongan Jemaah Umroh di Bandara", category: "Keberangkatan", url: "/images/WhatsApp-Image-2025-11-20-at-12.38.131.jpeg" },
  { title: "Dokumentasi Syiar Umroh & Haji Light Water Jambi", category: "Keberangkatan", url: "/images/Salinan-dari-A314.jpg" },
  { title: "Spesifikasi Hotel Bintang 5 Fairmount Makkah", category: "Hotel", url: "/images/fairmount_makkah_hotel.jpg" },
  { title: "Hotel Pullman Zamzam Makkah Pelataran Masjid", category: "Hotel", url: "/images/pullman_zamzam_makkah.jpg" },
  { title: "Hotel Dar Al Taqwa Madinah Depan Masjid Nabawi", category: "Hotel", url: "/images/dar_al_taqwa_madinah.jpg" },
  { title: "Akomodasi Hotel Frontel Madinah", category: "Hotel", url: "/images/frontel_madinah_hotel.jpg" },
  { title: "Fasilitas Kabin Premium Pesawat Garuda Indonesia", category: "Penerbangan", url: "/images/garuda_cabin_luxury.jpg" },
  { title: "Fasilitas Kabin Pesawat Direct Flight 5-Star", category: "Penerbangan", url: "/images/aircraft_cabin_luxury.jpg" },
  { title: "Brosur Resmi Paket Umroh VIP Bintang 5 2026", category: "Brosur", url: "/images/BROSUR-202646.jpg" },
  { title: "Brosur Resmi Paket Umroh Hemat UMMAT 2026", category: "Brosur", url: "/images/BROSUR-202647.jpg" },
  { title: "Brosur Resmi Paket Umroh Reguler Nyaman 2026", category: "Brosur", url: "/images/BROSUR-202648.jpg" },
  { title: "Brosur Paket Umroh Plus Turkey Cappadocia", category: "Brosur", url: "/images/BROSUR-UMMAT-TURKEY10.jpg" },
  { title: "Brosur Paket Umroh Musim Ramadhan Mubarak", category: "Brosur", url: "/images/umroh-ramadan.jpg" },
  { title: "Brosur Promo Keberangkatan Kabupaten Bungo Jambi", category: "Brosur", url: "/images/poster-Bungo41-x50.jpg" },
  { title: "Dokumentasi Paket Umroh VIP Keberangkatan Februari", category: "Keberangkatan", url: "/images/umroh-vip-20-feb.jpg" },
  { title: "Dokumentasi Paket Umroh VIP Keberangkatan Oktober", category: "Keberangkatan", url: "/images/umroh-vip-20-okt.jpg" },
  { title: "Dokumentasi Paket Umroh VIP Keberangkatan November", category: "Keberangkatan", url: "/images/umroh-vip-22-nov.jpg" },
  { title: "Dokumentasi Paket Umroh Plus Turkey Istanbul", category: "Turkey", url: "/images/umroh-vip-plus-turki.jpg" }
];
