/* ==========================================================================
   TACTILE INVESTIGATION BOARD ENGINE (js/board.js)
   - Dynamic SVG Red Strings ON TOP of files (Hero, Project+Sticky, Experience Trail)
   - Hover Glow & Pulse Mechanics
   - Category Filter & Re-layout String Sync
   - Case File Modal
   ========================================================================== */

const CASE_FILES = {
    'eros': {
        code: 'CASE // #PRJ-01-EROS',
        classification: 'EMBEDDED & ROBOTICS DIVISION',
        title: 'ERSOW Robot Soccer',
        subtitle: 'EEPIS Robot Soccer On Wheeled — PENS Competitive Robotics',
        summary: 'Pengembangan perangkat keras (Hardware) dan sistem tertanam real-time untuk tim robot sepak bola beroda Politeknik Elektronika Negeri Surabaya (PENS) pada ajang Kontes Robot Indonesia (KRI).',
        notes: [
            'Perancangan dan integrasi papan sirkuit elektronik serta antarmuka mikrokontroler STM32 untuk manuver robot beroda kecepatan tinggi.',
            'Implementasi firmware berbasis C/C++ untuk pembacaan sensor presisi, kendali aktuator penendang/penggiring, serta komunikasi antar-modul.',
            'Kalibrasi perangkat keras, diagnostik lapangan, dan uji ketahanan sistem selama siklus riset kompetisi robotika.'
        ],
        stack: ['Hardware', 'C/C++', 'Robotics', 'STM32', 'Embedded Systems'],
        repoUrl: 'https://github.com/Jeul-Si-666'
    },
    'motor-pid': {
        code: 'CASE // #PRJ-02-PID',
        classification: 'CONTROL SYSTEMS LAB',
        title: 'Arduino Due DC Motor PID',
        subtitle: 'Closed-Loop Velocity Control & Real-Time Serial Telemetry',
        summary: 'Sistem kendali motor DC presisi menggunakan rotary encoder, LCD keypad shield, sinyal inverted PWM, algoritma PID control loop-tertutup, serta telemetri serial real-time.',
        notes: [
            'Pembacaan pulsa quadrature rotary encoder berbasis hardware interrupt pada Arduino Due untuk estimasi RPM beresolusi tinggi.',
            'Pembangkitan sinyal inverted PWM dan penalaan konstanta Kp, Ki, Kd secara langsung melalui antarmuka LCD Keypad Shield.',
            'Streaming telemetri serial dua arah secara real-time untuk pemantauan respons transien dan kestabilan kecepatan motor.'
        ],
        stack: ['Arduino', 'Control Systems', 'C++', 'Arduino Due', 'Inverted PWM', 'PID Control'],
        repoUrl: 'https://github.com/Jeul-Si-666'
    },
    'line-sim': {
        code: 'CASE // #PRJ-03-SIM',
        classification: 'SIMULATION & WEB TOOLING',
        title: 'Line-Follower Track Simulator',
        subtitle: 'HTML5 Canvas & PDF.js Blueprint Track Binarization Engine',
        summary: 'Simulator lintasan robot line-follower berbasis web menggunakan HTML5 Canvas dan PDF.js untuk merender, mengatur skala fisik, dan melakukan binarisasi peta trek secara presisi.',
        notes: [
            'Impor langsung dokumen cetak biru lintasan berformat PDF menggunakan PDF.js dengan pengaturan skala resolusi kanvas.',
            'Pipeline pemrosesan citra thresholding biner hitam-putih pada HTML5 Canvas untuk mengekstraksi jalur trek secara akurat.',
            'Pengujian pembacaan sensor virtual di atas peta lintasan sebelum algoritma diterapkan ke perangkat keras robot.'
        ],
        stack: ['JavaScript', 'HTML5 Canvas', 'PDF.js', 'Image Thresholding'],
        repoUrl: 'https://github.com/Jeul-Si-666'
    },
    'arbain': {
        code: 'CASE // #PRJ-04-FLOW',
        classification: 'FULL-STACK WEB SYSTEM',
        title: 'Arbain OneFlow',
        subtitle: 'Consignment CRM, Pharmacy Sales Monitoring & Raw Material Early-Warning',
        summary: 'Aplikasi CRM konsinyasi dan pemantauan penjualan apotek terpadu yang dilengkapi sistem peringatan dini (early-warning) ketersediaan bahan baku.',
        notes: [
            'Arsitektur backend menggunakan Python & Django untuk pencatatan distribusi konsinyasi apotek, rekonsiliasi stok, dan histori penjualan.',
            'Sistem peringatan dini otomatis ketika stok bahan baku mendekati ambang batas minimum produksi.',
            'Antarmuka dashboard interaktif berbasis TypeScript untuk mempermudah audit mitra apotek dan pempermudah pemantauan operasional.'
        ],
        stack: ['Python', 'Django', 'TypeScript', 'CRM', 'Inventory Telemetry'],
        repoUrl: 'https://github.com/Jeul-Si-666'
    },
    'kotoba': {
        code: 'CASE // #PRJ-05-KTBA',
        classification: 'EDTECH & LANGUAGE INTERFACE',
        title: 'Kotoba Flow',
        subtitle: 'Tiered Japanese Vocabulary Trainer with Spaced-Recall Mechanics',
        summary: 'Aplikasi pembelajaran kosakata bahasa Jepang bertingkat dengan pemisahan modul kata kerja (Doushi) dan kata sifat (Keiyoushi) serta sistem pengulangan berkala (spaced-recall).',
        notes: [
            'Struktur level bertahap yang memisahkan latihan kata kerja dan kata sifat bahasa Jepang agar progres belajar lebih terarah.',
            'Algoritma spaced-recall untuk menjadwalkan ulang kosakata yang sulit diingat guna memperkuat memori jangka panjang.',
            'Perancangan UI/UX yang bersih, responsif, dan nyaman digunakan untuk latihan harian persiapan JLPT.'
        ],
        stack: ['Web App', 'Japanese', 'UI/UX', 'JavaScript', 'Spaced-Recall'],
        repoUrl: 'https://github.com/Jeul-Si-666'
    },
    'nice-music': {
        code: 'CASE // #PRJ-06-NICE',
        classification: 'MOBILE APPLICATION',
        title: 'NiCe Music',
        subtitle: 'Cross-Platform Native Android Audio Player',
        summary: 'Aplikasi pemutar musik Android yang dibangun secara native lintas platform menggunakan Flutter dan Dart dengan antarmuka modern yang responsif.',
        notes: [
            'Pengembangan aplikasi mobile lintas platform menggunakan Flutter & Dart dengan performa pemutaran audio lokal yang ringan.',
            'Pengelolaan pustaka lagu perangkat, daftar putar (playlist), serta kontrol pemutaran latar belakang yang mulus.',
            'Desain antarmuka pemutar musik yang intuitif dengan perhatian pada detail visual dan ergonomi layar sentuh.'
        ],
        stack: ['Flutter', 'Dart', 'Mobile', 'Android', 'Audio Player'],
        repoUrl: 'https://github.com/Jeul-Si-666'
    }
};

