/**
 * ==============================================================================
 * PORTOFOLIO CLAYMATION 3D - PUTRI SALSABILA (KELAS X PPLG A)
 * File: js/data.js
 * Deskripsi: Data terisolasi dwibahasa (Bahasa Indonesia & English)
 * Catatan Siswa: Kamu bisa dengan mudah mengubah teks, foto, deskripsi proyek,
 *                atau menambahkan catatan belajar baru langsung di file ini!
 * ==============================================================================
 */

window.portfolioData = {
  // ============================================================================
  // BAHASA INDONESIA (id)
  // ============================================================================
  id: {
    profile: {
      name: "Puteri Salsabila",
      nickname: "Puteri",
      role: "Siswi Kelas X PPLG B",
      school: "SMKN 2 Banjarmasin",
      major: "Pengembangan Perangkat Lunak dan Gim (PPLG)",
      classGrade: "Kelas X PPLG B",
      tagline: "Belajar logika game 2D dan dasar HTML dengan gembira, merakit karya interaktif, dan terus bertumbuh setiap hari!",
      bio: "Halo! Saya Puteri Salsabila (akrab dipanggil Puteri), siswi kelas X PPLG B di SMKN 2 Banjarmasin jurusan Pengembangan Perangkat Lunak dan Gim (PPLG). Fokus utama saya saat ini adalah mengembangkan mini game 2D serta mempelajari fondasi dasar HTML untuk membangun halaman web, sambil mengenal Git & GitHub.",
      subBio: "Selain belajar di sekolah, saya senang merancang konsep mini game sederhana dan mendokumentasikan setiap hal baru yang saya pelajari.",
      location: "Banjarmasin, Kalimantan Selatan",
      email: "puterisalsabila2427@gmail.com",
      github: "https://github.com/puuteeri",
      instagram: "https://www.instagram.com/puterisalsabila4/",
      linkedin: "https://linkedin.com/in/putri-salsabila-dev",
      values: [
        {
          title: "Rasa Ingin Tahu Tinggi",
          desc: "Selalu antusias mencari tahu cara kerja logika game 2D dan struktur dasar HTML.",
          color: "orange"
        },
        {
          title: "Konsistensi Praktik",
          desc: "Berlatih menulis kode dan menguji alur mini game setiap hari.",
          color: "green"
        },
        {
          title: "Kolaborasi Tim",
          desc: "Senang berbagi catatan belajar dan bekerja sama dalam tugas kelompok kelas X PPLG B.",
          color: "yellow"
        },
        {
          title: "Kreativitas & Detail",
          desc: "Memperhatikan alur permainan yang seru serta tampilan web yang rapi dan ramah pengguna.",
          color: "purple"
        }
      ],
      focusAreas: [
        "Pembuatan Game dengan Scratch",
        "Dasar Web Development (Struktur HTML5)",
        "Version Control Dasar (Git & GitHub)"
      ]
    },

    stats: [
      { id: "projects", count: 4, suffix: "+", label: "Proyek Selesai", desc: "Web HTML & mini game 2D" },
      { id: "certs", count: 1, suffix: "", label: "Pelatihan Berjalan", desc: "Pelatihan pemrograman online yang sedang diikuti" },
      { id: "gamesDeveloped", count: 3, suffix: "+", label: "Game Dikembangkan", desc: "Game menggunakan Scratch" },
      { id: "organizationalExperience", count: 1, suffix: "", label: "Pengalaman Organisasi" }
    ],

    skills: {
      technical: [
        { name: "Scratch", level: 85, tag: "Mahir", color: "green" },
        { name: "HTML (Struktur Web Dasar)", level: 70, tag: "Mahir", color: "orange" },
        { name: "Git & GitHub", level: 10, tag: "Pemula", color: "purple" }
      ],
      soft: [
        { name: "Keingintahuan & Belajar Mandiri", level: 95, desc: "Rajin mencoba tag HTML baru dan mempelajari logika game 2D" },
        { name: "Kreativitas & Ide Game", level: 90, desc: "Merancang konsep tantangan dan aturan mini game yang seru" },
        { name: "Problem Solving & Debugging", level: 84, desc: "Tekun mencari solusi saat alur game atau kode HTML error" },
        { name: "Kerja Sama & Manajemen Waktu", level: 82, desc: "Aktif di kelas X PPLG B dan mengatur waktu belajar dengan rapi" }
      ]
    },

    projects: [
      {
        id: "mading-pplg",
        title: "Portal Mading Digital Kelas X PPLG B",
        category: "web",
        categoryLabel: "Web",
        badgeColor: "green",
        shortDesc: "Website informasi kelas terpadu berisi jadwal mata pelajaran, pengumuman tugas sekolah, piket harian, dan galeri karya teman sekelas.",
        fullDesc: "Platform mading digital responsif yang dirancang dan dibangun untuk kelas X PPLG B SMKN 2 Banjarmasin. Website ini memudahkan seluruh siswa dan wali kelas untuk melihat agenda harian, daftar tugas terdekat, serta jadwal piket kelas.",
        features: [
          "Jadwal mata pelajaran interaktif sesuai hari berjalan",
          "Pengingat batas waktu tugas dengan status belum/selesai",
          "Daftar piket kebersihan kelas per hari",
          "Struktur halaman menggunakan HTML5 semantik yang rapi",
          "Tampilan ramah dibuka melalui ponsel maupun laptop"
        ],
        tech: ["HTML5 Semantik", "Git & GitHub"],
        demoUrl: "https://putrisalsabila-dev.github.io/mading-x-pplg-b/",
        githubUrl: "https://github.com/putrisalsabila-dev/mading-x-pplg-b",
        accent: "green"
      },
      {
        id: "kuis-koding",
        title: "Kuis Cerdas Cermat Koding Pelajar",
        category: "game",
        categoryLabel: "Mini Game",
        badgeColor: "yellow",
        shortDesc: "Mini game kuis interaktif seputar dasar-dasar pemrograman, logika algoritma, dan tag HTML dengan batas waktu dan skor tertinggi.",
        fullDesc: "Mini web-game edukasi yang dibuat untuk membantu teman-teman sekelas belajar materi Dasar-Dasar Program Keahlian PPLG secara menyenangkan. Dilengkapi dengan timer 15 detik per soal, sistem nyawa (3 hearts), skor tertinggi, dan pembahasan singkat.",
        features: [
          "Bank soal seputar tag HTML dan logika dasar",
          "Hitung mundur waktu dinamis (15 detik) per pertanyaan",
          "Sistem skor akurasi dan High Score",
          "Pembahasan singkat setiap kali pengguna memilih jawaban yang keliru"
        ],
        tech: ["Logika Game 2D", "HTML5"],
        demoUrl: "https://putrisalsabila-dev.github.io/kuis-koding-pelajar/",
        githubUrl: "https://github.com/putrisalsabila-dev/kuis-koding-pelajar",
        accent: "yellow"
      },
      {
        id: "cuaca-kampus",
        title: "Aplikasi Cuaca Pelajar (CuacaKampus)",
        category: "web",
        categoryLabel: "Web",
        badgeColor: "blue",
        shortDesc: "Website prakiraan cuaca sederhana untuk memantau kondisi cuaca di sekitar sekolah SMKN 2 Banjarmasin dan rumah.",
        fullDesc: "Proyek web informasi cuaca sederhana untuk memantau prakiraan suhu, kelembaban, dan rekomendasi membawa payung saat berangkat ke sekolah di Banjarmasin.",
        features: [
          "Tampilan informasi cuaca yang ringkas dan mudah dibaca",
          "Indikator grafis kondisi cuaca (Cerah, Berawan, Hujan)",
          "Tips praktis harian untuk pelajar sebelum berangkat sekolah"
        ],
        tech: ["HTML5", "Web Dasar"],
        demoUrl: "https://putrisalsabila-dev.github.io/cuaca-kampus/",
        githubUrl: "https://github.com/putrisalsabila-dev/cuaca-kampus",
        accent: "blue"
      }
    ],

    experience: [
      {
        id: "exp-osis",
        year: "2026 - Sekarang",
        role: "Anggota OSIS",
        organization: "SMK Negeri 2 Banjarmasin",
        desc: "Terlibat dalam kegiatan organisasi siswa, membantu pelaksanaan berbagai kegiatan sekolah, serta mengembangkan kemampuan komunikasi, kerja sama tim, dan tanggung jawab dalam menjalankan tugas organisasi."
      },
      {
        id: "exp-2",
        year: "2026 - Sekarang",
        role: "Game Developer Pemula",
        organization: "Proyek Pembelajaran PPLG",
        desc: "Mengembangkan beberapa game sederhana menggunakan Scratch, seperti Game ABC, Zombie Survival, dan Game Matematika sebagai sarana mempelajari logika pemrograman."
      },
      {
        id: "exp-3",
        year: "2026 – Sekarang",
        role: "Sekretaris 2",
        organization: "Pengurus Kelas X PPLG B",
        desc: "Membantu administrasi kelas, mengelola rekapitulasi kehadiran, dan mendukung kelancaran komunikasi serta kegiatan kelas."
      },
      {
        id: "exp-4",
        year: "2026 – Sekarang",
        role: "Anggota",
        organization: "English Club",
        desc: "Mengikuti kegiatan pengembangan kemampuan bahasa Inggris, meningkatkan kepercayaan diri, dan melatih keterampilan komunikasi."
      }
    ],

    education: [
      {
        id: "edu-1",
        institution: "SMKN 2 Banjarmasin",
        level: "Sekolah Menengah Kejuruan (SMK)",
        major: "Pengembangan Perangkat Lunak dan Gim (PPLG)",
        period: "2026 - Sekarang (Kelas X PPLG B)",
        desc: "Fokus mempelajari Dasar-Dasar Kejuruan PPLG, logika pembuatan mini game 2D, dan dasar-dasar struktur HTML."
      },
      {
        id: "edu-2",
        institution: "SMP Negeri 5 Alalak",
        level: "Sekolah Menengah Pertama (SMP)",
        major: "Pendidikan Umum",
        period: "2023 - 2026",
        desc: "Menyelesaikan pendidikan tingkat SMP di Alalak, Barito Kuala dengan minat awal pada teknologi dan game.",
        photo: "assets/images/foto-kelulusan-smp.jpeg",
        photoAlt: "Foto kelulusan SMP Negeri 5 Alalak"
      },
      {
        id: "edu-3",
        institution: "MI Inayatusshibyan",
        level: "Pendidikan Dasar",
        major: "Pendidikan Dasar",
        period: "2017 - 2023",
        desc: "Menempuh pendidikan tingkat Madrasah Ibtidaiyah sebagai fondasi awal dalam perjalanan pendidikan.",
        photo: "assets/images/foto-mi.jpeg",
        photoAlt: "Foto kegiatan bersama teman-teman di MI Inayatusshibyan",
        photoButtonLabel: "foto",
        photoHideButtonLabel: "tutup foto"
      }
    ],

    certificates: [
      {
        id: "cert-1",
        title: "Sertifikat Pelatihan Pemrograman",
        issuer: "Dicoding Indonesia",
        year: "2026",
        status: "in-progress",
        desc: "Sedang mengikuti proses pembelajaran dan penyelesaian kurikulum pelatihan pemrograman sebagai upaya meningkatkan kompetensi di bidang teknologi dan pengembangan perangkat lunak.",
        topics: ["Pengenalan Web & HTML", "Tag & Elemen Semantik", "Tabel, List & Formulir HTML", "Struktur Dokumen Web"],
        evidenceImage: "assets/images/bukti-belajar-html.png",
        evidenceAlt: "Tangkapan layar latihan HTML Working with Lists"
      }
    ],

    testimonials: [
      {
        id: "testi-bram",
        name: "Kak Bram",
        role: "XII PPLG A",
        institution: "SMKN 2 Banjarmasin",
        avatar: "avatar-friend",
        quote: "hasil game sangat bagus, cukup simple untuk anak2, dan design website portfolio nya cukup menarik dengan design claymorphism"
      },
      {
        id: "testi-khalishah",
        name: "Khalishah Husna",
        role: "X PPLG B",
        institution: "SMKN 2 Banjarmasin",
        avatar: "avatar-friend",
        quote: "puteri selalu semangat dan tekun dalam mempelajari dasar-dasar HTML, tidak mudah menyerah saat menghadapi kesulitan dan selalu berusaha mencari tahu hingga benar-benar paham."
      },
      {
        id: "testi-rizki",
        name: "M. Rizki F",
        role: "X TJKT B",
        institution: "SMKN 2 Banjarmasin",
        avatar: "avatar-friend",
        quote: "Game yg dibuat puteri sangat bagus dan mudah dimainkan. Tampilannya menarik, cara bermainnya sederhana, serta memberikan pengalaman bermain yang seru dan menyenangkan."
      }
    ],

    blog: [
      {
        id: "box-model-plastisin",
        title: "Memahami CSS Box Model dengan Analogi Plastisin Clay",
        date: "20 November 2026",
        readTime: "5 min baca",
        category: "CSS",
        badgeColor: "orange",
        excerpt: "Belajar CSS seringkali bikin bingung saat tata letak tombol atau kartu tiba-tiba bergeser. Mari kita bedah Margin, Border, Padding, dan Content dengan analogi plastisin yang mudah dipahami!",
        content: `
          <p>Halo teman-teman sesama pejuang kode! Waktu pertama kali belajar CSS di kelas 10 PPLG, saya sering sekali dibuat pusing: <em>"Kenapa kartu saya malah melebar ke samping?"</em> atau <em>"Kenapa jarak antar elemen tidak mau bergeser?"</em></p>
          <p>Ternyata jawabannya ada di konsep paling fundamental dalam CSS, yaitu <strong>Box Model</strong>. Supaya lebih asyik, yuk kita bayangkan Box Model ini seperti bola plastisin mainan yang dimasukkan ke dalam kotak kado!</p>
          
          <h3>1. Content: Hadiah Utama di Tengah</h3>
          <p>Content adalah isi sebenarnya dari elemen Anda — bisa berupa teks judul, paragraf, atau gambar. Ini ibarat hadiah boneka tanah liat yang berada tepat di tengah-tengah kotak kado Anda.</p>

          <h3>2. Padding: Busa Pengaman yang Empuk</h3>
          <p>Pernahkah kalian melihat busa pelindung di dalam kotak kado agar barangnya tidak pecah? Nah, itulah <strong>Padding</strong>! Padding memberi ruang napas empuk antara isi konten dengan dinding luar kotak. Jika tombol terasa terlalu sesak, tambahkan padding!</p>

          <h3>3. Border: Dinding Kotak Kado yang Kokoh</h3>
          <p>Border adalah garis tepi atau dinding pembungkus luar. Pada desain bergaya Claymation 3D yang saya buat, border tebal berwarna cokelat tanah liat (<code>border: 3px solid #4A3B32</code>) memberikan kesan kartun yang nyata dan tegas.</p>

          <h3>4. Margin: Ruang Udara Antar Kotak Kado</h3>
          <p>Terakhir, <strong>Margin</strong> adalah jarak kosong di luar dinding kotak kado. Margin berguna untuk mendorong elemen tetangga agar tidak saling menempel dan bertabrakan.</p>

          <h3>Tips Emas Siswa PPLG: Selalu Gunakan Box-Sizing!</h3>
          <p>Jangan lupa untuk selalu menyertakan potongan kode ini di baris paling atas stylesheet CSS Anda:</p>
          <pre><code>* {
  box-sizing: border-box;
}</code></pre>
          <p>Dengan <code>border-box</code>, penambahan padding dan border tidak akan membuat ukuran total elemen Anda membengkak di luar lebar yang telah ditentukan. Praktis dan bebas pusing!</p>
        `
      },
      {
        id: "mengapa-vanilla-js",
        title: "Mengapa Siswa X PPLG Harus Menguasai Vanilla JS Dulu?",
        date: "24 November 2026",
        readTime: "6 min baca",
        category: "JavaScript",
        badgeColor: "yellow",
        excerpt: "Banyak godaan untuk langsung mempelajari framework keren seperti React atau Vue. Namun sebagai siswi kelas 10, inilah alasan mendasar kenapa pondasi Vanilla JS sangat berharga.",
        content: `
          <p>Ketika baru mulai belajar pemrograman web di SMK, godaan terbesar adalah melihat tutorial di YouTube yang membahas teknologi canggih seperti React, Next.js, atau Tailwind CSS. Kelihatannya keren dan serba cepat!</p>
          <p>Namun, guru produktif kami di sekolah selalu mengingatkan: <em>"Pondasi yang kokoh akan menentukan seberapa tinggi gedung yang bisa kamu bangun."</em> Dan pondasi itu adalah <strong>Vanilla JavaScript murni</strong>.</p>

          <h3>1. Memahami Alur DOM Sebenarnya</h3>
          <p>Saat membuat portofolio ini, seluruh interaktivitas — mulai dari modal pop-up, filter proyek, hingga toggle dark mode — saya bangun murni dengan <code>document.querySelector</code> dan <code>addEventListener</code>. Dengan cara ini, saya paham betul bagaimana browser memanipulasi elemen HTML di balik layar.</p>

          <h3>2. Tidak Bingung Saat Terjadi Bug Misterius</h3>
          <p>Jika kita langsung memakai framework tanpa paham konsep JavaScript dasar (seperti Scope, Callback, Array Methods, dan Asynchronous), kita akan kebingungan setengah mati ketika muncul error di console. Belajar Vanilla JS melatih ketajaman debugging kita sejak kelas 10!</p>

          <h3>3. Kemudahan Belajar Apapun di Masa Depan</h3>
          <p>Framework datang dan pergi setiap beberapa tahun sekali, tetapi standar ECMAScript (JavaScript dasar) tetap menjadi inti dari semua teknologi tersebut. Sekali kita menguasai logikanya, berpindah ke framework apapun nanti di kelas 11 atau 12 akan terasa jauh lebih mudah dan menyenangkan!</p>
        `
      },
      {
        id: "hosting-github-pages",
        title: "Langkah Mudah Hosting Web Portofolio di GitHub Pages",
        date: "28 November 2026",
        readTime: "4 min baca",
        category: "Git & Web",
        badgeColor: "green",
        excerpt: "Punya proyek web HTML, CSS, dan JS yang sudah jadi di laptop? Yuk online-kan karyamu secara gratis menggunakan GitHub Pages agar bisa dipamerkan ke guru dan teman!",
        content: `
          <p>Momen paling membanggakan bagi seorang siswa yang belajar web development adalah saat karyanya bisa diakses oleh orang lain melalui tautan internet publik! Kabar baiknya, kita tidak perlu menyewa server atau membeli domain mahal untuk memajang karya belajar kita.</p>

          <h3>Langkah 1: Rapikan Struktur File Proyek</h3>
          <p>Pastikan file halaman utama kalian diberi nama persis <code>index.html</code> (huruf kecil semua) dan diletakkan di folder utama (root). Hubungkan file CSS dan JS kalian menggunakan path relatif, misalnya <code>css/style.css</code> dan <code>js/main.js</code>.</p>

          <h3>Langkah 2: Buat Repositori Baru di GitHub</h3>
          <p>Buka akun GitHub kalian, klik tombol <strong>New Repository</strong>, beri nama yang rapi (misalnya <code>portfolio-clay-xpplg</code>), dan pilih opsi <strong>Public</strong>.</p>

          <h3>Langkah 3: Push Kode Menggunakan Git</h3>
          <pre><code>git init
git add .
git commit -m "feat: inisialisasi portofolio siswa kelas 10"
git branch -M main
git remote add origin https://github.com/username/portfolio-clay-xpplg.git
git push -u origin main</code></pre>

          <h3>Langkah 4: Aktifkan GitHub Pages</h3>
          <p>Buka menu <strong>Settings</strong> di repositori GitHub kalian, pilih tab <strong>Pages</strong> di sebelah kiri. Pada bagian <em>Branch</em>, pilih <strong>main</strong> dan folder <strong>/(root)</strong>, lalu klik <strong>Save</strong>.</p>
          <p>Tunggu sekitar 1–2 menit, dan voilà! Website kalian sekarang aktif di alamat <code>https://username.github.io/portfolio-clay-xpplg/</code>. Siap dibagikan ke grup kelas dan dicantumkan di bio profil!</p>
        `
      },
      {
        id: "tips-claymorphism-css",
        title: "Tips Desain Claymorphism 3D yang Menarik di CSS",
        date: "30 November 2026",
        readTime: "5 min baca",
        category: "Desain UI",
        badgeColor: "pink",
        excerpt: "Ingin membuat tampilan web yang playful, hangat, dan menyerupai animasi tanah liat stop-motion? Simak resep CSS box-shadow dan border-radius yang saya gunakan di portofolio ini!",
        content: `
          <p>Tren desain web tidak melulu harus kaku, datar (flat), atau membosankan. Desain bergaya <strong>Claymorphism</strong> memberikan sentuhan organik yang ramah, empuk, dan sangat cocok untuk menggambarkan semangat belajar siswa yang playful!</p>

          <h3>1. Rahasia Double Inset Shadow untuk Efek Menggembung</h3>
          <p>Agar sebuah kotak terlihat seperti gumpalan tanah liat yang menggembung, kita membutuhkan dua lapis <em>inset shadow</em>: satu lapis cahaya putih di sisi kiri atas, dan satu lapis bayangan gelap lembut di sisi kanan bawah.</p>
          <pre><code>box-shadow: 
  6px 7px 0px #4A3B32,                        /* Bayangan tebal 3D bawah */
  inset 3px 3px 6px rgba(255, 255, 255, 0.8), /* Cahaya highlight clay atas */
  inset -3px -3px 6px rgba(74, 59, 50, 0.12); /* Kedalaman gelap bawah */</code></pre>

          <h3>2. Sudut yang Sangat Bulat (Friendly Rounded Corners)</h3>
          <p>Hindari sudut tajam! Plastisin tanah liat tidak pernah memiliki sudut 90 derajat yang runcing. Gunakan <code>border-radius: 24px</code> hingga <code>28px</code> untuk kartu, serta <code>border-radius: 9999px</code> (pill shape) untuk tombol dan badge.</p>

          <h3>3. Efek Taktil Saat Tombol Ditekan (Squish Effect)</h3>
          <p>Saat tombol diklik, buat pengguna merasa seperti sedang menekan plastisin sungguhan. Kurangi bayangan bawahnya dan dorong posisinya sedikit ke bawah dengan <code>transform: translateY(4px)</code>. Rasanya sangat memuaskan!</p>
        `
      }
    ],

    ui: {
      nav: {
        home: "Beranda",
        about: "Tentang Saya",
        skills: "Keahlian",
        projects: "Proyek",
        experience: "Pengalaman",
        education: "Pendidikan",
        testimonials: "Testimoni",
        blog: "Catatan Belajar",
        contact: "Kontak",
        downloadCv: "Unduh CV",
        themeToggle: "Ganti Tema",
        langToggle: "Switch to English"
      },
      search: {
        button: "Cari",
        title: "Cari di Portofolio",
        placeholder: "Cari proyek, keahlian, pengalaman...",
        hint: "Ketik kata kunci untuk mulai mencari.",
        noResults: "Tidak ada hasil yang cocok.",
        resultsLabel: "Hasil pencarian",
        statsTitle: "Statistik"
      },
      hero: {
        badge: "Siswi Kelas X PPLG B • SMKN 2 Banjarmasin",
        greeting: "Halo, Aku Puteri!",
        title: "Merakit Mini Game 2D & Web HTML Seru 🚀",
        subtitle: "Siswi kelas 10 jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) di SMKN 2 Banjarmasin yang fokus mengembangkan mini game 2D serta terus belajar dasar-dasar web HTML.",
        ctaProjects: "Jelajahi Proyek",
        downloadCv: "Unduh CV (PDF)",
        ctaContact: "Hubungi Saya",
        noteButton: "Catatan Kecil",
        noteTitle: "Catatan Kecil",
        noteText: "Masih dalam proses belajar dan berkembang di dunia PPLG. Senang mencoba hal baru, membuat proyek kreatif, dan terus meningkatkan kemampuan coding"
      },
      about: {
        badge: "Biodata & Nilai Belajar",
        title: "Mengenal Lebih Dekat Puteri 👩‍💻",
        subtitle: "Siswi kelas 10 X PPLG B di SMKN 2 Banjarmasin yang menaruh minat utama pada pembuatan mini game 2D dan belajar dasar web HTML.",
        nameLabel: "Nama:",
        schoolLabel: "Sekolah:",
        majorLabel: "Konsentrasi:",
        locationLabel: "Lokasi:",
        passionLabel: "Fokus Utama:",
        quote: "Belajar logika game dan dasar HTML dengan gembira, mencoba hal baru, dan terus bertumbuh setiap hari!",
        storyHeading: "Perjalanan Koding di Kelas 10 🎮",
        storyP1: "Langkah kodingku dimulai ketika memasuki jurusan PPLG di SMKN 2 Banjarmasin (kelas X PPLG B). Di kelas 10 ini, aku fokus mengasah logika pembuatan mini game 2D sambil baru mulai mempelajari struktur dasar HTML untuk membangun halaman web.",
        storyP2: "Selain berlatih membuat mini game sederhana dan halaman web HTML, aku juga mulai mengenal dasar-dasar Git dan GitHub untuk menyimpan dan mendokumentasikan proyek belajarku."
      },
      skills: {
        badge: "Kompetensi Belajar",
        title: "Keahlian & Penguasaan Alat 🛠️",
        subtitle: "Kemampuan teknis dan karakter belajar yang terus diasah di kelas X PPLG B SMKN 2 Banjarmasin maupun secara mandiri.",
        techTitle: "Keahlian Teknis (Hard Skills)",
        techSub: "Scratch, dasar web HTML, dan version control",
        softTitle: "Karakter & Soft Skills",
        softSub: "Sikap belajar, komunikasi, dan kerja tim",
        soft1Name: "Keingintahuan & Belajar Mandiri",
        soft1Desc: "Rajin mencoba tag HTML baru dan mempelajari logika game 2D dari tutorial maupun dokumentasi dasar.",
        soft2Name: "Kreativitas & Ide Game",
        soft2Desc: "Suka merancang konsep tantangan, skor, dan aturan seru agar mini game terasa menyenangkan dimainkan.",
        soft3Name: "Problem Solving & Debugging",
        soft3Desc: "Terbiasa mencari akar masalah logika saat alur game atau struktur HTML tidak berjalan sesuai rencana.",
        soft4Name: "Kerja Sama & Manajemen Waktu",
        soft4Desc: "Aktif berdiskusi dengan teman sekelas X PPLG B dan mengatur waktu antara tugas sekolah serta latihan koding."
      },
      projects: {
        badge: "Galeri Portofolio",
        title: "Karya & Proyek Siswa 💻",
        subtitle: "Kumpulan proyek web dan mini game yang dibuat selama belajar di kelas X PPLG B SMKN 2 Banjarmasin.",
        searchPlaceholder: "Cari karya (misal: game, kuis, web)...",
        filterAll: "Semua",
        filterWeb: "Website",
        filterGame: "Mini Game",
        emptyTitle: "Karya Tidak Ditemukan",
        emptyDesc: "Coba gunakan kata kunci pencarian lain atau pilih kategori filter lainnya.",
        btnDetail: "Detail Proyek"
      },
      experience: {
        badge: "Perjalanan & Aktivitas",
        title: "Pengalaman & Kegiatan Sekolah",
        subtitle: "Aktivitas organisasi, perlombaan, dan pelatihan yang telah membentuk kedisiplinan dan rasa percaya diri saya."
      },
      education: {
        badge: "Riwayat & Kredensial",
        title: "Pendidikan & Sertifikat Belajar",
        subtitle: "Jejak pendidikan formal dan pelatihan pemrograman online yang sedang saya ikuti.",
        eduTitle: "Riwayat Sekolah",
        certTitle: "Sertifikat Pelatihan Online",
        credentialLabel: "No. Kredensial:",
        verifyBtn: "Lihat Sertifikat"
      },
      testimonials: {
        badge: "Apresiasi & Rekomendasi",
        title: "Apa Kata Mereka?",
        subtitle: "Kesan dan pesan dari teman-teman yang mencoba game serta melihat portofolio saya."
      },
      blog: {
        badge: "Jurnal Pembelajaran Siswa",
        title: "Catatan Belajar & Artikel Edukasi",
        subtitle: "Mendokumentasikan apa yang saya pelajari adalah cara terbaik untuk memperdalam pemahaman konsep pemrograman.",
        readArticle: "Baca Catatan Lengkap",
        minRead: "menit baca"
      },
      contact: {
        badge: "Mari Terhubung",
        title: "Hubungi Puteri",
        subtitle: "Punya pertanyaan seputar proyek saya, ingin berdiskusi tentang tugas coding, atau sekadar bertukar sapa? Kirim pesan lewat formulir di bawah ini ya!",
        infoTitle: "Informasi Kontak Langsung",
        infoDesc: "Saya selalu terbuka untuk berdiskusi seputar tugas sekolah, proyek open source, dan tips belajar coding untuk pemula.",
        nameLabel: "Nama Lengkap Kamu",
        namePlaceholder: "Tuliskan nama lengkap...",
        emailLabel: "Alamat Email Aktif",
        emailPlaceholder: "contoh: nama@email.com",
        subjectLabel: "Subjek Pesan",
        subjectPlaceholder: "Misal: Tanya tentang proyek kalkulator clay...",
        messageLabel: "Isi Pesan",
        messagePlaceholder: "Tuliskan pesanmu dengan ramah di sini...",
        sendBtn: "Kirim Pesan Sekarang 🚀",
        nameError: "Nama minimal 2 karakter",
        emailError: "Format email tidak valid",
        subjectError: "Subjek minimal 3 karakter",
        messageError: "Pesan minimal 10 karakter",
        invalidForm: "Mohon periksa kembali formulir Anda.",
        emailOpening: "Pesan disiapkan. Lengkapi pengiriman di aplikasi email yang terbuka.",
        socialTitle: "Temukan Saya di Media Sosial:"
      },
      footer: {
        aboutTitle: "Puteri Salsabila",
        desc: "Siswi Kelas X PPLG B • SMKN 2 Banjarmasin. Fokus pada Mini Game 2D & terus belajar dasar web HTML.",
        quickLinks: "Tautan Cepat",
        socialLinks: "Media Sosial",
        copyright: "&copy; 2026 Puteri Salsabila (X PPLG B - SMKN 2 Banjarmasin). Dibuat dengan keceriaan & Sistem Desain Claymation 3D.",
        credit: "Dibuat dengan rasa cinta, HTML5 murni, CSS3 Claymorphism & Vanilla JavaScript.",
        backTop: "Ke Atas"
      },
      modal: {
        featuresTitle: "Fitur Utama Proyek:",
        techTitle: "Teknologi yang Digunakan:",
        linksTitle: "Tautan Langsung:",
        closeBtn: "Tutup Jendela",
        certTopics: "Materi yang Dipelajari:"
      },
      toast: {
        successMessage: "Terima kasih banyak! Pesanmu berhasil dikirimkan ke Puteri. Saya akan segera membalasnya! 😊",
        errorMessage: "Mohon lengkapi seluruh kolom formulir sebelum mengirim pesan ya!",
        cvDownload: "Tampilan CV siap cetak/simpan PDF telah dibuka! Tekan Save to PDF di jendela cetak browser ya!"
      }
    }
  },

  // ============================================================================
  // ENGLISH (en)
  // ============================================================================
  en: {
    profile: {
      name: "Puteri Salsabila",
      nickname: "Puteri",
      role: "10th Grade Software & Game Dev Student",
      school: "SMKN 2 Banjarmasin",
      major: "Software and Game Development (PPLG)",
      classGrade: "Grade 10 - Class PPLG B",
      tagline: "Learning 2D game logic and HTML basics with joy, crafting interactive projects, and growing every day!",
      bio: "Hello! I am Puteri Salsabila (friendly known as Puteri), a 10th-grade vocational student at SMKN 2 Banjarmasin (Class X PPLG B) majoring in Software and Game Development (PPLG). My main focus is building 2D mini games while learning HTML fundamentals and getting started with Git & GitHub.",
      subBio: "Beyond the classroom, I enjoy designing simple mini game ideas and documenting everything I learn.",
      location: "Banjarmasin, South Kalimantan",
      email: "puterisalsabila2427@gmail.com",
      github: "https://github.com/puuteeri",
      instagram: "https://www.instagram.com/puterisalsabila4/",
      linkedin: "https://linkedin.com/in/putri-salsabila-dev",
      values: [
        {
          title: "Insatiable Curiosity",
          desc: "Always excited to discover how 2D game logic and basic HTML structures work.",
          color: "orange"
        },
        {
          title: "Consistent Practice",
          desc: "Practicing HTML and testing mini game mechanics every day.",
          color: "green"
        },
        {
          title: "Team Collaboration",
          desc: "Gladly sharing study notes and working together on X PPLG B group assignments.",
          color: "yellow"
        },
        {
          title: "Creativity & Detail",
          desc: "Paying attention to fun gameplay flow and clean, friendly web structure.",
          color: "purple"
        }
      ],
      focusAreas: [
        "Game Development with Scratch",
        "Basic Web Development (HTML5 Structure)",
        "Basic Version Control (Git & GitHub)"
      ]
    },

    stats: [
      { id: "projects", count: 4, suffix: "+", label: "Completed Projects", desc: "HTML web & 2D mini games" },
      { id: "certs", count: 1, suffix: "", label: "Training in Progress", desc: "Online programming training currently underway" },
      { id: "gamesDeveloped", count: 3, suffix: "+", label: "Games Developed", desc: "Games created with Scratch" },
      { id: "organizationalExperience", count: 1, suffix: "", label: "Organizational Experience" }
    ],

    skills: {
      technical: [
        { name: "Scratch", level: 85, tag: "Advanced", color: "green" },
        { name: "HTML (Basic Web Structure)", level: 70, tag: "Advanced", color: "orange" },
        { name: "Git & GitHub", level: 10, tag: "Beginner", color: "purple" }
      ],
      soft: [
        { name: "Curiosity & Self-Learning", level: 95, desc: "Eagerly testing new HTML tags and learning 2D game logic" },
        { name: "Creativity & Game Ideas", level: 90, desc: "Designing fun challenges and rules for mini games" },
        { name: "Problem Solving & Debugging", level: 84, desc: "Patiently finding solutions when game flow or HTML breaks" },
        { name: "Teamwork & Time Management", level: 82, desc: "Active in class X PPLG B and balancing study time well" }
      ]
    },

    projects: [
      {
        id: "mading-pplg",
        title: "Digital Bulletin Board - Class X PPLG B",
        category: "web",
        categoryLabel: "Web",
        badgeColor: "green",
        shortDesc: "An integrated class portal featuring lesson schedules, homework announcements, cleaning rosters, and classmate galleries.",
        fullDesc: "A responsive digital bulletin board platform designed for Class 10 PPLG B at SMKN 2 Banjarmasin. This web portal allows classmates and teachers to check daily timetables, upcoming homework deadlines, and classroom duty schedules.",
        features: [
          "Dynamic school timetable highlighting the current day",
          "Homework deadline tracker with pending/completed status",
          "Automated daily classroom duty roster",
          "Built with clean, semantic HTML5 structure",
          "Mobile-friendly layout for easy access at school"
        ],
        tech: ["Semantic HTML5", "Git & GitHub"],
        demoUrl: "https://putrisalsabila-dev.github.io/mading-x-pplg-b/",
        githubUrl: "https://github.com/putrisalsabila-dev/mading-x-pplg-b",
        accent: "green"
      },
      {
        id: "kuis-koding",
        title: "Student Coding Trivia & Quiz Game",
        category: "game",
        categoryLabel: "Mini Game",
        badgeColor: "yellow",
        shortDesc: "An interactive trivia game covering programming fundamentals, algorithm logic, and HTML tags with timer and high scores.",
        fullDesc: "An educational mini web-game created to help classmates review vocational software fundamentals in a fun, gamified way. Equipped with a 15-second countdown timer per question, a 3-hearts life system, high score tracking, and answer explanations.",
        features: [
          "Question bank covering HTML tags and basic logic",
          "Dynamic 15-second countdown timer per question",
          "Accuracy scoring system and High Score tracking",
          "Short explanations whenever an incorrect answer is selected"
        ],
        tech: ["2D Game Logic", "HTML5"],
        demoUrl: "https://putrisalsabila-dev.github.io/kuis-koding-pelajar/",
        githubUrl: "https://github.com/putrisalsabila-dev/kuis-koding-pelajar",
        accent: "yellow"
      },
      {
        id: "cuaca-kampus",
        title: "Campus Weather Forecast App",
        category: "web",
        categoryLabel: "Web",
        badgeColor: "blue",
        shortDesc: "A simple weather forecast web app to monitor weather conditions around SMKN 2 Banjarmasin and home.",
        fullDesc: "A simple weather information web project to check temperature forecasts, humidity, and daily reminders before heading to school in Banjarmasin.",
        features: [
          "Clean and easy-to-read weather information display",
          "Visual weather indicators (Sunny, Cloudy, Rainy)",
          "Helpful daily tips for students before going to school"
        ],
        tech: ["HTML5", "Basic Web"],
        demoUrl: "https://putrisalsabila-dev.github.io/cuaca-kampus/",
        githubUrl: "https://github.com/putrisalsabila-dev/cuaca-kampus",
        accent: "blue"
      }
    ],

    experience: [
      {
        id: "exp-osis",
        year: "2026 - Present",
        role: "Student Council Member",
        organization: "SMK Negeri 2 Banjarmasin",
        desc: "Participates in student organization activities, helps organize school events, and develops communication, teamwork, and responsibility while carrying out organizational duties."
      },
      {
        id: "exp-2",
        year: "2026 - Present",
        role: "Beginner Game Developer",
        organization: "PPLG Learning Project",
        desc: "Developing several simple games using Scratch, including Game ABC, Zombie Survival, and Game Matematika to learn programming logic."
      },
      {
        id: "exp-3",
        year: "2026 – Present",
        role: "Secretary 2",
        organization: "Class Officers, X PPLG B",
        desc: "Assist with class administration, manage attendance records, and support smooth communication and class activities."
      },
      {
        id: "exp-4",
        year: "2026 – Present",
        role: "Member",
        organization: "English Club",
        desc: "Participates in activities that develop English skills, build confidence, and strengthen communication abilities."
      }
    ],

    education: [
      {
        id: "edu-1",
        institution: "SMKN 2 Banjarmasin",
        level: "Vocational High School (SMK)",
        major: "Software and Game Development (PPLG)",
        period: "2026 - Present (Grade X PPLG B)",
        desc: "Focusing on PPLG fundamentals, 2D mini game logic, and basic HTML web structure."
      },
      {
        id: "edu-2",
        institution: "SMP Negeri 5 Alalak",
        level: "Junior High School (SMP)",
        major: "General Secondary Education",
        period: "2023 - 2026",
        desc: "Completed junior high school in Alalak, Barito Kuala with an early interest in technology and games.",
        photo: "assets/images/foto-kelulusan-smp.jpeg",
        photoAlt: "Graduation photo from SMP Negeri 5 Alalak"
      },
      {
        id: "edu-3",
        institution: "MI Inayatusshibyan",
        level: "Primary Education",
        major: "Primary Education",
        period: "2017 - 2023",
        desc: "Attended Madrasah Ibtidaiyah (Islamic elementary school), establishing an early foundation for my educational journey.",
        photo: "assets/images/foto-mi.jpeg",
        photoAlt: "Photo with classmates at MI Inayatusshibyan",
        photoButtonLabel: "Photo",
        photoHideButtonLabel: "Hide photo"
      }
    ],

    certificates: [
      {
        id: "cert-1",
        title: "Programming Training Certificate",
        issuer: "Dicoding Indonesia",
        year: "2026",
        status: "in-progress",
        desc: "Currently studying and completing the programming training curriculum to strengthen my skills in technology and software development.",
        topics: ["Introduction to Web & HTML", "Semantic Tags & Elements", "HTML Tables, Lists & Forms", "Web Document Structure"],
        evidenceImage: "assets/images/bukti-belajar-html.png",
        evidenceAlt: "Screenshot of the HTML Working with Lists lesson"
      }
    ],

    testimonials: [
      {
        id: "testi-bram",
        name: "Kak Bram",
        role: "Grade XII PPLG A",
        institution: "SMKN 2 Banjarmasin",
        avatar: "avatar-friend",
        quote: "The games turned out very good, simple enough for children, and the portfolio website design is quite attractive with claymorphism."
      },
      {
        id: "testi-khalishah",
        name: "Khalishah Husna",
        role: "Grade X PPLG B",
        institution: "SMKN 2 Banjarmasin",
        avatar: "avatar-friend",
        quote: "Puteri is always enthusiastic and diligent in learning the basics of HTML. She does not give up easily when facing difficulties and always tries to find out more until she truly understands."
      },
      {
        id: "testi-rizki",
        name: "M. Rizki F",
        role: "Grade X TJKT B",
        institution: "SMKN 2 Banjarmasin",
        avatar: "avatar-friend",
        quote: "The game made by Puteri is very good and easy to play. It looks attractive, the gameplay is simple, and it offers a fun and enjoyable experience."
      }
    ],

    blog: [
      {
        id: "box-model-plastisin",
        title: "Demystifying the CSS Box Model with Play-Doh Analogy",
        date: "November 20, 2026",
        readTime: "5 min read",
        category: "CSS",
        badgeColor: "orange",
        excerpt: "CSS can feel puzzling when buttons or cards unexpectedly shift out of place. Let's dissect Margin, Border, Padding, and Content using a simple modeling clay analogy!",
        content: `
          <p>Hello fellow code learners! When I first started learning CSS in 10th grade, I often found myself bewildered: <em>'Why is my card overflowing horizontally?'</em> or <em>'Why isn't this element spacing out properly?'</em></p>
          <p>The secret lies in the most fundamental concept of CSS: the <strong>Box Model</strong>. To make it memorable, let's imagine the Box Model as a handmade clay sculpture placed inside a gift box!</p>

          <h3>1. Content: The Main Gift Inside</h3>
          <p>Content is the actual payload of your element — whether it is heading text, a paragraph, or an image. Think of this as the delicate clay figurine sitting directly in the heart of your package.</p>

          <h3>2. Padding: The Soft Foam Cushioning</h3>
          <p>Have you ever seen protective foam inside a gift box to keep the item from breaking? That is your <strong>Padding</strong>! Padding gives breathable, soft space between the inner content and the outer container walls. If a button feels suffocated, add padding!</p>

          <h3>3. Border: The Sturdy Box Wall</h3>
          <p>The Border is the outer rim or boundary wall. In our Claymation 3D design, thick clay-brown outlines (<code>border: 3px solid #4A3B32</code>) provide that bold, tactile cartoon charm.</p>

          <h3>4. Margin: The Clearance Air Between Boxes</h3>
          <p>Finally, <strong>Margin</strong> is the empty perimeter outside your gift box walls. Margin pushes adjacent elements away so they don't collide.</p>

          <h3>Golden Tip for Students: Always Use Box-Sizing!</h3>
          <p>Always remember to include this snippet at the top of your stylesheet:</p>
          <pre><code>* {
  box-sizing: border-box;
}</code></pre>
          <p>With <code>border-box</code>, adding padding or border will never expand the overall width beyond your specified layout bounds. Zero headaches!</p>
        `
      },
      {
        id: "mengapa-vanilla-js",
        title: "Why Vocational Grade 10 Students Must Master Vanilla JS First",
        date: "November 24, 2026",
        readTime: "6 min read",
        category: "JavaScript",
        badgeColor: "yellow",
        excerpt: "It's tempting to jump straight into fancy frameworks like React or Vue. But as a 10th grader, here is why a solid Vanilla JS foundation pays massive dividends.",
        content: `
          <p>When starting web development in vocational school, the biggest temptation is watching YouTube tutorials highlighting cutting-edge frameworks like React or Next.js. They look fast and flashy!</p>
          <p>Yet our vocational teachers always remind us: <em>'The strength of your foundation dictates how tall your building can rise.'</em> And that foundation is <strong>pure Vanilla JavaScript</strong>.</p>

          <h3>1. Truly Understanding the DOM</h3>
          <p>When building this portfolio, every piece of interactivity — modals, project filtering, theme toggling — was written using native <code>document.querySelector</code> and <code>addEventListener</code>. This hands-on practice taught me exactly how browsers orchestrate HTML elements behind the scenes.</p>

          <h3>2. Zero Panic During Mysterious Bugs</h3>
          <p>If we dive into frameworks without mastering foundational JavaScript (like Scope, Callbacks, Array Methods, and Asynchrony), console errors leave us completely stranded. Vanilla JS builds rock-solid debugging instincts right from 10th grade!</p>

          <h3>3. Effortlessly Learning Any Future Tool</h3>
          <p>Frameworks come and go every few years, but ECMAScript fundamentals remain the core of web technology. Once you master the underlying logic, adopting any framework in 11th or 12th grade becomes an absolute breeze!</p>
        `
      },
      {
        id: "hosting-github-pages",
        title: "Simple Steps to Host Your Portfolio on GitHub Pages",
        date: "November 28, 2026",
        readTime: "4 min read",
        category: "Git & Web",
        badgeColor: "green",
        excerpt: "Have an HTML, CSS, and JS web project ready on your laptop? Let's take it online for free using GitHub Pages to showcase it to teachers and friends!",
        content: `
          <p>The proudest moment for any student learning web development is seeing their project accessible worldwide via a public internet link! Best of all, we don't need paid hosting or expensive domains to show off our student work.</p>

          <h3>Step 1: Clean Up File Structure</h3>
          <p>Ensure your main entry file is named exactly <code>index.html</code> (all lowercase) in the repository root. Reference your stylesheets and scripts with relative paths like <code>css/style.css</code> and <code>js/main.js</code>.</p>

          <h3>Step 2: Create a New GitHub Repository</h3>
          <p>Open GitHub, click <strong>New Repository</strong>, choose a clean name like <code>portfolio-clay-grade10</code>, and set it to <strong>Public</strong>.</p>

          <h3>Step 3: Push Your Code via Git</h3>
          <pre><code>git init
git add .
git commit -m "feat: initial 10th grade student portfolio"
git branch -M main
git remote add origin https://github.com/username/portfolio-clay-grade10.git
git push -u origin main</code></pre>

          <h3>Step 4: Enable GitHub Pages</h3>
          <p>Navigate to <strong>Settings</strong> in your GitHub repository and click on <strong>Pages</strong> in the sidebar. Under <em>Branch</em>, select <strong>main</strong> and <strong>/(root)</strong>, then hit <strong>Save</strong>.</p>
          <p>Wait 1–2 minutes, and voilà! Your site is live at <code>https://username.github.io/portfolio-clay-grade10/</code>, ready to share with your classmates and add to your profile bio!</p>
        `
      },
      {
        id: "tips-claymorphism-css",
        title: "Pro Tips for Captivating 3D Claymorphism in CSS",
        date: "November 30, 2026",
        readTime: "5 min read",
        category: "UI Design",
        badgeColor: "pink",
        excerpt: "Want to make a web interface that feels warm, playful, and reminiscent of stop-motion clay animation? Here are the box-shadow and border-radius recipes I used!",
        content: `
          <p>Web design doesn't have to be rigid, flat, or sterile. <strong>Claymorphism</strong> brings an organic, soft touch that perfectly reflects the playful curiosity of a student journey!</p>

          <h3>1. The Dual Inset Shadow Secret</h3>
          <p>To make a card look like an extruded lump of clay, combine an outer extruded drop shadow with dual inset shadows: one highlight along the top-left, and one subtle dark depth along the bottom-right.</p>
          <pre><code>box-shadow: 
  6px 7px 0px #4A3B32,                        /* Solid extruded 3D drop */
  inset 3px 3px 6px rgba(255, 255, 255, 0.8), /* Soft top-left clay highlight */
  inset -3px -3px 6px rgba(74, 59, 50, 0.12); /* Subtle bottom-right depth */</code></pre>

          <h3>2. Generously Rounded Radii</h3>
          <p>Avoid sharp edges! Soft clay never has harsh 90-degree corners. Use <code>border-radius: 24px</code> to <code>28px</code> for cards, and <code>border-radius: 9999px</code> (pill shape) for buttons and status badges.</p>

          <h3>3. Tactile Squish on Active Press</h3>
          <p>When buttons are clicked, make users feel like they are pressing down into real modeling clay. Collapse the bottom shadow and push the element down with <code>transform: translateY(4px)</code>. The feedback feels remarkably satisfying!</p>
        `
      }
    ],

    ui: {
      nav: {
        home: "Home",
        about: "About Me",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        education: "Education",
        testimonials: "Testimonials",
        blog: "Study Notes",
        contact: "Contact",
        downloadCv: "Download CV",
        themeToggle: "Toggle Theme",
        langToggle: "Ubah ke Bahasa Indonesia"
      },
      search: {
        button: "Search",
        title: "Search Portfolio",
        placeholder: "Search projects, skills, experience...",
        hint: "Type a keyword to search the portfolio.",
        noResults: "No matching results found.",
        resultsLabel: "Search results",
        statsTitle: "Stats"
      },
      hero: {
        badge: "10th Grade X PPLG B • SMKN 2 Banjarmasin",
        greeting: "Hi, I'm Puteri!",
        title: "Crafting Fun 2D Mini Games & HTML Web Pages 🚀",
        subtitle: "A 10th-grade Software and Game Development (PPLG) student at SMKN 2 Banjarmasin focusing on 2D mini games while learning HTML web fundamentals.",
        ctaProjects: "Explore Projects",
        downloadCv: "Download CV (PDF)",
        ctaContact: "Contact Me",
        noteButton: "A Little Note",
        noteTitle: "A Little Note",
        noteText: "Still learning and growing in the PPLG field. I enjoy trying new things, creating creative projects, and continuing to improve my coding skills."
      },
      about: {
        badge: "Profile & Values",
        title: "Getting to Know Puteri 👩‍💻",
        subtitle: "10th-grade X PPLG B student at SMKN 2 Banjarmasin passionate about 2D mini games and learning basic HTML.",
        nameLabel: "Name:",
        schoolLabel: "School:",
        majorLabel: "Major:",
        locationLabel: "Location:",
        passionLabel: "Main Focus:",
        quote: "Learning game logic and HTML basics with joy, trying new things, and growing every day!",
        storyHeading: "Coding Journey in Grade 10 🎮",
        storyP1: "My coding journey started when I joined the PPLG major at SMKN 2 Banjarmasin (Class X PPLG B). In 10th grade, I focus on sharpening 2D mini game logic while learning basic HTML structure to build web pages.",
        storyP2: "Besides practicing simple mini games and HTML pages, I am also starting to learn Git and GitHub basics to store and document my learning projects."
      },
      skills: {
        badge: "Competencies & Passions",
        title: "Technical & Soft Skills 🛠️",
        subtitle: "Technical skills and learning character I practice at SMKN 2 Banjarmasin (Class X PPLG B) and through self-study.",
        techTitle: "Technical Skills (Hard Skills)",
        techSub: "Scratch, HTML basics, and version control",
        softTitle: "Character & Soft Skills",
        softSub: "Learning attitude, communication, and teamwork",
        soft1Name: "Curiosity & Self-Learning",
        soft1Desc: "Eagerly testing new HTML tags and learning 2D game logic from tutorials and basic docs.",
        soft2Name: "Creativity & Game Ideas",
        soft2Desc: "Enjoying designing fun challenges, scoring systems, and rules for mini games.",
        soft3Name: "Problem Solving & Debugging",
        soft3Desc: "Used to tracing logic issues when game flow or HTML structure doesn't work as expected.",
        soft4Name: "Teamwork & Time Management",
        soft4Desc: "Actively collaborating with X PPLG B classmates and balancing schoolwork with coding practice."
      },
      projects: {
        badge: "Student Works Gallery",
        title: "Featured Projects & Coding Labs 💻",
        subtitle: "A showcase of web and mini game projects built during my studies in Class X PPLG B at SMKN 2 Banjarmasin.",
        searchPlaceholder: "Search projects (e.g. game, quiz, web)...",
        filterAll: "All",
        filterWeb: "Website",
        filterGame: "Mini Game",
        emptyTitle: "No Projects Found",
        emptyDesc: "Try using a different keyword or selecting another filter category.",
        btnDetail: "Project Details"
      },
      experience: {
        badge: "Milestones & Journey",
        title: "School Experience & Activities",
        subtitle: "Extracurricular clubs, competitions, and collaborative workshops that have built my discipline and confidence.",
      },
      education: {
        badge: "Credentials & History",
        title: "Education & Certifications",
        subtitle: "My formal education and the online programming training I am currently pursuing.",
        eduTitle: "School History",
        certTitle: "Online Course Certifications",
        credentialLabel: "Credential ID:",
        verifyBtn: "View Certificate"
      },
      testimonials: {
        badge: "Endorsements & Words",
        title: "What Others Say",
        subtitle: "Feedback from friends who tried my games and viewed my portfolio."
      },
      blog: {
        badge: "Student Study Notes",
        title: "Learning Articles & Notes",
        subtitle: "Documenting what I learn is the most rewarding way to solidify programming concepts and share with friends.",
        readArticle: "Read Full Note",
        minRead: "min read"
      },
      contact: {
        badge: "Let's Connect",
        title: "Get in Touch with Puteri",
        subtitle: "Have a question about my projects, want to collaborate on coding assignments, or just say hello? Send a message via the form below!",
        infoTitle: "Direct Contact Info",
        infoDesc: "I am always open to discussing school assignments, open-source beginner projects, and learning tips.",
        nameLabel: "Your Full Name",
        namePlaceholder: "Enter your full name...",
        emailLabel: "Active Email Address",
        emailPlaceholder: "example: name@email.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "e.g. Question regarding the 3D clay calculator...",
        messageLabel: "Your Message",
        messagePlaceholder: "Write your friendly message here...",
        sendBtn: "Send Message Now 🚀",
        nameError: "Name must contain at least 2 characters",
        emailError: "Enter a valid email address",
        subjectError: "Subject must contain at least 3 characters",
        messageError: "Message must contain at least 10 characters",
        invalidForm: "Please check your form entries.",
        emailOpening: "Your message is ready. Finish sending it in the email app that opened.",
        socialTitle: "Find Me on Social Media:"
      },
      footer: {
        aboutTitle: "Puteri Salsabila",
        desc: "10th-grade student at SMKN 2 Banjarmasin (X PPLG B). Focusing on 2D Mini Games & learning HTML basics.",
        quickLinks: "Quick Navigation",
        socialLinks: "Social Media",
        copyright: "&copy; 2026 Puteri Salsabila (X PPLG B - SMKN 2 Banjarmasin). All Rights Reserved.",
        credit: "Handcrafted with love, pure semantic HTML5, CSS3 Claymorphism & Vanilla JavaScript.",
        backTop: "Back to Top"
      },
      modal: {
        featuresTitle: "Key Features:",
        techTitle: "Technologies Used:",
        linksTitle: "Live Links:",
        closeBtn: "Close Window",
        certTopics: "Topics Covered:"
      },
      toast: {
        successMessage: "Thank you so much! Your message was delivered to Puteri. I will reply soon! 😊",
        errorMessage: "Please fill out all form fields before submitting!",
        cvDownload: "Printable student CV opened! Click 'Save to PDF' in your browser's print dialog!"
      }
    }
  }
};
