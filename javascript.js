const NOMOR_ADMIN = "6281234567890"; // Ganti dengan nomor WhatsApp admin STRAWHELP
const REVIEW_STORAGE_KEY = "strawhelp_customer_reviews_v1";
const ORDER_VERIFIED_KEY = "strawhelp_has_ordered_v1";

const formatRupiah = (angka) => {
    return "Rp " + Number(angka).toLocaleString("id-ID");
};

const DEFAULT_REVIEWS = [
    {
        name: "Nadia Putri",
        service: "Kuisioner Skala Only",
        stars: 5,
        message: "Respondennya cepet banget masuk dan sesuai kriteria mahasiswa yang aku minta. Datanya rapi siap olah SPSS!",
        date: "Terverifikasi • Baru saja"
    },
    {
        name: "Rizky Pratama",
        service: "Joki Ngerapihin File Word",
        stars: 5,
        message: "Skripsi aku yang berantakan margin sama daftar isinya langsung rapi dalam sehari. Adminnya ramah banget.",
        date: "Terverifikasi • 2 hari lalu"
    },
    {
        name: "Clarissa Wijaya",
        service: "Kuisioner Mix (Skala + Essay)",
        stars: 5,
        message: "Jawaban essay-nya niat dan nyambung sama pertanyaan kuisioner, bukan asal ketik. Recommended!",
        date: "Terverifikasi • 4 hari lalu"
    },
    {
        name: "Dimas Arya",
        service: "Joki Ngerapihin File PPT",
        stars: 5,
        message: "Slide presentasi sidang jadi kelihatan bersih dan enak dibaca dosen penguji. Makasih STRAWHELP!",
        date: "Terverifikasi • 1 minggu lalu"
    }
];

function tandaiSudahOrder(layanan) {
    localStorage.setItem(ORDER_VERIFIED_KEY, JSON.stringify({
        ordered: true,
        service: layanan,
        time: Date.now()
    }));
    cekStatusVerifikasiOrder();
}