// ==========================================================================
// 0B. PERSONAL BOOK RECOMMENDATIONS DATA (MUDAH DIUBAH SESUAI BUKU FAVORIT!)
// ==========================================================================
const RECOMMENDED_BOOKS = [
    {
        id: 'filosofi-teras',
        title: 'Filosofi Teras',
        author: 'Henry Manampiring',
        category: 'Stoikisme & Mental',
        coverImg: 'assets/books/filosofi-teras.jpg',
        coverBg: 'linear-gradient(155deg, #1e293b 0%, #0f172a 100%)',
        coverAccent: '#fbbf24',
        rot: '-1.1deg',
        whyRecommend: 'Buku ini benar-benar menempa mental jadi jauh lebih kuat, tenang, dan tahan banting. Lewat konsep Dikotomi Kendali dari filsafat Stoa, kita dilatih memisahkan hal yang berada di bawah kendali kita (pikiran, usaha, respons) dari hal di luar kendali kita (hasil akhir maupun opini orang lain), sehingga tidak mudah goyah oleh overthinking.',
        favoriteQuote: '"Kita tidak bisa memilih situasi kita, tetapi kita selalu bisa menentukan sikap kita atas situasi yang sedang dialami. Kita lebih sering menderita di dalam pikiran kita sendiri daripada di kenyataan."',
        takeaways: [
            'Menerapkan Dikotomi Kendali agar energi mental fokus pada usaha dan sikap sendiri, bukan mencemaskan hal di luar kuasa kita.',
            'Menghentikan rantai emosi negatif dan overthinking menggunakan nalar yang jernih dan objektif.',
            'Membangun ketangguhan mental yang realistis di tengah tekanan tanpa terjebak toxic positivity.'
        ]
    },
    {
        id: 'madilog',
        title: 'Madilog',
        author: 'Tan Malaka',
        category: 'Filsafat & Logika Ilmiah',
        coverImg: 'assets/books/madilog.jpg',
        coverBg: 'linear-gradient(155deg, #7f1d1d 0%, #3b0707 100%)',
        coverAccent: '#fde68a',
        rot: '1.2deg',
        whyRecommend: 'Salah satu buku paling fundamental yang mengubah cara pandang saya terhadap dunia agar lebih materialistik dan ilmiah ketimbang terjebak "Logika Mistika". Buku ini mengajarkan kita membedah realitas lewat bukti nyata (Materialisme), gerak perubahan (Dialektika), dan penalaran sebab-akibat yang terstruktur (Logika).',
        favoriteQuote: '"Selama toko buku ada, selama itu pustaka bisa dibentuk kembali. Kalau perlu dan memang perlu, pakaian dan makanan dikurangi."',
        takeaways: [
            'Melepaskan diri dari Logika Mistika yang membuat manusia pasrah pada takhayul tanpa mencari akar sebab-akibat nyata.',
            'Menjadikan Materialisme, Dialektika, dan Logika sebagai pisau analisis yang tajam dalam sains maupun persoalan hidup.',
            'Menumbuhkan kemerdekaan berpikir yang kritis, rasional, dan selalu berpijak pada kenyataan empiris.'
        ]
    },
    {
        id: 'sisi-tergelap-surga',
        title: 'Sisi Tergelap Surga',
        author: 'Brian Khrisna',
        category: 'Fiksi Realis & Sosial',
        coverImg: 'assets/books/sisi-tergelap-surga.jpg',
        coverBg: 'linear-gradient(155deg, #18181b 0%, #09090b 100%)',
        coverAccent: '#fb923c',
        rot: '-0.9deg',
        whyRecommend: 'Buku terbaik untuk memahami sisi lain dari dunia yang sering dianggap indah seperti "surga", sekaligus menelanjangi sisi lain dari manusia itu sendiri. Kisah orang-orang pinggiran kota di dalamnya membuka mata kita tentang kerasnya realitas di balik gemerlap kota dan mengajarkan empati tanpa menghakimi.',
        favoriteQuote: '"Beberapa anak memang terlahir beruntung di tengah keluarga yang berkecukupan materi. Sisanya lebih beruntung karena diberi hati dan tulang yang kuat untuk berusaha sendiri."',
        takeaways: [
            'Menyelami potret getir kehidupan masyarakat marjinal yang berjuang bertahan hidup di balik bayang-bayang kota besar.',
            'Memahami bahwa manusia tidak pernah hitam-putih; selalu ada luka dan alasan pelik di balik pilihan hidup seseorang.',
            'Menampar kesadaran kita agar lebih membumi, bersyukur, dan memanusiakan sesama.'
        ]
    },
    {
        id: 'cerita-cerita-muram',
        title: 'Cerita-Cerita Muram',
        author: 'Fyodor Dostoevsky',
        category: 'Sastra Klasik Psikologis',
        coverImg: 'assets/books/cerita-cerita-muram.jpg',
        coverBg: 'linear-gradient(155deg, #1f2e27 0%, #0b1410 100%)',
        coverAccent: '#fda4af',
        rot: '1.1deg',
        whyRecommend: 'Kumpulan cerpen tajam dari Dostoevsky yang berusaha menyelami sisi paling rapuh, cemas, dan sunyi dari batin manusia. Lewat kisah orang-orang kecil yang terasing, buku ini memperlihatkan bagaimana rasa malu yang dipendam, ketakutan akan masa depan, dan kerentanan jiwa adalah bagian paling manusiawi dari diri kita.',
        favoriteQuote: '"Derita manusia tidak selalu datang lewat tragedi mahadahsyat; ia sering merayap perlahan melalui rasa malu yang menumpuk, kecemasan akut, dan luka batin yang dibiarkan menganga dalam kesunyian."',
        takeaways: [
            'Eksplorasi psikologis mendalam lewat cerpen klasik seperti Polzunkov, Tuan Prohartchin, hingga Ksatria Cilik.',
            'Memotret kecemasan eksistensial, ironi sosial, dan pertarungan batin manusia di hadapan kerasnya realitas.',
            'Melatih kepekaan batin dalam memahami kerapuhan serta kompleksitas jiwa manusia.'
        ]
    }
];

function renderBooksSection() {
    const grid = document.getElementById('books-grid');
    if (!grid) return;

    grid.innerHTML = RECOMMENDED_BOOKS.map((book, idx) => `
        <article
            class="book-rec-card flex flex-col sm:flex-row items-center sm:items-start gap-2.5 sm:gap-5"
            style="--rot: ${book.rot};"
            data-book-id="${book.id}"
            role="button"
            tabindex="0"
        >
            <span id="pin-book-${idx}" class="pushpin pushpin-red book-rec-pin left-1/2 -translate-x-1/2 -top-2"></span>

            <!-- Left: 3D Physical Book Cover -->
            <div class="book-cover-3d" style="--book-bg: ${book.coverBg};">
                <div class="w-full h-full rounded-[2px_5px_5px_2px] overflow-hidden relative flex flex-col justify-between p-2 sm:p-3 pl-3 sm:pl-4 border border-white/15">
                    <img
                        src="${book.coverImg}"
                        alt="Sampul buku ${book.title} karya ${book.author} — Rekomendasi Zelcy Wiluarta"
                        loading="lazy"
                        decoding="async"
                        class="absolute inset-0 w-full h-full object-cover z-[2]"
                        onerror="this.style.display='none';"
                    >
                    <span class="text-[6.5px] sm:text-[7.5px] uppercase tracking-widest opacity-80 border-b border-white/20 pb-0.5 sm:pb-1" style="color:${book.coverAccent};">
                        #${idx + 1}
                    </span>
                    <div class="my-auto py-0.5">
                        <p class="font-bold text-[9.5px] sm:text-[12.5px] leading-tight sm:leading-snug text-white line-clamp-3 sm:line-clamp-4">
                            ${book.title}
                        </p>
                    </div>
                    <span class="text-[7px] sm:text-[8px] text-white/75 truncate">
                        ${book.author}
                    </span>
                </div>
                <span class="book-ribbon-mark" aria-hidden="true"></span>
            </div>

            <!-- Right: Library Review & "Kenapa Saya Merekomendasikan Itu" -->
            <div class="flex-1 min-w-0 w-full text-center sm:text-left">
                <div class="hidden sm:flex flex-wrap items-center justify-between gap-1 border-b border-stone-800/20 pb-1.5 mb-2">
                    <span class="px-2 py-0.5 bg-red-900/10 text-red-900 text-[9.5px] font-bold uppercase tracking-wider rounded-sm">
                        ${book.category}
                    </span>
                    <span class="text-[9.5px] text-stone-500">ZELCY'S PICK ★</span>
                </div>

                <h3 class="text-xs sm:text-[17px] font-bold text-stone-900 leading-tight sm:leading-snug truncate sm:whitespace-normal">
                    ${book.title}
                </h3>
                <p class="text-[9.5px] sm:text-[11.5px] font-semibold text-stone-600 mb-1.5 sm:mb-2.5 truncate">
                    ${book.author}
                </p>

                <!-- Highlighted Personal Reason Box -->
                <div class="bg-[#faf6eb]/90 border-l-[2.5px] sm:border-l-[3px] border-red-800 p-1.5 sm:p-2.5 rounded-r-sm shadow-sm text-left">
                    <span class="block text-[8px] sm:text-[9.5px] font-bold uppercase tracking-wider text-red-900 mb-0.5">
                        Kenapa Direkomendasikan:
                    </span>
                    <p class="font-note text-[10.5px] sm:text-[13.5px] text-stone-800 leading-tight sm:leading-snug line-clamp-3 sm:line-clamp-none">
                        ${book.whyRecommend}
                    </p>
                </div>

                <div class="mt-1.5 sm:mt-2.5 flex items-center justify-end text-[8.5px] sm:text-[10px] font-bold text-red-950 sm:text-stone-700 hover:text-red-900">
                    <span>📖 KUTIPAN →</span>
                </div>
            </div>
        </article>
    `).join('');

    // Attach click & hover sync events to each book card
    grid.querySelectorAll('.book-rec-card[data-book-id]').forEach(card => {
        card.addEventListener('click', () => {
            if (card.dataset.bookId) openBookModal(card.dataset.bookId);
        });
        card.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && card.dataset.bookId) {
                e.preventDefault();
                openBookModal(card.dataset.bookId);
            }
        });
        card.addEventListener('pointerenter', () => animateStringSync(320));
        card.addEventListener('pointerleave', () => animateStringSync(320));
    });
}

