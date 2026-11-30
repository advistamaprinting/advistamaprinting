const PRODUCTS = [{"name": "Banner & Spanduk Promosi", "category": "Banner & Media Promosi", "image": "banner-spanduk-promosi.jpg", "desc": "Media promosi untuk toko, acara, kegiatan, dan kebutuhan branding."}, {"name": "Banner Menu & Kuliner", "category": "Banner & Media Promosi", "image": "banner-menu-kuliner.jpg", "desc": "Tampilkan menu dan informasi usaha dengan desain yang jelas."}, {"name": "Banner Branding Usaha", "category": "Banner & Media Promosi", "image": "banner-branding-usaha.jpg", "desc": "Perkuat identitas bisnis melalui media promosi cetak."}, {"name": "X-Banner & Roll Banner", "category": "Banner & Media Promosi", "image": "roll-banner.jpg", "desc": "Media display praktis untuk pameran, promosi, dan presentasi."}, {"name": "Cetak Large Format", "category": "Banner & Media Promosi", "image": "produksi-large-format.jpg", "desc": "Produksi materi visual berukuran besar sesuai kebutuhan."}, {"name": "Pulpen Sablon Custom", "category": "Pulpen Promosi", "image": "pulpen-sablon-custom.jpg", "desc": "Pulpen promosi dengan identitas atau logo pilihan."}, {"name": "Pulpen Promosi Logo", "category": "Pulpen Promosi", "image": "pulpen-promosi-logo.jpg", "desc": "Pilihan souvenir kantor, seminar, dan kegiatan."}, {"name": "Pulpen Souvenir", "category": "Pulpen Promosi", "image": "pulpen-souvenir.jpg", "desc": "Souvenir fungsional untuk acara dan promosi."}, {"name": "Lanyard Printing", "category": "Lanyard & ID Card", "image": "lanyard-custom-print.jpg", "desc": "Tali ID card custom dengan desain dan warna sesuai identitas."}, {"name": "Lanyard Event", "category": "Lanyard & ID Card", "image": "lanyard-event-color.jpg", "desc": "Lanyard untuk seminar, event, komunitas, dan kepanitiaan."}, {"name": "ID Card & Holder", "category": "Lanyard & ID Card", "image": "id-card-holder-lanyard.jpg", "desc": "Perlengkapan identitas untuk karyawan, panitia, dan peserta."}, {"name": "Stiker Label Kemasan", "category": "Stiker & Label", "image": "stiker-label-kemasan.jpg", "desc": "Label produk untuk kemasan makanan, minuman, dan produk usaha."}, {"name": "Stiker Cutting Custom", "category": "Stiker & Label", "image": "stiker-cutting-custom.jpg", "desc": "Stiker potong mengikuti bentuk desain atau logo."}, {"name": "Stiker Label Produk", "category": "Stiker & Label", "image": "stiker-label-produk.jpg", "desc": "Identitas produk yang rapi dan mudah dikenali."}, {"name": "Stiker Promosi Bulat", "category": "Stiker & Label", "image": "stiker-promosi-bulat.jpg", "desc": "Stiker bulat untuk branding, segel, dan promosi."}, {"name": "Brosur Katalog Produk", "category": "Brosur & Flyer", "image": "brosur-katalog-produk.jpg", "desc": "Media informasi produk dan layanan dalam bentuk cetak."}, {"name": "Brosur Informasi", "category": "Brosur & Flyer", "image": "brosur-informasi-produk.jpg", "desc": "Sampaikan informasi dengan susunan yang mudah dibaca."}, {"name": "Brosur Properti", "category": "Brosur & Flyer", "image": "brosur-properti.jpg", "desc": "Materi promosi dan informasi pemasaran properti."}, {"name": "Brosur Pendidikan", "category": "Brosur & Flyer", "image": "brosur-pendidikan.jpg", "desc": "Brosur sekolah, lembaga pendidikan, dan program kegiatan."}, {"name": "Brosur Menu Restoran", "category": "Brosur & Flyer", "image": "brosur-menu-restoran.jpg", "desc": "Menu cetak untuk restoran, kafe, dan usaha kuliner."}, {"name": "Map Custom Instansi", "category": "Map Custom", "image": "map-custom-pemerintahan.jpg", "desc": "Map dokumen dengan identitas instansi dan organisasi."}, {"name": "Map Arsip & Dokumen", "category": "Map Custom", "image": "map-arsip-dokumen.jpg", "desc": "Map untuk penyimpanan dokumen dan administrasi."}, {"name": "Map Perusahaan", "category": "Map Custom", "image": "map-perusahaan.jpg", "desc": "Map presentasi dan dokumen perusahaan dengan desain khusus."}, {"name": "Buku Prestasi Santri", "category": "Buku & Jilid", "image": "buku-prestasi-santri.jpg", "desc": "Buku catatan dan dokumentasi kegiatan pendidikan."}, {"name": "Jilid Majalah & Terbitan", "category": "Buku & Jilid", "image": "jilid-majalah-dan-jurnal.jpg", "desc": "Pencetakan dan penjilidan majalah, jurnal, dan terbitan."}, {"name": "Buku & Jurnal Ilmiah", "category": "Buku & Jilid", "image": "cetak-jurnal-buku.jpg", "desc": "Kebutuhan cetak buku, jurnal, dan dokumen terbitan."}, {"name": "Buku Saku & Buku Kecil", "category": "Buku & Jilid", "image": "buku-saku-cetakan.jpg", "desc": "Buku berukuran ringkas untuk panduan dan informasi."}, {"name": "Gantungan Kunci Akrilik", "category": "Gantungan Kunci", "image": "gantungan-kunci-akrilik-custom.jpg", "desc": "Gantungan kunci custom untuk souvenir dan identitas."}, {"name": "Gantungan Kunci Souvenir", "category": "Gantungan Kunci", "image": "gantungan-kunci-akrilik-souvenir.jpg", "desc": "Souvenir acara dengan desain sesuai permintaan."}, {"name": "Gantungan Kunci Karakter", "category": "Gantungan Kunci", "image": "gantungan-kunci-akrilik-maskot.jpg", "desc": "Gantungan kunci bentuk karakter atau maskot."}, {"name": "Impraboard Sticker Custom", "category": "Impraboard & Display", "image": "impraboard-sticker-branding.jpg", "desc": "Papan impraboard dengan stiker untuk promosi dan display."}, {"name": "Impraboard Menu Usaha", "category": "Impraboard & Display", "image": "impraboard-sticker-menu.jpg", "desc": "Media menu dan informasi usaha yang ringan dan praktis."}, {"name": "Impraboard Display Promosi", "category": "Impraboard & Display", "image": "impraboard-sticker-display.jpg", "desc": "Display promosi untuk kebutuhan toko dan kegiatan."}, {"name": "Mug Custom Personal", "category": "Mug Souvenir", "image": "mug-souvenir-custom-01.jpg", "desc": "Mug personal dengan foto, nama, atau desain pilihan."}, {"name": "Mug Logo Sekolah & Komunitas", "category": "Mug Souvenir", "image": "mug-souvenir-custom-02.jpg", "desc": "Mug identitas sekolah, organisasi, komunitas, dan instansi."}, {"name": "Mug Foto Keluarga", "category": "Mug Souvenir", "image": "mug-souvenir-custom-03.jpg", "desc": "Mug kenang-kenangan dengan foto dan pesan khusus."}, {"name": "Mug Promosi & Perusahaan", "category": "Mug Souvenir", "image": "mug-souvenir-custom-04.jpg", "desc": "Mug promosi untuk perusahaan, acara, dan souvenir."}, {"name": "Mug Desain Full Color", "category": "Mug Souvenir", "image": "mug-souvenir-custom-05.jpg", "desc": "Cetak desain full color pada mug souvenir."}, {"name": "Pin Custom Promosi", "category": "Pin, Bros & Magnet", "image": "pin-promosi-custom-hijau.jpg", "desc": "Pin promosi untuk kampanye, acara, komunitas, dan organisasi."}, {"name": "Pin Button Custom", "category": "Pin, Bros & Magnet", "image": "pin-button-custom-hitam.jpg", "desc": "Pin button dengan desain logo atau gambar pilihan."}, {"name": "Pin Magnet Custom", "category": "Pin, Bros & Magnet", "image": "pin-magnet-custom.jpg", "desc": "Magnet custom sebagai souvenir dan media promosi."}, {"name": "Payung Sablon Custom", "category": "Payung Sablon", "image": "payung-sablon-custom-1.jpg", "desc": "Payung promosi dengan sablon nama usaha atau acara."}, {"name": "Payung Sablon Logo", "category": "Payung Sablon", "image": "payung-sablon-custom-2.jpg", "desc": "Payung dengan identitas logo instansi, komunitas, atau perusahaan."}, {"name": "Majmu Syarif dengan Map", "category": "Buku Yasin & Majmu Syarif", "image": "buku-yasin-majmu-syarif-1.jpg", "desc": "Majmu Syarif dengan cover dan map pelindung."}, {"name": "Buku Yasin Motif Bunga", "category": "Buku Yasin & Majmu Syarif", "image": "buku-yasin-majmu-syarif-2.jpg", "desc": "Buku Yasin dengan sampul motif floral."}, {"name": "Buku Yasin Kaligrafi", "category": "Buku Yasin & Majmu Syarif", "image": "buku-yasin-custom-3.jpg", "desc": "Cover hardcover dengan ornamen kaligrafi."}, {"name": "Buku Yasin Mini", "category": "Buku Yasin & Majmu Syarif", "image": "buku-yasin-custom-4.jpg", "desc": "Buku Yasin ukuran ringkas untuk souvenir."}, {"name": "Buku Yasin Eksklusif", "category": "Buku Yasin & Majmu Syarif", "image": "buku-yasin-custom-5.jpg", "desc": "Pilihan cover eksklusif dengan ornamen dekoratif."}, {"name": "Buku Yasin Motif Islami", "category": "Buku Yasin & Majmu Syarif", "image": "buku-yasin-custom-6.jpg", "desc": "Cover bernuansa islami dengan aksen dekoratif."}];
const grid = document.getElementById("productGrid");
const search = document.getElementById("productSearch");
const filters = document.getElementById("categoryFilters");
const count = document.getElementById("resultCount");
const clear = document.getElementById("clearFilters");
let activeCategory = "Semua Produk";
let query = "";

