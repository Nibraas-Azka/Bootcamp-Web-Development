// ===== 1. Tahun footer otomatis =====
document.getElementById('tahun').textContent = new Date().getFullYear();

// ===== 2. Menu HP: tutup dulu, baru scroll (kalau scroll duluan, posisinya meleset karena menu ikut menutup) =====
const menu = document.getElementById('menuUtama');
document.querySelectorAll('#menuUtama a.nav-link').forEach((tautan) => {
  tautan.addEventListener('click', (e) => {
    const tujuan = document.querySelector(tautan.getAttribute('href'));
    if (!tujuan || !menu.classList.contains('show')) return; // di desktop biarkan perilaku bawaan
    e.preventDefault();
    menu.addEventListener('hidden.bs.collapse', () => tujuan.scrollIntoView(), { once: true });
    bootstrap.Collapse.getInstance(menu).hide();
  });
});

// ===== 3. Filter proyek =====
const tombolFilter = document.querySelectorAll('#filterProyek .btn-filter');
tombolFilter.forEach((tombol) => {
  tombol.addEventListener('click', () => {
    const kategori = tombol.dataset.filter;
    tombolFilter.forEach((t) => { t.classList.toggle('active', t === tombol); t.setAttribute('aria-pressed', t === tombol); });
    document.querySelectorAll('#daftarProyek > .col').forEach((kartu) => {
      kartu.classList.toggle('d-none', kategori !== 'semua' && kartu.dataset.kategori !== kategori);
    });
  });
});

// ===== 4. Modal: isi dari atribut data-* tombol yang diklik =====
document.getElementById('modalProyek').addEventListener('show.bs.modal', (e) => {
  const d = e.relatedTarget.dataset;
  document.getElementById('judulProyek').textContent = d.judul;
  const gambar = document.getElementById('gambarProyek');
  gambar.src = d.gambar; gambar.alt = d.alt;
  document.getElementById('deskripsiProyek').textContent = d.deskripsi;
  document.getElementById('kodeProyek').href = d.kode;
  document.getElementById('teknologiProyek').replaceChildren(...d.teknologi.split(',').map((t) => {
    const b = document.createElement('span');
    b.className = 'badge text-bg-success'; b.textContent = t; // textContent: aman dari HTML injection
    return b;
  }));
});

// ===== 5. Form: validasi Bootstrap, lalu buka WhatsApp dengan pesan terisi =====
const form = document.getElementById('formKontak');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.classList.add('was-validated');
  if (!form.checkValidity()) return;
  const teks = `Halo Nibraas, saya ${form.nama.value.trim()} (${form.email.value.trim()}).\n\n${form.pesan.value.trim()}`;
  window.open('https://wa.me/6288706677254?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  bootstrap.Toast.getOrCreateInstance(document.getElementById('toastKirim')).show();
  form.reset(); form.classList.remove('was-validated');
});

// ===== 6. Samakan tinggi semua slide Journey supaya kartu tidak melompat =====
function samakanTinggiSlide() {
  const kartu = document.querySelectorAll('#carouselPerjalanan .slide-perjalanan');
  kartu.forEach((k) => (k.style.minHeight = ''));
  let tertinggi = 0;
  document.querySelectorAll('#carouselPerjalanan .carousel-item').forEach((s) => {
    const awal = s.style.display;
    s.style.display = 'block'; // tampilkan sementara agar bisa diukur
    tertinggi = Math.max(tertinggi, s.querySelector('.slide-perjalanan').offsetHeight);
    s.style.display = awal;
  });
  kartu.forEach((k) => (k.style.minHeight = tertinggi + 'px'));
}
window.addEventListener('load', samakanTinggiSlide);
window.addEventListener('resize', samakanTinggiSlide);

// ===== 7. Menu menyala sesuai bagian yang sedang dibaca (scrollspy buatan sendiri) =====
// Dibuat manual karena scrollspy bawaan sulit menyalakan bagian paling bawah (Contact).
const bagian = [...document.querySelectorAll('main section[id]')];
const tautanMenu = document.querySelectorAll('#menuUtama a.nav-link');
function updateMenuAktif() {
  let aktif = bagian[0].id;
  bagian.forEach((s) => { if (s.getBoundingClientRect().top <= 120) aktif = s.id; });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) aktif = bagian[bagian.length - 1].id;
  tautanMenu.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + aktif));
}
window.addEventListener('scroll', updateMenuAktif, { passive: true });
updateMenuAktif();