function openBookModal(bookId) {
    const book = RECOMMENDED_BOOKS.find(b => b.id === bookId);
    if (!book) return;

    const modal = document.getElementById('case-modal');
    const tabCode = document.getElementById('modal-tab-code');
    const body = document.getElementById('modal-content-body');
    if (!modal || !body) return;

    if (tabCode) tabCode.textContent = `READING NOTE // ${book.category.toUpperCase()}`;

    body.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 pr-20 border-b border-stone-800/25 pb-3">
            <div>
                <span class="text-[10px] font-bold tracking-[0.18em] text-red-900 uppercase block">
                    REKOMENDASI BACAAN ZELCY
                </span>
                <h2 id="modal-title" class="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight mt-0.5">
                    ${book.title}
                </h2>
                <p class="font-hand text-[20px] text-stone-700 leading-tight">
                    Penulis: ${book.author}
                </p>
            </div>
            <span class="rubber-stamp text-[9.5px]">RECOMMENDED</span>
        </div>

        <div class="case-inner-sheet p-4 sm:p-5 space-y-3.5 text-stone-800">
            <div>
                <h3 class="text-[10px] font-bold uppercase tracking-widest text-red-900 mb-1">
                    01 // KENAPA BUKU INI SAYA REKOMENDASIKAN
                </h3>
                <p class="font-note text-[15px] leading-relaxed text-stone-900">
                    ${book.whyRecommend}
                </p>
            </div>

            <div class="border-t border-dashed border-stone-700/25 pt-3">
                <h3 class="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1">
                    02 // KUTIPAN / INTISARI FAVORIT
                </h3>
                <blockquote class="font-hand text-[21px] text-red-950 italic leading-snug pl-3 border-l-2 border-red-800/60">
                    ${book.favoriteQuote}
                </blockquote>
            </div>

            <div class="border-t border-dashed border-stone-700/25 pt-3">
                <h3 class="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-2">
                    03 // POIN PENTING YANG BISA DIAMBIL
                </h3>
                <ul class="space-y-2 text-[12.5px] leading-relaxed text-stone-800">
                    ${book.takeaways.map(pt => `
                        <li class="flex items-start gap-2">
                            <span class="text-red-800 font-bold mt-0.5">&gt;</span>
                            <span>${pt}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

// Static red-string topology definitions (Hero, Project->Note pairs, and Chronological Experience Trail)
const STATIC_TOPOLOGY = [
    // 1. Hero Section Strings (Dossier -> Photo Polaroid -> Arsenal Sticky Note)
    { from: 'pin-hero-dossier', to: 'pin-hero-photo', style: 'primary', group: 'hero' },
    { from: 'pin-hero-photo', to: 'pin-hero-sticky', style: 'primary', group: 'hero' },

    // 2. Project Polaroid <-> Dedicated Sticky Note Pairs
    { from: 'pin-proj-eros', to: 'pin-note-eros', style: 'primary', group: 'cluster-eros' },
    { from: 'pin-proj-motor-pid', to: 'pin-note-motor-pid', style: 'primary', group: 'cluster-motor-pid' },
    { from: 'pin-proj-line-sim', to: 'pin-note-line-sim', style: 'primary', group: 'cluster-line-sim' },
    { from: 'pin-proj-arbain', to: 'pin-note-arbain', style: 'primary', group: 'cluster-arbain' },
    { from: 'pin-proj-kotoba', to: 'pin-note-kotoba', style: 'primary', group: 'cluster-kotoba' },
    { from: 'pin-proj-nice-music', to: 'pin-note-nice-music', style: 'primary', group: 'cluster-nice-music' },

    // 3. Experience Section: Sequential Chronological Red String (Start -> #01 -> #02 -> #03 -> #04 -> #05)
    { from: 'pin-exp-start', to: 'pin-exp-1', style: 'timeline', group: 'exp-1' },
    { from: 'pin-exp-1', to: 'pin-exp-2', style: 'timeline', group: 'exp-1 exp-2' },
    { from: 'pin-exp-2', to: 'pin-exp-3', style: 'timeline', group: 'exp-2 exp-3' },
    { from: 'pin-exp-3', to: 'pin-exp-4', style: 'timeline', group: 'exp-3 exp-4' },
    { from: 'pin-exp-4', to: 'pin-exp-5', style: 'timeline', group: 'exp-4 exp-5' }
];

function buildActiveTopology() {
    const isMobile = window.innerWidth < 768;
    const dynamicBackbone = [];

    if (!isMobile) {
        const visibleClusters = Array.from(document.querySelectorAll('.project-cluster')).filter(
            el => el.style.display !== 'none'
        );

        // Desktop: Chain visible projects neatly in 2 lanes from #pin-projects-hub
        visibleClusters.forEach((cluster, idx) => {
            const cid = cluster.dataset.clusterId;
            const targetPin = `pin-proj-${cid}`;
            if (idx < 2) {
                dynamicBackbone.push({
                    from: 'pin-projects-hub',
                    to: targetPin,
                    style: 'backbone',
                    group: `proj-${cid}`
                });
            } else {
                const prevCid = visibleClusters[idx - 2].dataset.clusterId;
                dynamicBackbone.push({
                    from: `pin-proj-${prevCid}`,
                    to: targetPin,
                    style: 'backbone',
                    group: `proj-${cid}`
                });
            }
        });

        // Desktop: Chain recommended books neatly from #pin-books-hub
        const bookPins = Array.from(document.querySelectorAll('.book-rec-pin'));
        bookPins.forEach((pinEl, idx) => {
            if (!pinEl.id) return;
            if (idx < 2) {
                dynamicBackbone.push({
                    from: 'pin-books-hub',
                    to: pinEl.id,
                    style: 'backbone',
                    group: `book-${idx}`
                });
            } else {
                dynamicBackbone.push({
                    from: bookPins[idx - 2].id,
                    to: pinEl.id,
                    style: 'backbone',
                    group: `book-${idx}`
                });
            }
        });

        // Desktop: Chain visible guestbook notes neatly across top pins
        const guestbookPins = Array.from(document.querySelectorAll('.gb-note-pin'));
        if (document.getElementById('pin-gb-form')) {
            dynamicBackbone.push({
                from: 'pin-gb-hub',
                to: 'pin-gb-form',
                style: 'backbone',
                group: 'gb-form'
            });
        }
        guestbookPins.slice(0, 9).forEach((pinEl, idx) => {
            if (!pinEl.id) return;
            const fromId = idx === 0 ? 'pin-gb-hub' : guestbookPins[idx - 1].id;
            dynamicBackbone.push({
                from: fromId,
                to: pinEl.id,
                style: 'backbone',
                group: `gb-${idx}`
            });
        });
    }

    // On mobile, connect Hero Photo<->Sticky side-by-side pair + Project<->Sticky side-by-side pairs + Experience 2x2 zig-zag!
    const baseTopology = isMobile
        ? STATIC_TOPOLOGY.filter(item => item.from !== 'pin-hero-dossier')
        : STATIC_TOPOLOGY;

    return [...baseTopology, ...dynamicBackbone];
}

let renderedStrings = [];
let rafScheduled = false;

// ==========================================================================
// 1. CUTTING MAT RULERS & CURSOR LAMP
// ==========================================================================
function buildRulers() {
    const rulerTop = document.getElementById('ruler-top');
    const rulerLeft = document.getElementById('ruler-left');

    if (rulerTop) {
        let htmlX = '';
        for (let px = 0; px <= 2400; px += 50) {
            const cm = (px / 50) * 5;
            htmlX += `<span class="ruler-mark-x" style="left:${px}px">${String(cm).padStart(2, '0')}</span>`;
        }
        rulerTop.innerHTML = htmlX;
    }

    if (rulerLeft) {
        let htmlY = '';
        for (let py = 0; py <= 2000; py += 50) {
            const cm = (py / 50) * 5;
            htmlY += `<span class="ruler-mark-y" style="top:${py}px">${String(cm).padStart(2, '0')}</span>`;
        }
        rulerLeft.innerHTML = htmlY;
    }
}

function initCursorLamp() {
    let lampRaf = null;
    window.addEventListener('pointermove', e => {
        if (!lampRaf) {
            const x = e.clientX;
            const y = e.clientY;
            lampRaf = requestAnimationFrame(() => {
                document.documentElement.style.setProperty('--cursor-x', `${x}px`);
                document.documentElement.style.setProperty('--cursor-y', `${y}px`);
                lampRaf = null;
            });
        }
    });
}

// ==========================================================================
// 1B. ANIMATED ELECTRONIC WORKBENCH PROPS (RESISTORS, SOLDER, IC, LED, CAP)
// ==========================================================================
const COMPONENT_SVGS = {
    // 10k Ohm Carbon Film Resistor (Brown-Black-Orange-Gold)
    resistorCarbon: `
        <svg width="78" height="24" viewBox="0 0 78 24" fill="none">
            <line x1="2" y1="12" x2="20" y2="12" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="58" y1="12" x2="76" y2="12" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
            <rect x="18" y="5" width="42" height="14" rx="6" fill="#d6b588" stroke="#785c38" stroke-width="1.2"/>
            <rect x="25" y="5.5" width="3.8" height="13" fill="#7c2d12"/>
            <rect x="32" y="5.5" width="3.8" height="13" fill="#1c1917"/>
            <rect x="39" y="5.5" width="3.8" height="13" fill="#ea580c"/>
            <rect x="49" y="5.5" width="3.2" height="13" fill="#eab308"/>
        </svg>`,

    // 220 Ohm Metal Film Precision Resistor (Blue body)
    resistorMetal: `
        <svg width="76" height="24" viewBox="0 0 76 24" fill="none">
            <line x1="2" y1="12" x2="19" y2="12" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
            <line x1="57" y1="12" x2="74" y2="12" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
            <rect x="18" y="5.5" width="40" height="13" rx="5.5" fill="#38bdf8" fill-opacity="0.85" stroke="#0369a1" stroke-width="1.2"/>
            <rect x="24" y="6" width="3.4" height="12" fill="#dc2626"/>
            <rect x="30" y="6" width="3.4" height="12" fill="#dc2626"/>
            <rect x="36" y="6" width="3.4" height="12" fill="#78350f"/>
            <rect x="47" y="6" width="3" height="12" fill="#facc15"/>
        </svg>`,

    // Soldering Iron Pencil + Glowing Hot Tip + Drifting Rosin Flux Smoke
    solderingIron: `
        <svg width="118" height="44" viewBox="0 0 118 44" fill="none">
            <path class="solder-smoke-path" d="M12 24 C 4 16, 18 10, 10 2" stroke="#a7f3d0" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/>
            <polygon class="solder-tip-glow" points="12,26 26,23 26,29" fill="#fb923c"/>
            <rect x="26" y="23.5" width="24" height="5" fill="#94a3b8" stroke="#475569" stroke-width="0.9"/>
            <rect x="50" y="21" width="10" height="10" rx="1.5" fill="#ca8a04"/>
            <rect x="60" y="19.5" width="44" height="13" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.2"/>
            <line x1="70" y1="22" x2="70" y2="30" stroke="#475569" stroke-width="1.5"/>
            <line x1="76" y1="22" x2="76" y2="30" stroke="#475569" stroke-width="1.5"/>
            <path d="M104 26 Q 114 26, 116 34" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
        </svg>`,

    // Coiled Tin Rosin-Core Solder Wire
    solderCoil: `
        <svg width="68" height="42" viewBox="0 0 68 42" fill="none">
            <path d="M8 30 C 8 14, 22 14, 22 28 C 22 14, 34 14, 34 28 C 34 14, 46 14, 46 28 C 46 34, 56 36, 64 20"
                  stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="64" cy="20" r="2.2" fill="#f8fafc"/>
        </svg>`,

    // STM32 LQFP Microcontroller Chip
    stm32Chip: `
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
            <g stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round">
                <line x1="16" y1="4" x2="16" y2="11"/><line x1="22" y1="4" x2="22" y2="11"/><line x1="28" y1="4" x2="28" y2="11"/><line x1="34" y1="4" x2="34" y2="11"/><line x1="40" y1="4" x2="40" y2="11"/>
                <line x1="16" y1="45" x2="16" y2="52"/><line x1="22" y1="45" x2="22" y2="52"/><line x1="28" y1="45" x2="28" y2="52"/><line x1="34" y1="45" x2="34" y2="52"/><line x1="40" y1="45" x2="40" y2="52"/>
                <line x1="4" y1="16" x2="11" y2="16"/><line x1="4" y1="22" x2="11" y2="22"/><line x1="4" y1="28" x2="11" y2="28"/><line x1="4" y1="34" x2="11" y2="34"/><line x1="4" y1="40" x2="11" y2="40"/>
                <line x1="45" y1="16" x2="52" y2="16"/><line x1="45" y1="22" x2="52" y2="22"/><line x1="45" y1="28" x2="52" y2="28"/><line x1="45" y1="34" x2="52" y2="34"/><line x1="45" y1="40" x2="52" y2="40"/>
            </g>
            <rect x="11" y="11" width="34" height="34" rx="3" fill="#182220" stroke="#64748b" stroke-width="1.3"/>
            <circle cx="16.5" cy="16.5" r="2" fill="#eab308"/>
            <text x="28" y="31" text-anchor="middle" fill="#94a3b8" font-size="6.5" font-family="monospace">STM32</text>
        </svg>`,

    // 5mm Red Diffused LED
    ledRed: `
        <svg width="34" height="54" viewBox="0 0 34 54" fill="none">
            <line x1="13" y1="26" x2="13" y2="51" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="21" y1="26" x2="21" y2="44" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
            <g class="led-bulb-glow">
                <path d="M9 24 V14 A8 8 0 0 1 25 14 V24 Z" fill="#ef4444" fill-opacity="0.82" stroke="#fca5a5" stroke-width="1"/>
                <rect x="7.5" y="23.5" width="19" height="3.2" rx="1" fill="#dc2626"/>
                <ellipse cx="14" cy="13" rx="2" ry="3.5" fill="#ffffff" fill-opacity="0.45"/>
            </g>
        </svg>`,

    // 5mm Emerald LED
    ledGreen: `
        <svg width="34" height="54" viewBox="0 0 34 54" fill="none">
            <line x1="13" y1="26" x2="13" y2="51" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="21" y1="26" x2="21" y2="44" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
            <g class="led-bulb-glow">
                <path d="M9 24 V14 A8 8 0 0 1 25 14 V24 Z" fill="#10b981" fill-opacity="0.8" stroke="#6ee7b7" stroke-width="1"/>
                <rect x="7.5" y="23.5" width="19" height="3.2" rx="1" fill="#059669"/>
                <ellipse cx="14" cy="13" rx="2" ry="3.5" fill="#ffffff" fill-opacity="0.4"/>
            </g>
        </svg>`,

    // Radial Electrolytic Capacitor (100uF)
    capacitorElec: `
        <svg width="36" height="56" viewBox="0 0 36 56" fill="none">
            <line x1="13" y1="33" x2="13" y2="53" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="23" y1="33" x2="23" y2="47" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="8" y="7" width="20" height="26" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>
            <rect x="22" y="7.6" width="4.5" height="24.8" rx="1" fill="#cbd5e1" fill-opacity="0.85"/>
            <line x1="24.2" y1="12" x2="24.2" y2="16" stroke="#1e293b" stroke-width="1.3"/>
            <line x1="24.2" y1="22" x2="24.2" y2="26" stroke="#1e293b" stroke-width="1.3"/>
        </svg>`,

    // Ceramic Disc Capacitor (104)
    capacitorCeramic: `
        <svg width="34" height="50" viewBox="0 0 34 50" fill="none">
            <path d="M13 24 L11 47 M21 24 L23 47" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round"/>
            <circle cx="17" cy="15" r="10" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>
            <text x="17" y="18" text-anchor="middle" fill="#fef3c7" font-size="6.5" font-family="monospace">104</text>
        </svg>`,

    // 1N4007 Rectifier Diode
    diodeAxial: `
        <svg width="70" height="20" viewBox="0 0 70 20" fill="none">
            <line x1="2" y1="10" x2="21" y2="10" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
            <line x1="49" y1="10" x2="68" y2="10" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
            <rect x="20" y="4.5" width="29" height="11" rx="2" fill="#18181b" stroke="#71717a" stroke-width="1.1"/>
            <rect x="41" y="5" width="4.5" height="10" fill="#e4e4e7"/>
        </svg>`,

    // Robotics Encoder Gear Wheel
    encoderGear: `
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="16" stroke="#d4a359" stroke-width="3.5" stroke-dasharray="4 3"/>
            <circle cx="24" cy="24" r="12" fill="#152820" stroke="#d4a359" stroke-width="1.4"/>
            <circle cx="24" cy="24" r="4" fill="#0d1b15" stroke="#cbd5e1" stroke-width="1.3"/>
            <circle cx="24" cy="15" r="1.6" fill="#a7f3d0"/>
            <circle cx="24" cy="33" r="1.6" fill="#a7f3d0"/>
            <circle cx="15" cy="24" r="1.6" fill="#a7f3d0"/>
            <circle cx="33" cy="24" r="1.6" fill="#a7f3d0"/>
        </svg>`
};

const WORKBENCH_LAYOUT = [
    { type: 'solderingIron', xPct: 5,  yPct: 12, rot: -24, dur: 17, delay: -2,  depth: 0.14, anim: 'wb-float-a', op: 0.52 },
    { type: 'solderCoil',    xPct: 12, yPct: 24, rot: 14,  dur: 21, delay: -6,  depth: 0.19, anim: 'wb-float-b', op: 0.44 },
    { type: 'resistorCarbon',xPct: 88, yPct: 14, rot: 32,  dur: 15, delay: -4,  depth: 0.12, anim: 'wb-float-c', op: 0.48 },
    { type: 'stm32Chip',     xPct: 92, yPct: 32, rot: -12, dur: 22, delay: -9,  depth: 0.18, anim: 'wb-float-a', op: 0.46 },
    { type: 'ledRed',        xPct: 4,  yPct: 44, rot: 18,  dur: 16, delay: -3,  depth: 0.22, anim: 'wb-float-c', op: 0.50 },
    { type: 'resistorMetal', xPct: 48, yPct: 8,  rot: -15, dur: 19, delay: -11, depth: 0.10, anim: 'wb-float-b', op: 0.36 },
    { type: 'encoderGear',   xPct: 91, yPct: 56, rot: 0,   dur: 36, delay: 0,   depth: 0.15, anim: 'wb-spin-slow', op: 0.42 },
    { type: 'capacitorElec', xPct: 6,  yPct: 68, rot: -20, dur: 18, delay: -7,  depth: 0.20, anim: 'wb-float-b', op: 0.45 },
    { type: 'diodeAxial',    xPct: 85, yPct: 74, rot: -38, dur: 14, delay: -5,  depth: 0.16, anim: 'wb-float-a', op: 0.44 },
    { type: 'ledGreen',      xPct: 15, yPct: 86, rot: -14, dur: 17, delay: -8,  depth: 0.24, anim: 'wb-float-c', op: 0.48 },
    { type: 'capacitorCeramic', xPct: 52, yPct: 52, rot: 22, dur: 20, delay: -12, depth: 0.11, anim: 'wb-float-a', op: 0.32 },
    { type: 'resistorCarbon',xPct: 36, yPct: 90, rot: -28, dur: 16, delay: -1,  depth: 0.17, anim: 'wb-float-b', op: 0.40 },
    { type: 'solderingIron', xPct: 84, yPct: 92, rot: 155, dur: 23, delay: -10, depth: 0.13, anim: 'wb-float-c', op: 0.45 },
    { type: 'solderCoil',    xPct: 68, yPct: 26, rot: -18, dur: 19, delay: -4,  depth: 0.15, anim: 'wb-float-a', op: 0.34 },
    { type: 'encoderGear',   xPct: 24, yPct: 58, rot: 0,   dur: 42, delay: -5,  depth: 0.09, anim: 'wb-spin-slow', op: 0.30 },
    { type: 'stm32Chip',     xPct: 8,  yPct: 95, rot: 19,  dur: 24, delay: -13, depth: 0.19, anim: 'wb-float-b', op: 0.42 }
];

function initWorkbenchComponents() {
    const container = document.getElementById('workbench-components');
    if (!container) return;

    container.innerHTML = '';
    const anchors = [];

    WORKBENCH_LAYOUT.forEach(cfg => {
        const svgMarkup = COMPONENT_SVGS[cfg.type];
        if (!svgMarkup) return;

        const anchor = document.createElement('div');
        anchor.className = 'wb-comp-anchor';

        const floater = document.createElement('div');
        floater.className = `wb-comp-floater ${cfg.anim}`;
        floater.style.setProperty('--base-rot', `${cfg.rot}deg`);
        floater.style.setProperty('--float-dur', `${cfg.dur}s`);
        floater.style.setProperty('--float-delay', `${cfg.delay}s`);
        floater.style.setProperty('--comp-opacity', String(cfg.op));
        floater.innerHTML = svgMarkup;

        anchor.appendChild(floater);
        container.appendChild(anchor);

        anchors.push({ el: anchor, cfg });
    });

    let mouseOffsetX = 0;
    let mouseOffsetY = 0;
    let parallaxRaf = null;

    const renderPositions = () => {
        parallaxRaf = null;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const spanH = vh + 140;

        anchors.forEach(({ el, cfg }) => {
            const baseX = (cfg.xPct / 100) * vw + mouseOffsetX * cfg.depth * 90;
            const rawY = (cfg.yPct / 100) * spanH - scrollY * cfg.depth + mouseOffsetY * cfg.depth * 90;
            // Seamless modulo wrap so components continuously cycle across the screen as user scrolls!
            const wrappedY = (((rawY % spanH) + spanH) % spanH) - 70;
            el.style.transform = `translate3d(${baseX.toFixed(1)}px, ${wrappedY.toFixed(1)}px, 0)`;
        });
    };

    const requestRender = () => {
        if (!parallaxRaf) {
            parallaxRaf = requestAnimationFrame(renderPositions);
        }
    };

    window.addEventListener('scroll', requestRender, { passive: true });
    window.addEventListener('resize', requestRender);
    window.addEventListener('pointermove', e => {
        mouseOffsetX = (e.clientX / window.innerWidth - 0.5);
        mouseOffsetY = (e.clientY / window.innerHeight - 0.5);
        requestRender();
    }, { passive: true });

    renderPositions();
}

// ==========================================================================
// 2. DYNAMIC SVG RED STRINGS ENGINE (ON TOP OF ALL FILES)
// ==========================================================================
function isPinVisible(pinEl) {
    if (!pinEl) return false;
    // Check if ancestor cluster is hidden by filter
    if (pinEl.offsetParent === null) return false;
    return true;
}

function getPinCenter(pinEl, boardRect) {
    const r = pinEl.getBoundingClientRect();
    return {
        x: r.left - boardRect.left + r.width / 2,
        y: r.top - boardRect.top + r.height / 2
    };
}

function createSmartGapCurve(p1, p2, item) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy);

    // Horizontal / Side-by-Side pairs (both Desktop & Mobile 2-col pairs!): arch gently UPWARD into open cutting-mat gap above cards!
    if (Math.abs(dx) > Math.abs(dy) * 0.75) {
        const lift = Math.min(30, Math.max(11, Math.abs(dx) * 0.08));
        const cx = (p1.x + p2.x) / 2;
        const cy = Math.min(p1.y, p2.y) - lift;
        return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }

    // Vertical / Diagonal spans: curve gently toward open column gutter behind cards
    const sideOffset = dx >= 0 ? -16 : 16;
    const cx = (p1.x + p2.x) / 2 + sideOffset;
    const cy = (p1.y + p2.y) / 2 + Math.min(18, dist * 0.04);
    return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
}

function initRedStrings() {
    const shadowsGroup = document.getElementById('string-shadows-group');
    const pathsGroup = document.getElementById('string-paths-group');
    const knotsGroup = document.getElementById('string-knots-group');
    if (!shadowsGroup || !pathsGroup || !knotsGroup) return;

    shadowsGroup.innerHTML = '';
    pathsGroup.innerHTML = '';
    knotsGroup.innerHTML = '';
    renderedStrings = [];

    const ns = 'http://www.w3.org/2000/svg';

    buildActiveTopology().forEach(def => {
        const fromEl = document.getElementById(def.from);
        const toEl = document.getElementById(def.to);
        if (!fromEl || !toEl) return;

        const shadowPath = document.createElementNS(ns, 'path');
        shadowPath.setAttribute('class', 'red-string-shadow');

        const mainPath = document.createElementNS(ns, 'path');
        const styleClass =
            def.style === 'backbone'
                ? 'red-string string-backbone'
                : def.style === 'timeline'
                ? 'red-string string-timeline'
                : 'red-string';
        mainPath.setAttribute('class', styleClass);

        const knotStart = document.createElementNS(ns, 'circle');
        knotStart.setAttribute('r', '3.2');
        knotStart.setAttribute('class', 'string-pin-knot');

        const knotEnd = document.createElementNS(ns, 'circle');
        knotEnd.setAttribute('r', '3.2');
        knotEnd.setAttribute('class', 'string-pin-knot');

        shadowsGroup.appendChild(shadowPath);
        pathsGroup.appendChild(mainPath);
        knotsGroup.appendChild(knotStart);
        knotsGroup.appendChild(knotEnd);

        renderedStrings.push({
            ...def,
            fromEl,
            toEl,
            shadowPath,
            mainPath,
            knotStart,
            knotEnd
        });
    });

    updateRedStrings();
}

function updateRedStrings() {
    rafScheduled = false;
    const board = document.getElementById('investigation-board');
    if (!board) return;

    const boardRect = board.getBoundingClientRect();

    renderedStrings.forEach(item => {
        const visible = isPinVisible(item.fromEl) && isPinVisible(item.toEl);
        const displayVal = visible ? '' : 'none';
        item.mainPath.style.display = displayVal;
        item.shadowPath.style.display = displayVal;
        item.knotStart.style.display = displayVal;
        item.knotEnd.style.display = displayVal;

        if (!visible) return;

        const p1 = getPinCenter(item.fromEl, boardRect);
        const p2 = getPinCenter(item.toEl, boardRect);

        item.mainPath.setAttribute('d', createSmartGapCurve(p1, p2, item));
        item.shadowPath.setAttribute(
            'd',
            createSmartGapCurve({ x: p1.x + 2, y: p1.y + 4 }, { x: p2.x + 2, y: p2.y + 4 }, item)
        );

        item.knotStart.setAttribute('cx', p1.x.toFixed(1));
        item.knotStart.setAttribute('cy', p1.y.toFixed(1));
        item.knotEnd.setAttribute('cx', p2.x.toFixed(1));
        item.knotEnd.setAttribute('cy', p2.y.toFixed(1));
    });
}

function scheduleStringUpdate() {
    if (!rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(updateRedStrings);
    }
}

function animateStringSync(durationMs = 340) {
    const start = performance.now();
    const tick = now => {
        updateRedStrings();
        if (now - start < durationMs) {
            requestAnimationFrame(tick);
        }
    };
    requestAnimationFrame(tick);
}

// ==========================================================================
// 3. HOVER INTERACTIONS (PROJECT CLUSTERS & EXPERIENCE TIMELINE)
// ==========================================================================
function initHoverMechanics() {
    const projectsBoard = document.getElementById('projects-board');
    const clusters = document.querySelectorAll('.project-cluster');

    clusters.forEach(cluster => {
        const clusterId = cluster.dataset.clusterId;

        cluster.addEventListener('pointerenter', () => {
            projectsBoard?.classList.add('has-project-hover');
            clusters.forEach(c => c.classList.toggle('is-active-cluster', c === cluster));

            renderedStrings.forEach(str => {
                const isProjectLink =
                    str.group === `cluster-${clusterId}` ||
                    str.to === `pin-proj-${clusterId}` ||
                    str.from === `pin-proj-${clusterId}`;

                if (str.group.startsWith('proj-') || str.group.startsWith('cluster-')) {
                    str.mainPath.classList.toggle('is-highlighted', isProjectLink);
                    str.mainPath.classList.toggle('is-dimmed', !isProjectLink);
                    str.shadowPath.classList.toggle('is-dimmed', !isProjectLink);
                }
            });

            animateStringSync(340);
        });

        cluster.addEventListener('pointerleave', () => {
            projectsBoard?.classList.remove('has-project-hover');
            clusters.forEach(c => c.classList.remove('is-active-cluster'));

            renderedStrings.forEach(str => {
                str.mainPath.classList.remove('is-highlighted', 'is-dimmed');
                str.shadowPath.classList.remove('is-dimmed');
            });

            animateStringSync(340);
        });
    });

    // Experience Sticky Notes Hover -> Pulse connected timeline red strings!
    document.querySelectorAll('.exp-sticky').forEach(note => {
        const step = note.dataset.expStep;
        note.addEventListener('pointerenter', () => {
            renderedStrings.forEach(str => {
                if (str.style === 'timeline') {
                    const match = str.group.split(/\s+/).includes(`exp-${step}`);
                    str.mainPath.classList.toggle('is-highlighted', match);
                }
            });
            animateStringSync(300);
        });

        note.addEventListener('pointerleave', () => {
            renderedStrings.forEach(str => {
                if (str.style === 'timeline') {
                    str.mainPath.classList.remove('is-highlighted');
                }
            });
            animateStringSync(300);
        });
    });

    // Hero cards hover string sync
    ['hero-dossier', 'hero-polaroid', 'hero-sticky'].forEach(id => {
        const el = document.getElementById(id);
        el?.addEventListener('pointerenter', () => animateStringSync(350));
        el?.addEventListener('pointerleave', () => animateStringSync(350));
    });
}

// ==========================================================================
// 4. PROJECT CATEGORY FILTER
// ==========================================================================
function initProjectFilter() {
    const buttons = document.querySelectorAll('.folder-filter-btn');
    const clusters = document.querySelectorAll('.project-cluster');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter || 'all';
            buttons.forEach(b => b.classList.toggle('active', b === btn));

            clusters.forEach(cluster => {
                const cats = (cluster.dataset.category || '').split(/\s+/);
                const show = filter === 'all' || cats.includes(filter);
                cluster.style.display = show ? '' : 'none';
            });

            // Rebuild & recalculate dynamic red strings for visible projects & experience section below!
            initRedStrings();
        });
    });
}

// ==========================================================================
// 4B. FILE CLIP NAVIGATION SCROLL-SPY
// ==========================================================================
function initFileClipNav() {
    const tabs = Array.from(document.querySelectorAll('.file-clip-tab[data-nav-target]'));
    if (!tabs.length) return;

    const sections = tabs
        .map(tab => document.getElementById(tab.dataset.navTarget))
        .filter(Boolean);

    const updateActiveSlip = () => {
        const triggerLine = window.innerHeight * 0.34;
        let activeId = sections[0]?.id || 'intro';

        sections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= triggerLine) {
                activeId = sec.id;
            }
        });

        // Highlight bottom contact tab when scrolled near bottom of page
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
            activeId = 'contact';
        }

        tabs.forEach(tab => {
            tab.classList.toggle('is-active', tab.dataset.navTarget === activeId);
        });
    };

    window.addEventListener('scroll', updateActiveSlip, { passive: true });
    updateActiveSlip();
}
// ==========================================================================
function openCaseModal(projectId) {
    const data = CASE_FILES[projectId];
    if (!data) return;

    const modal = document.getElementById('case-modal');
    const tabCode = document.getElementById('modal-tab-code');
    const body = document.getElementById('modal-content-body');
    if (!modal || !body) return;

    if (tabCode) tabCode.textContent = data.code;

    body.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 pr-20 border-b border-stone-800/25 pb-3">
            <div>
                <span class="text-[10px] font-bold tracking-[0.18em] text-red-900 uppercase block">
                    ${data.classification}
                </span>
                <h2 id="modal-title" class="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight mt-0.5">
                    ${data.title}
                </h2>
                <p class="font-hand text-[20px] text-stone-700 leading-tight">
                    ${data.subtitle}
                </p>
            </div>
            <span class="rubber-stamp text-[10px]">DECLASSIFIED</span>
        </div>

        <div class="case-inner-sheet p-4 sm:p-5 space-y-3.5 text-stone-800">
            <div>
                <h3 class="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1">
                    01 // RINGKASAN BERKAS
                </h3>
                <p class="font-note text-[14.5px] leading-relaxed text-stone-900">
                    ${data.summary}
                </p>
            </div>

            <div class="border-t border-dashed border-stone-700/25 pt-3">
                <h3 class="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-2">
                    02 // CATATAN INVESTIGASI TEKNIS
                </h3>
                <ul class="space-y-2 text-[12.5px] leading-relaxed text-stone-800">
                    ${data.notes.map(note => `
                        <li class="flex items-start gap-2">
                            <span class="text-red-800 font-bold mt-0.5">&gt;</span>
                            <span>${note}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>

        <div>
            <h3 class="text-[10px] font-bold uppercase tracking-widest text-stone-700 mb-2">
                03 // TECH STACK &amp; PERANGKAT
            </h3>
            <div class="flex flex-wrap gap-1.5">
                ${data.stack.map(item => `
                    <span class="px-2.5 py-1 text-[11px] font-semibold bg-stone-900/10 border border-stone-800/30 text-stone-900 rounded-sm">
                        ${item}
                    </span>
                `).join('')}
            </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-800/25">
            <span class="font-hand text-[18px] text-stone-700">
                Filed by Zelcy Wiluarta — PENS '24
            </span>
            <a
                href="${data.repoUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 hover:bg-red-950 text-[#f3eee3] text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors shadow"
            >
                <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                <span>Buka GitHub Repo</span>
            </a>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
    const modal = document.getElementById('case-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

// ==========================================================================
// 5B. EXPERIENCE DOCUMENTARY PHOTO GALLERY MODAL
// ==========================================================================
const EXPERIENCE_GALLERIES = {
    '1': {
        tab: 'PHOTO ARCHIVE // STEP #01 (2021–2023)',
        role: 'Koordinator Seksi Bidang TIK',
        org: 'OSIS SMAN 1 Paciran',
        period: '2021 – 2023',
        photos: [
            {
                src: 'assets/experience/osis-1.webp',
                code: 'ROLL 01 // FR-01',
                location: 'SMAN 1 Paciran, Lamongan',
                caption: 'Koordinasi Tim Media & Produksi Acara Sekolah',
                story: 'Memimpin tim seksi TIK dalam merancang alur dokumentasi, tata kelola proyektor/multimedia panggung, serta publikasi digital selama kegiatan besar OSIS.',
                accent: '#f59e0b',
                svgIcon: 'video'
            },
            {
                src: 'assets/experience/osis-2.webp',
                code: 'ROLL 01 // FR-02',
                location: 'Ruang Multimedia OSIS',
                caption: 'Penyuntingan Video & Aftermovie Kegiatan',
                story: 'Mengolah rekaman dokumentasi lapangan menjadi video rekapitulasi acara sekolah dan konten media sosial organisasi yang informatif serta menarik.',
                accent: '#38bdf8',
                svgIcon: 'camera'
            },
            {
                src: 'assets/experience/osis-3.webp',
                code: 'ROLL 01 // FR-03',
                location: 'Aula SMAN 1 Paciran',
                caption: 'Dukungan Infrastruktur Teknis & Siaran Kegiatan',
                story: 'Menangani kesiapan perangkat teknis, sistem tata suara-visual, serta publikasi langsung sehingga rangkaian acara siswa berjalan lancar.',
                accent: '#a7f3d0',
                svgIcon: 'team'
            }
        ]
    },
    '2': {
        tab: 'PHOTO ARCHIVE // STEP #02 (2024–2026)',
        role: 'Hardware Embedded',
        org: 'EEPIS Robot Soccer On Wheeled (EROS)',
        period: 'Des 2024 – Mei 2026',
        photos: [
            {
                src: 'assets/experience/ERSOW-1.jpg',
                code: 'ROLL 02 // FR-01',
                location: 'Lab Robotika PENS, Surabaya',
                caption: 'Perakitan & Integrasi PCB Embedded Robot Beroda',
                story: 'Merakit dan menguji modul elektronika berbasis mikrokontroler STM32 untuk mengendalikan pergerakan omnidirectional serta aktuator penendang robot.',
                accent: '#34d399',
                svgIcon: 'robot'
            },
            {
                src: 'assets/experience/ERSOW-2.jpg',
                code: 'ROLL 02 // FR-02',
                location: 'Meja Kerja Elektronika ERSOW',
                caption: 'Debugging Firmware C/C++ & Kalibrasi Sensor',
                story: 'Melakukan pemrograman tingkat rendah (C/C++) dan kalibrasi pembacaan sensor secara real-time demi memastikan presisi manuver di lapangan.',
                accent: '#fb7185',
                svgIcon: 'chip'
            },
            {
                src: 'assets/experience/ERSOW-3.png',
                code: 'ROLL 02 // FR-03',
                location: 'Arena Uji Kontes Robot Indonesia (KRI)',
                caption: 'Uji Tanding & Evaluasi Ketahanan Sistem di Arena',
                story: 'Menguji reliabilitas perangkat keras bersama tim mekanik dan pemrograman dalam simulasi pertandingan intensif persiapan Kontes Robot Indonesia.',
                accent: '#fbbf24',
                svgIcon: 'arena'
            }
        ]
    },
    '3': {
        tab: 'PHOTO ARCHIVE // STEP #03 (2025–2026)',
        role: 'Design & Documentation Staff',
        org: 'CAMPUS EXPO SMAPA',
        period: '2025 – 2026',
        photos: [
            {
                src: 'assets/experience/smapa-1.jpg',
                code: 'ROLL 03 // FR-01',
                location: 'Studio Desain Visual',
                caption: 'Perancangan Identitas Visual & Poster Promosi',
                story: 'Menyusun sistem warna, tipografi, poster utama, serta rangkaian konten media sosial agar identitas visual Campus Expo tampil konsisten dan mudah dikenali.',
                accent: '#38bdf8',
                svgIcon: 'design'
            },
            {
                src: 'assets/experience/smapa-2.jpg',
                code: 'ROLL 03 // FR-02',
                location: 'Venue Campus Expo SMAPA',
                caption: 'Dokumentasi Fotografi Panggung & Booth Kampus',
                story: 'Mengabadikan momen antusiasme siswa, sesi talkshow alumni perguruan tinggi, serta interaksi pengunjung di berbagai stand kampus.',
                accent: '#f472b6',
                svgIcon: 'camera'
            },
            {
                src: 'assets/experience/smapa-3.jpg',
                code: 'ROLL 03 // FR-03',
                location: 'Area Pameran Utama',
                caption: 'Produksi Event Signage & Media Cetak',
                story: 'Menyiapkan desain banner, penunjuk arah (wayfinding signage), serta kartu tanda panitia untuk menunjang kelancaran tata ruang acara.',
                accent: '#fbbf24',
                svgIcon: 'team'
            }
        ]
    },
    '4': {
        tab: 'PHOTO ARCHIVE // STEP #04 (SEP 2026–KINI)',
        role: 'Coach Robotik',
        org: 'SD Muhammadiyah 4 Pucang Surabaya',
        period: 'Sep 2026 – Sekarang',
        photos: [
            {
                src: 'assets/experience/coach-1.jpg',
                code: 'ROLL 04 // FR-01',
                location: 'SD Muhammadiyah 4 Pucang, Surabaya',
                caption: 'Pengenalan Logika Pemrograman Dasar ke Siswa',
                story: 'Membimbing siswa kelas 4 SD memahami urutan instruksi algoritma dan kontrol gerak robot dengan pendekatan visual yang seru dan interaktif.',
                accent: '#4ade80',
                svgIcon: 'robot'
            },
            {
                src: 'assets/experience/coach-2.jpg',
                code: 'ROLL 04 // FR-02',
                location: 'Arena Lintasan Maze-Solving',
                caption: 'Tantangan Mencari Rute Terpendek di Lintasan Labirin',
                story: 'Melatih cara berpikir kritis dan eksperimen trial-and-error siswa saat memprogram Maze-Solving Robot menaklukkan simpangan lintasan.',
                accent: '#fbbf24',
                svgIcon: 'arena'
            },
            {
                src: 'assets/experience/coach-3.jpg',
                code: 'ROLL 04 // FR-03',
                location: 'Kelas Ekstrakurikuler Robotika',
                caption: 'Evaluasi Tim & Simulasi Mini Kompetisi',
                story: 'Mendampingi siswa menguji kecepatan robot mereka sambil membangun rasa percaya diri dan kerja sama tim sejak dini.',
                accent: '#38bdf8',
                svgIcon: 'team'
            }
        ]
    },
    '5': {
        tab: 'PHOTO ARCHIVE // STEP #05 (NOV 2026–KINI)',
        role: 'Japanese Language Trainee',
        org: 'JAPAN CREATE, LTD. (× PENS)',
        period: 'Nov 2026 – Sekarang',
        photos: [
            {
                src: 'assets/experience/Japan-1.jpeg',
                code: 'ROLL 05 // FR-01',
                location: 'Kampus PENS, Surabaya',
                caption: 'Kelas Intensif Bahasa Jepang & Persiapan JLPT',
                story: 'Mendalami tata bahasa (Bunpou), huruf Kanji, serta kosakata teknis secara terstruktur bersama pengajar program kolaborasi JAPAN CREATE × PENS.',
                accent: '#fb7185',
                svgIcon: 'Japan'
            },
            {
                src: 'assets/experience/Japan-2.jpg',
                code: 'ROLL 05 // FR-02',
                location: 'Sesi Kaiwa & Roleplay Industri',
                caption: 'Latihan Percakapan (Kaiwa) & Etika Kerja Jepang',
                story: 'Berlatih komunikasi lisan, budaya Hou-Ren-Sou (pelaporan, komunikasi, konsultasi), serta etika profesional lingkungan rekayasa Jepang.',
                accent: '#fda4af',
                svgIcon: 'team'
            },
            {
                src: 'assets/experience/Japan-3.jpg',
                code: 'ROLL 05 // FR-03',
                location: 'Evaluasi Berkala Peserta',
                caption: 'Simulasi Ujian & Presentasi Bahasa Jepang',
                story: 'Mengikuti ujian evaluasi bertahap dan latihan perkenalan diri profesional (Jikoshoukai) sebagai bekal karier teknik internasional.',
                accent: '#fbbf24',
                svgIcon: 'design'
            }
        ]
    }
};

function renderDocumentarySceneSVG(iconType, accent, code) {
    const shapes = {
        robot: `<circle cx="160" cy="95" r="34" stroke="${accent}" stroke-width="2" stroke-dasharray="5 3"/>
                <polygon points="160,66 188,86 178,118 142,118 132,86" fill="${accent}22" stroke="${accent}" stroke-width="1.8"/>
                <rect x="148" y="84" width="24" height="20" stroke="#f8fafc" stroke-width="1.5"/>`,
        chip: `<rect x="128" y="63" width="64" height="64" rx="5" fill="${accent}18" stroke="${accent}" stroke-width="2"/>
               <path d="M112 78h16M112 95h16M112 112h16M192 78h16M192 95h16M192 112h16" stroke="#cbd5e1" stroke-width="2"/>
               <polyline points="60,145 95,145 110,120 130,152 148,130 260,130" stroke="${accent}" stroke-width="1.8" fill="none"/>`,
        arena: `<path d="M55 135 H125 V75 H195 V125 H265" stroke="#f8fafc" stroke-width="3.5" fill="none"/>
                <circle cx="125" cy="75" r="10" fill="${accent}33" stroke="${accent}" stroke-width="2"/>
                <circle cx="195" cy="125" r="7" fill="#ef4444"/>`,
        camera: `<rect x="114" y="68" width="92" height="60" rx="6" fill="${accent}1a" stroke="${accent}" stroke-width="2"/>
                 <circle cx="160" cy="98" r="18" stroke="#f8fafc" stroke-width="2"/>
                 <rect x="142" y="58" width="36" height="10" rx="2" stroke="${accent}" stroke-width="1.6"/>`,
        video: `<rect x="98" y="62" width="104" height="66" rx="5" fill="${accent}1a" stroke="${accent}" stroke-width="2"/>
                <polygon points="142,82 168,95 142,108" fill="${accent}"/>
                <polygon points="202,82 226,68 226,122 202,108" stroke="#f8fafc" stroke-width="1.8" fill="none"/>`,
        design: `<rect x="108" y="56" width="76" height="84" rx="3" fill="${accent}1a" stroke="${accent}" stroke-width="2"/>
                 <circle cx="194" cy="112" r="24" stroke="#f8fafc" stroke-width="1.8" fill="#101815"/>
                 <line x1="122" y1="76" x2="168" y2="76" stroke="#f8fafc" stroke-width="2"/>
                 <line x1="122" y1="90" x2="156" y2="90" stroke="${accent}" stroke-width="2"/>`,
        nihongo: `<rect x="104" y="54" width="112" height="82" rx="4" fill="${accent}1a" stroke="${accent}" stroke-width="2"/>
                  <text x="160" y="104" text-anchor="middle" fill="${accent}" font-size="28" font-family="sans-serif">日本語</text>`,
        team: `<circle cx="132" cy="84" r="13" stroke="${accent}" stroke-width="2"/>
               <circle cx="188" cy="84" r="13" stroke="#f8fafc" stroke-width="2"/>
               <path d="M108 130c4-14 14-20 24-20s20 6 24 20M164 130c4-14 14-20 24-20s20 6 24 20" stroke="${accent}" stroke-width="2" fill="none" stroke-linecap="round"/>`
    };

    return `
        <svg class="w-full h-full" viewBox="0 0 320 190" fill="none">
            <g opacity="0.16" stroke="#94a3b8" stroke-width="0.7">
                <line x1="0" y1="40" x2="320" y2="40"/><line x1="0" y1="95" x2="320" y2="95"/><line x1="0" y1="150" x2="320" y2="150"/>
                <line x1="80" y1="0" x2="80" y2="190"/><line x1="160" y1="0" x2="160" y2="190"/><line x1="240" y1="0" x2="240" y2="190"/>
            </g>
            <path d="M16 28V16h12M304 28V16h-12M16 162v12h12M304 162v12h-12" stroke="${accent}" stroke-width="1.6" opacity="0.75"/>
            ${shapes[iconType] || shapes.camera}
            <text x="20" y="182" fill="#94a3b8" font-size="8.5" font-family="monospace">${code} // TARUH FOTO DI assets/experience/</text>
        </svg>
    `;
}

let activeExpStep = null;
let activeExpPhotoIdx = 0;

function renderExpGallerySlide() {
    const data = EXPERIENCE_GALLERIES[activeExpStep];
    const modalBody = document.getElementById('exp-modal-body');
    const modalTab = document.getElementById('exp-modal-tab');
    if (!data || !modalBody) return;

    if (modalTab) modalTab.textContent = data.tab;

    const total = data.photos.length;
    const photo = data.photos[activeExpPhotoIdx] || data.photos[0];

    modalBody.innerHTML = `
        <!-- Experience Header -->
        <div class="flex flex-wrap items-center justify-between gap-2 pr-20 border-b border-stone-800/25 pb-3">
            <div>
                <span class="text-[10px] font-bold tracking-[0.18em] text-red-900 uppercase block">
                    ${data.period}
                </span>
                <h2 id="exp-modal-title" class="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight mt-0.5">
                    ${data.role}
                </h2>
                <p class="font-hand text-[20px] text-stone-700 leading-tight">
                    ${data.org}
                </p>
            </div>
            <span class="rubber-stamp text-[9.5px]">FOTO ${activeExpPhotoIdx + 1} / ${total}</span>
        </div>

        <!-- Main Gallery Content: Polaroid Frame + Photo Story -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <!-- Polaroid Photo Viewer (7 Cols) -->
            <div class="md:col-span-7">
                <div class="exp-gallery-polaroid">
                    <span class="masking-tape w-20 -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 z-20"></span>

                    <div id="exp-swipe-area" class="exp-gallery-viewport">
                        <button type="button" id="exp-prev-btn" class="exp-nav-arrow left-2.5" aria-label="Foto Sebelumnya">‹</button>

                        <img
                            src="${photo.src}"
                            alt="Zelcy Wiluarta — ${data.role} di ${data.org}: ${photo.caption}"
                            decoding="async"
                            class="w-full h-full object-cover relative z-[2]"
                            onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
                        >
                        <div class="hidden w-full h-full flex items-center justify-center relative z-[1]">
                            ${renderDocumentarySceneSVG(photo.svgIcon, photo.accent, photo.code)}
                        </div>

                        <button type="button" id="exp-next-btn" class="exp-nav-arrow right-2.5" aria-label="Foto Berikutnya">›</button>
                    </div>

                    <div class="pt-2.5 flex items-center justify-between gap-2 text-[10px] text-stone-600">
                        <span class="font-bold text-stone-800 truncate">📍 ${photo.location}</span>
                        <span class="shrink-0">${photo.code}</span>
                    </div>
                </div>
            </div>

            <!-- Story / Caption Sheet (5 Cols) -->
            <div class="md:col-span-5">
                <div class="case-inner-sheet p-4 sm:p-5 space-y-3">
                    <span class="inline-block px-2 py-0.5 bg-red-900/10 text-red-900 text-[10px] font-bold tracking-wider uppercase rounded-sm">
                        CATATAN DOKUMENTASI #0${activeExpPhotoIdx + 1}
                    </span>
                    <h3 class="font-hand text-2xl font-bold text-stone-900 leading-tight">
                        ${photo.caption}
                    </h3>
                    <p class="font-note text-[14.5px] text-stone-800 leading-relaxed">
                        ${photo.story}
                    </p>
                </div>
            </div>
        </div>

        <!-- Thumbnail Filmstrip -->
        <div class="pt-3 border-t border-stone-800/20">
            <span class="block text-[10px] font-bold uppercase tracking-widest text-stone-600 mb-2.5">
                PILIH DOKUMENTASI (${total} FOTO):
            </span>
            <div class="grid grid-cols-3 gap-3">
                ${data.photos.map((item, idx) => `
                    <button
                        type="button"
                        data-thumb-idx="${idx}"
                        class="exp-thumb-btn text-left ${idx === activeExpPhotoIdx ? 'is-active' : ''}"
                    >
                        <div class="w-full aspect-[16/10] bg-[#101815] overflow-hidden mb-1.5 flex items-center justify-center">
                            <img
                                src="${item.src}"
                                alt="Dokumentasi ${data.role} (${data.org}) — ${item.caption}"
                                loading="lazy"
                                decoding="async"
                                class="w-full h-full object-cover"
                                onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
                            >
                            <div class="hidden w-full h-full">
                                ${renderDocumentarySceneSVG(item.svgIcon, item.accent, item.code)}
                            </div>
                        </div>
                        <span class="block text-[10px] font-bold text-stone-900 truncate px-0.5">
                            0${idx + 1}. ${item.caption}
                        </span>
                    </button>
                `).join('')}
            </div>
        </div>
    `;

    // Wire slide navigation buttons & thumbnails
    document.getElementById('exp-prev-btn')?.addEventListener('click', () => stepExpPhoto(-1));
    document.getElementById('exp-next-btn')?.addEventListener('click', () => stepExpPhoto(1));

    modalBody.querySelectorAll('[data-thumb-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
            activeExpPhotoIdx = Number(btn.dataset.thumbIdx) || 0;
            renderExpGallerySlide();
        });
    });

    // Touch swipe left/right support on mobile
    const swipeArea = document.getElementById('exp-swipe-area');
    let touchStartX = null;
    swipeArea?.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0]?.clientX ?? null;
    }, { passive: true });
    swipeArea?.addEventListener('touchend', e => {
        if (touchStartX === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 40) {
            stepExpPhoto(dx < 0 ? 1 : -1);
        }
    }, { passive: true });
}