function waLink(productName) {
  const text = `Halo ADVISTAMA PRINTING, saya tertarik dengan produk ${productName}. Mohon informasi harga dan spesifikasinya.`;
  return `https://wa.me/6283899539969?text=${encodeURIComponent(text)}`;
}
function renderFilters() {
  const categories = ["Semua Produk", ...new Set(PRODUCTS.map(p => p.category))];
  filters.innerHTML = categories.map(cat => `<button class="filter-btn ${cat === activeCategory ? "active" : ""}" type="button" data-category="${cat.replace(/"/g, "&quot;")}">${cat}</button>`).join("");
}
function renderProducts() {
  const shown = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === "Semua Produk" || p.category === activeCategory;
    const haystack = `${p.name} ${p.category} ${p.desc}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  });
  count.textContent = `Menampilkan ${shown.length} dari ${PRODUCTS.length} produk`;
  if (!shown.length) {
    grid.innerHTML = `<div class="empty-state">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</div>`;
    return;
  }
  grid.innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="assets/${p.image}" alt="${p.name}" loading="lazy"><span>${p.category}</span></div>
      <div class="product-copy"><h3>${p.name}</h3><p>${p.desc}</p><a class="product-order" href="${waLink(p.name)}" target="_blank" rel="noopener">Tanya Produk <b>↗</b></a></div>
    </article>`).join("");
}
filters.addEventListener("click", e => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  renderFilters(); renderProducts();
});
search.addEventListener("input", e => { query = e.target.value.trim(); renderProducts(); });
clear.addEventListener("click", () => {
  activeCategory = "Semua Produk"; query = ""; search.value = "";
  renderFilters(); renderProducts();
});
document.querySelectorAll("[data-footer-category]").forEach(link => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.footerCategory;
    renderFilters(); renderProducts();
  });
});
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderFilters(); renderProducts();