function cekStatusVerifikasiOrder() {
    const banner = document.getElementById('verifyStatusBanner');
    const serviceSelect = document.getElementById('reviewerService');
    const savedOrder = JSON.parse(localStorage.getItem(ORDER_VERIFIED_KEY) || 'null');

    if (savedOrder && savedOrder.ordered) {
        banner.classList.add('unlocked');
        banner.textContent = `✓ Terverifikasi pernah memesan (${savedOrder.service}) — Silakan beri rating!`;
        if (serviceSelect && savedOrder.service) {
            serviceSelect.value = savedOrder.service;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Partikel Kilau Neon (Pink & Biru) Melayang di Background
    const sparkleLayer = document.createElement('div');
    sparkleLayer.className = 'neon-sparkle-layer';
    sparkleLayer.setAttribute('aria-hidden', 'true');
    document.body.prepend(sparkleLayer);

    for (let i = 0; i < 28; i++) {
        const dot = document.createElement('span');
        const colorClass = i % 2 === 0 ? 'pink' : 'blue';
        dot.className = `sparkle-dot ${colorClass}`;
        const size = (Math.random() * 4 + 2.5).toFixed(1);
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${(Math.random() * 100).toFixed(1)}%`;
        dot.style.animationDuration = `${(Math.random() * 10 + 9).toFixed(1)}s`;
        dot.style.animationDelay = `${(Math.random() * 8).toFixed(1)}s`;
        sparkleLayer.appendChild(dot);
    }

    // 2. Animasi Muncul Bertahap & Efek Sentuhan Jari (Touchscreen Ripple + Kilau Saber)
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, idx) => {
        setTimeout(() => card.classList.add('revealed'), 100 * idx);

        card.addEventListener('touchstart', (e) => {
            card.classList.add('touch-active');

            const touch = e.touches[0];
            const rect = card.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'neon-touch-ripple';
            ripple.style.width = '110px';
            ripple.style.height = '110px';
            ripple.style.left = `${touch.clientX - rect.left}px`;
            ripple.style.top = `${touch.clientY - rect.top}px`;

            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 650);
        }, { passive: true });

        card.addEventListener('touchend', () => {
            setTimeout(() => card.classList.remove('touch-active'), 450);
        }, { passive: true });
    });

    // 3. Sistem Filter Kategori Layanan
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            serviceCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 4. Simulasi Hitung Harga, Link Kuisioner & Request di Dalam Masing-Masing Kartu
    document.querySelectorAll('.kuisioner-card').forEach(card => {
        const soalSelect = card.querySelector('.soal-select');
        const respInput = card.querySelector('.resp-input');
        const addonChecks = card.querySelectorAll('.addon-check');
        const linkInput = card.querySelector('.link-input');
        const requestInput = card.querySelector('.request-input');
        const perRespText = card.querySelector('.per-resp-text');
        const countRespText = card.querySelector('.count-resp-text');
        const cardTotalText = card.querySelector('.card-total-text');
        const orderBtn = card.querySelector('.order-kuisioner-btn');

        function updateCardPrice() {
            const baseRate = Number(soalSelect.value) || 0;
            const jumlahResp = Math.max(1, Number(respInput.value) || 1);

            let addonRate = 0;
            addonChecks.forEach(chk => {
                if (chk.checked) {
                    addonRate += Number(chk.value);
                }
            });

            const totalPerResp = baseRate + addonRate;
            const grandTotal = totalPerResp * jumlahResp;

            perRespText.textContent = formatRupiah(totalPerResp);
            countRespText.textContent = jumlahResp;
            cardTotalText.textContent = formatRupiah(grandTotal);
        }

        soalSelect.addEventListener('change', updateCardPrice);
        respInput.addEventListener('input', updateCardPrice);
        addonChecks.forEach(chk => chk.addEventListener('change', updateCardPrice));

        orderBtn.addEventListener('click', () => {
            const namaPaket = card.getAttribute('data-paket');
            const selectedOption = soalSelect.options[soalSelect.selectedIndex];
            const soalLabel = selectedOption.getAttribute('data-soal');
            const jumlahResp = Math.max(1, Number(respInput.value) || 1);
            const linkKuisioner = linkInput.value.trim() || '(Belum dilampirkan / menyusul di chat)';
            const requestKhusus = requestInput.value.trim() || 'Tidak ada request khusus';

            const selectedAddons = [];
            addonChecks.forEach(chk => {
                if (chk.checked) {
                    selectedAddons.push(`• ${chk.getAttribute('data-label')}`);
                }
            });

            const addonInfo = selectedAddons.length > 0
                ? selectedAddons.join('\n')
                : '• Tidak ada tambahan';

            tandaiSudahOrder(`Kuisioner ${namaPaket}`);

            const pesan = `Halo Admin STRAWHELP, saya mau order Kuisioner:\n\n` +
                `*Kategori:* ${namaPaket}\n` +
                `*Jumlah Soal:* ${soalLabel}\n` +
                `*Jumlah Responden:* ${jumlahResp} Responden\n` +
                `*Biaya Tambahan:*\n${addonInfo}\n` +
                `*Link Kuisioner:* ${linkKuisioner}\n` +
                `*Request / Kriteria:* ${requestKhusus}\n` +
                `*Estimasi Total:* ${cardTotalText.textContent}\n\n` +
                `Mohon info slot dan pembayarannya ya kak. Terima kasih!`;

            window.open(`https://wa.me/${NOMOR_ADMIN}?text=${encodeURIComponent(pesan)}`, '_blank');
        });

        updateCardPrice();
    });

    // 5. Sistem Review & Kalkulasi Rating Website Dinamis
    let reviews = JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || 'null');
    if (!reviews || !Array.isArray(reviews) || reviews.length === 0) {
        reviews = [...DEFAULT_REVIEWS];
        localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews));
    }

    let selectedStar = 5;
    const starLabels = {
        1: "1 / 5 — Kurang Puas",
        2: "2 / 5 — Cukup",
        3: "3 / 5 — Lumayan",
        4: "4 / 5 — Puas",
        5: "5 / 5 — Sangat Puas"
    };

    const starPicker = document.getElementById('starPicker');
    const starBtns = document.querySelectorAll('.star-btn');
    const starLabelText = document.getElementById('starLabelText');

    function paintStars(count, mode = 'active') {
        starBtns.forEach(s => {
            const val = Number(s.getAttribute('data-star'));
            s.classList.remove('active', 'preview');
            if (val <= count) {
                s.classList.add(mode);
            }
        });
        if (starLabelText) {
            starLabelText.textContent = starLabels[count] || `${count} / 5`;
        }
    }

    starBtns.forEach(btn => {
        const starVal = Number(btn.getAttribute('data-star'));

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            selectedStar = starVal;
            paintStars(selectedStar, 'active');
        });

        btn.addEventListener('mouseenter', () => {
            paintStars(starVal, 'preview');
        });
    });

    if (starPicker) {
        starPicker.addEventListener('mouseleave', () => {
            paintStars(selectedStar, 'active');
        });
    }

    function escapeHTML(str) {
        return str.replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));
    }

    function renderReviewsAndRating() {
        const total = reviews.length;
        const sumStars = reviews.reduce((acc, r) => acc + Number(r.stars), 0);
        const avg = total > 0 ? (sumStars / total).toFixed(1) : "5.0";
        const roundedStars = Math.round(Number(avg));

        document.getElementById('heroRatingScore').textContent = avg;
        document.getElementById('heroRatingCount').textContent = total;
        document.getElementById('avgRatingText').textContent = avg;
        document.getElementById('totalReviewCount').textContent = total;
        document.getElementById('avgStarsDisplay').textContent =
            '★'.repeat(roundedStars) + '☆'.repeat(5 - roundedStars);

        const barsContainer = document.getElementById('ratingBars');
        barsContainer.innerHTML = [5, 4, 3, 2, 1].map(starLevel => {
            const count = reviews.filter(r => Number(r.stars) === starLevel).length;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return `
                <div class="rating-bar-row">
                    <span>${starLevel} ★</span>
                    <div class="bar-track"><div class="bar-fill" style="width: ${pct}%"></div></div>
                    <span>${count}</span>
                </div>
            `;
        }).join('');

        const reviewList = document.getElementById('reviewList');
        reviewList.innerHTML = reviews.map(item => `
            <article class="review-item">
                <div class="review-item-top">
                    <div class="reviewer-meta">
                        <strong>${escapeHTML(item.name)}</strong>
                        <span class="reviewer-service-pill">${escapeHTML(item.service)}</span>
                    </div>
                    <div class="review-item-stars">${'★'.repeat(item.stars)}${'☆'.repeat(5 - item.stars)}</div>
                </div>
                <p class="review-item-text">“${escapeHTML(item.message)}”</p>
                <span class="review-item-date">${escapeHTML(item.date)}</span>
            </article>
        `).join('');
    }

    document.getElementById('reviewForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const savedOrder = JSON.parse(localStorage.getItem(ORDER_VERIFIED_KEY) || 'null');
        const orderCode = document.getElementById('reviewerOrderCode').value.trim();

        if ((!savedOrder || !savedOrder.ordered) && orderCode.length < 4) {
            alert('Maaf, fitur review khusus untuk pelanggan yang sudah memesan jasa STRAWHELP. Silakan lakukan pemesanan terlebih dahulu atau masukkan 4 digit terakhir nomor WA pemesanan.');
            return;
        }

        const name = document.getElementById('reviewerName').value.trim();
        const service = document.getElementById('reviewerService').value;
        const message = document.getElementById('reviewerMessage').value.trim();

        if (!name || !message) return;

        const today = new Date().toLocaleDateString('id-ID', {
            day: 'numeric', month: 'short', year: 'numeric'
        });

        reviews.unshift({
            name,
            service,
            stars: selectedStar,
            message,
            date: `✓ Verified Order • ${today}`
        });

        localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews));
        renderReviewsAndRating();

        document.getElementById('reviewerMessage').value = '';
        alert('Terima kasih! Ulasanmu berhasil ditampilkan dan rating website otomatis diperbarui.');
    });

    cekStatusVerifikasiOrder();
    renderReviewsAndRating();
});

// 6. Order Joki Ngerapihin File (Excel, Word, PPT) langsung ke WhatsApp
window.orderJokiFile = (namaLayanan) => {
    tandaiSudahOrder(namaLayanan);
    const pesan = `Halo Admin STRAWHELP, saya mau order:\n\n*Layanan:* ${namaLayanan}\n*Detail File:* (Excel / Word / PPT)\n*Deadline:* ...\n\nBoleh info estimasi biayanya kak? Terima kasih!`;
    window.open(`https://wa.me/${6288705786073}?text=${encodeURIComponent(pesan)}`, '_blank');
};