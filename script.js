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

// === TESTIMONI GOOGLE ADVISTAMA PRINTING ===
(() => {
  const reviews = [
    {name:"Erlangga Purwandoyo",date:"",tag:"Cetak Brosur",quote:"Respons cepat, hasil cetak brosur bagus dan diantar ke rumah pula!",source:"Ulasan Google"},
    {name:"Goat The Life",date:"9 Desember 2025",tag:"Cetak Map",quote:"Hasil cetaknya baguss banget, harga paling murah dan bakal jadi langganan 🥰",source:"Ulasan Google · Foto hasil cetak disertakan pelanggan"},
    {name:"Aminah Laksmi",date:"",tag:"Buku Yasin",quote:"Hasilnya sangat memuaskan, bagus dan kuat buatannya. Orangnya amanah.",source:"Ulasan Google"},
    {name:"Google Local Guide",date:"",tag:"Pin dan Buku Yasin",quote:"Cover Buku Yasin bagus banget, edit desain gampang dan bisa online.",source:"Ulasan Google · Local Guide"},
    {name:"Kathrien Devijanny",date:"32 minggu yang lalu",tag:"Cetak Stempel Flash",quote:"Tlm ksh banyak mas! utk fast respons dan cepat pengerjaan stempel flash nya dg hasil yg memuaskan dan rapih, sukses...",source:"Ulasan Google · Local Guide"},
    {name:"Sadam Husain",date:"38 minggu yang lalu",tag:"Cetak Spanduk",quote:"Cepet dan murah pula, hasilnya juga bagus",source:"Ulasan Google · Foto spanduk disertakan pelanggan"},
    {name:"Ragil Gunawan",date:"14 November 2025",tag:"Berbagai Produk Percetakan",quote:"cetak disini bagus hasilnya bisa cetak apa aja media cetakan yg dibutuhkan spt spanduk, banner, pin, buku yasin, godybag, mug dan yg lainnya kerjaan cepat, aman terpercaya",source:"Ulasan Google · Foto hasil cetak disertakan pelanggan"},
    {name:"Yayasan Bait AL Hasan",date:"14 Agustus 2025",tag:"Pemesanan Berulang",quote:"Alhamdulillah sudah beberapa pesan sesuai dengan keinginan dan hasil memuaskan! Waktu pengerjaan tidak terlalu lama, hasil print bagus. Terima kasih Advistama Printing",source:"Ulasan Google"},
    {name:"060_ Iman Padilah",date:"15 Juli 2023",tag:"Cetak ID Card",quote:"Pelayanan sangat baik, cepet, ramah tapi dah pokonya, Recommended banget deh buat temen temen temen yang mau cetak id card, kartu undangan sampe yasin",source:"Ulasan Google · Tanggapan pemilik turut ditampilkan"},
    {name:"Opie Opie",date:"17 September 2022",tag:"Cetak Undangan",quote:"Alhamdulillah... semua beres. Senang bikin undangan di sini..Advistama Printing. bapak nya ramah, enak orang nya apa yang kita mau selalu di bantu sampai tuntas. Dan undangan hasil nya Oke.. tambah dapat free undangan virtual..semoga sukses selalu yaa..untuk ADIVISTAMA PRINTING.",source:"Ulasan Google · Tanggapan pemilik turut ditampilkan"},
    {name:"Kang Rizal",date:"24 Februari 2025",tag:"Langganan Perusahaan",quote:"Sangat puas belanja dan mempercayakan percetakan disini top markotop sudah langganan perusahaan saya dengan Advistama",source:"Ulasan Google · Local Guide"}
  ];
  if (document.getElementById("ulasan-pelanggan-advistama")) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const style = document.createElement("style");
  style.textContent = `
    #ulasan-pelanggan-advistama{padding:76px 0;background:#f3f6f8;color:#102a43}
    #ulasan-pelanggan-advistama .review-intro{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:28px}
    #ulasan-pelanggan-advistama .review-kicker{color:#b8872b;font-size:12px;font-weight:800;letter-spacing:2px;margin-bottom:10px}
    #ulasan-pelanggan-advistama h2{font-size:clamp(28px,4vw,42px);line-height:1.12;margin:0;color:#102a43}
    #ulasan-pelanggan-advistama .review-lead{max-width:390px;color:#617181;line-height:1.7;font-size:14px;margin:0}
    #ulasan-pelanggan-advistama .review-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
    #ulasan-pelanggan-advistama .review-card{background:#fff;border:1px solid #e2e8ed;border-radius:14px;padding:22px;box-shadow:0 8px 24px rgba(16,42,67,.06);display:flex;flex-direction:column;min-width:0}
    #ulasan-pelanggan-advistama .review-top{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
    #ulasan-pelanggan-advistama .review-name{font-weight:800;color:#102a43;font-size:16px}
    #ulasan-pelanggan-advistama .review-date{font-size:11px;color:#87939d;margin-top:4px}
    #ulasan-pelanggan-advistama .review-stars{color:#d69b2b;letter-spacing:2px;white-space:nowrap}
    #ulasan-pelanggan-advistama .review-tag{display:inline-block;align-self:flex-start;margin:14px 0 10px;padding:6px 11px;border-radius:30px;background:#f8f1e3;color:#91671f;font-size:11px;font-weight:700}
    #ulasan-pelanggan-advistama .review-quote{font-size:13px;line-height:1.8;color:#435466;margin:0}
    #ulasan-pelanggan-advistama .review-source{font-size:10px;color:#89949d;border-top:1px solid #edf0f2;padding-top:11px;margin-top:15px}
    @media(max-width:680px){#ulasan-pelanggan-advistama{padding:55px 0}#ulasan-pelanggan-advistama .review-intro{display:block}#ulasan-pelanggan-advistama .review-lead{margin-top:14px}#ulasan-pelanggan-advistama .review-grid{grid-template-columns:1fr}#ulasan-pelanggan-advistama .review-card{padding:19px}}
  `;
  document.head.appendChild(style);
  const section = document.createElement("section");
  section.id = "ulasan-pelanggan-advistama";
  section.innerHTML = `
    <div class="container">
      <div class="review-intro">
        <div><div class="review-kicker">TESTIMONI PELANGGAN</div><h2>Dipercaya Pelanggan,<br>Jadi Pilihan Cetak.</h2></div>
        <p class="review-lead">Terima kasih atas kepercayaan pelanggan kepada ADVISTAMA PRINTING. Berikut kumpulan ulasan yang dibagikan melalui Google.</p>
      </div>
      <div class="review-grid">${reviews.map(r => `
        <article class="review-card">
          <div class="review-top"><div><div class="review-name">${esc(r.name)}</div>${r.date ? `<div class="review-date">${esc(r.date)}</div>` : ""}</div><div class="review-stars" aria-label="5 dari 5 bintang">★★★★★</div></div>
          <span class="review-tag">${esc(r.tag)}</span>
          <p class="review-quote">“${esc(r.quote)}”</p>
          <div class="review-source">${esc(r.source)}</div>
        </article>`).join("")}</div>
      <p style="font-size:11px;color:#7d8994;margin:18px 0 0">Kutipan disusun berdasarkan screenshot ulasan yang diberikan pelanggan.</p>
    </div>`;
  const footer = document.querySelector("footer");
  if (footer) footer.parentNode.insertBefore(section, footer);
  else document.body.appendChild(section);
  const nav = document.querySelector(".main-nav");
  if (nav && !nav.querySelector('a[href="#ulasan-pelanggan-advistama"]')) {
    const link = document.createElement("a");
    link.href = "#ulasan-pelanggan-advistama";
    link.textContent = "Ulasan";
    link.addEventListener("click", () => {nav.classList.remove("open"); const t=document.querySelector(".menu-toggle"); if(t)t.setAttribute("aria-expanded","false");});
    nav.appendChild(link);
  }
})();