function stepExpPhoto(delta) {
    const data = EXPERIENCE_GALLERIES[activeExpStep];
    if (!data) return;
    const len = data.photos.length;
    activeExpPhotoIdx = (activeExpPhotoIdx + delta + len) % len;
    renderExpGallerySlide();
}

function openExpGalleryModal(stepId) {
    if (!EXPERIENCE_GALLERIES[stepId]) return;
    activeExpStep = String(stepId);
    activeExpPhotoIdx = 0;
    renderExpGallerySlide();

    const modal = document.getElementById('exp-gallery-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeExpGalleryModal() {
    const modal = document.getElementById('exp-gallery-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    activeExpStep = null;
}

// ==========================================================================
// 6. INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;

    buildRulers();
    // Pointer lamp and floating electronics are decorative desktop effects.
    // Skipping their event listeners on touch devices keeps scrolling smooth
    // while the cutting-mat and paper-board visual language stays intact.
    if (!isTouchDevice) {
        initCursorLamp();
    }
    // Render the decorative electronics on every device. On touch devices the
    // layer remains static because pointer/parallax work is skipped above.
    initWorkbenchComponents();
    renderBooksSection();
    initRedStrings();
    initHoverMechanics();
    initProjectFilter();
    initFileClipNav();

    // Polaroid Click -> Open Case File Modal
    document.querySelectorAll('.polaroid-card[data-project-id]').forEach(card => {
        card.addEventListener('click', () => {
            if (card.dataset.projectId) {
                openCaseModal(card.dataset.projectId);
            }
        });
        card.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && card.dataset.projectId) {
                e.preventDefault();
                openCaseModal(card.dataset.projectId);
            }
        });
    });

    // Modal Close Controls (Project Case Modal & Experience Gallery Modal)
    document.getElementById('modal-close-btn')?.addEventListener('click', closeCaseModal);
    const modal = document.getElementById('case-modal');
    modal?.addEventListener('click', e => {
        if (e.target === modal) closeCaseModal();
    });

    // Experience Sticky Notes Click -> Open Documentary Photo Gallery Modal
    document.querySelectorAll('.exp-sticky[data-exp-step]').forEach(note => {
        note.addEventListener('click', () => {
            if (note.dataset.expStep) {
                openExpGalleryModal(note.dataset.expStep);
            }
        });
        note.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && note.dataset.expStep) {
                e.preventDefault();
                openExpGalleryModal(note.dataset.expStep);
            }
        });
    });

    document.getElementById('exp-modal-close-btn')?.addEventListener('click', closeExpGalleryModal);
    const expModal = document.getElementById('exp-gallery-modal');
    expModal?.addEventListener('click', e => {
        if (e.target === expModal) closeExpGalleryModal();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeCaseModal();
            closeExpGalleryModal();
        } else if (activeExpStep !== null) {
            if (e.key === 'ArrowLeft') stepExpPhoto(-1);
            if (e.key === 'ArrowRight') stepExpPhoto(1);
        }
    });

    // Keep SVG red strings locked onto every pushpin across resize, breakpoint changes & font load
    let lastWasMobile = window.innerWidth < 768;
    window.addEventListener('resize', () => {
        const nowMobile = window.innerWidth < 768;
        if (nowMobile !== lastWasMobile) {
            lastWasMobile = nowMobile;
            initRedStrings();
        } else {
            scheduleStringUpdate();
        }
    });
    window.addEventListener('load', scheduleStringUpdate);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(scheduleStringUpdate);
    }
    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => scheduleStringUpdate());
        const board = document.getElementById('investigation-board');
        if (board) ro.observe(board);
    }
});
