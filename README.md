# Website RT 9 Desa Sambiroto 🏘️

Website resmi untuk lingkungan RT 9 Desa Sambiroto dengan fitur lengkap untuk informasi dan komunikasi warga.

## 🎯 Fitur Utama

### 1. **Beranda (Home)**
- Hero section yang menarik
- Statistik real-time:
  - Total Kepala Keluarga
  - Total Pengumuman
  - Total Jadwal Kegiatan

### 2. **Berita & Pengumuman**
- Tampilan grid yang responsif
- **Pagination otomatis** untuk navigasi
- Detail berita dalam modal interactive
- Informasi tanggal posting
- Icon yang menarik untuk setiap berita
- 6 berita untuk ditampilkan

### 3. **Daftar Warga**
- Tabel responsif dengan data kepala keluarga
- **Fitur pencarian real-time** (cari nama/alamat)
- Menampilkan:
  - Nama lengkap
  - Alamat
  - Nomor Kartu Keluarga (KK)
  - Nomor Identitas
- **Pagination dinamis** menyesuaikan hasil pencarian
- 15 data kepala keluarga

### 4. **Jadwal Kegiatan**
- Kartu jadwal dengan informasi lengkap:
  - Judul kegiatan
  - Tanggal dan waktu
  - Lokasi
  - Status kegiatan (Pending, Penting, Selesai)
- **Badge status** yang color-coded (warna berbeda sesuai status)
- **Pagination** untuk daftar panjang
- 8 kegiatan terjadwal

### 5. **Galeri Foto**
- Grid galeri responsive
- **Overlay interaktif** saat di-hover
- Modal untuk melihat detail foto
- Tanggal pengambilan foto & deskripsi
- **Pagination** untuk foto panjang
- 12 dokumentasi kegiatan RT

### 6. **Informasi Administrasi**
- Kontak Ketua RT
- Lokasi RT 9 Desa Sambiroto
- Akses informasi penting
- 6 card informatif
- Informasi hubungi kami

## 📱 Desain Responsive

Website ini **fully responsive** dan optimal untuk:
- **Desktop**: 1200px ke atas
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

✨ **Menu hamburger otomatis muncul** pada ukuran tablet dan mobile.

## 🎨 Fitur Desain

- **Color Scheme**: Biru modern (#2563eb) dengan aksen emas (#fbbf24)
- **Animasi**: Smooth transitions dan hover effects
- **Navigation**: Sticky navbar dengan menu responsif
- **Typography**: Font Segoe UI modern dan readable
- **Accessibility**: Semantic HTML dan contrast yang baik
- **Modal Interaktif**: Detail berita dan foto dalam popup

## 📊 Sistem Pagination

Setiap section memiliki pagination yang dapat disesuaikan:

| Section | Items per Halaman |
|---------|-------------------|
| Berita | 6 |
| Warga | 10 |
| Jadwal | 6 |
| Galeri | 6 |

**Navigasi**: Previous | Nomor Halaman | Next

## 🔍 Fitur Pencarian

Halaman Warga dilengkapi **pencarian real-time**:
- ✅ Cari berdasarkan nama lengkap
- ✅ Cari berdasarkan alamat
- ✅ Hasil update otomatis saat mengetik
- ✅ Pagination disesuaikan dengan hasil pencarian
- ✅ Pesan "Tidak ada data warga" jika tidak ditemukan

## 📂 Struktur File

```
website-rt9-sambiroto/
├── index.html          # Halaman utama dengan semua section
├── css/
│   └── style.css       # Styling lengkap (responsive & animasi)
├── js/
│   ├── data.js         # Data dummy untuk semua section
│   └── script.js       # Logic, interaktivitas, pagination
└── README.md           # Dokumentasi (file ini)
```

## 🔧 Teknologi yang Digunakan

- **HTML5**: Struktur semantik dan accessible
- **CSS3**: Responsive design dengan CSS Grid dan Flexbox
- **JavaScript (Vanilla)**: Interaktivitas tanpa dependencies berat
- **Font Awesome 6**: Icon library profesional
- **Tidak ada library berat**: Pure vanilla JavaScript

## 📊 Data yang Tersedia

### 1. **Berita** (6 item)
- Rapat Rutin Bulan Mei
- Peluncuran Program Vaksinasi
- Kerja Bakti Bersih Lingkungan
- Pengajuan Bantuan Sosial
- Musyawarah Calon Pengurus RT
- Pelatihan Keterampilan untuk UMKM

### 2. **Warga** (15 Kepala Keluarga)
- Data lengkap dengan alamat, nomor KK, dan identitas
- Tersebar di berbagai jalan di RT 9

### 3. **Jadwal Kegiatan** (8 kegiatan)
- Rapat Pengurus RT
- Kerja Bakti Lingkungan
- Vaksinasi Gratis
- Arisan Ibu-ibu
- Olahraga Bersama
- Posyandu Anak
- Pertemuan Koordinasi PKK
- Pengajaran TPA

### 4. **Galeri Foto** (12 foto)
- Dokumentasi kegiatan RT 9
- Dari April hingga Mei 2026
- Dengan deskripsi setiap foto

## 🚀 Cara Menggunakan

### 1. **Clone atau Download Repository**
```bash
git clone https://github.com/gugusduasoko/website-rt9-sambiroto.git
cd website-rt9-sambiroto
```

### 2. **Buka file index.html di browser**
```bash
# Buka langsung di browser atau gunakan live server
open index.html
```

### 3. **Navigasi melalui menu**
- Klik menu di navbar untuk berpindah ke section berbeda
- Gunakan hamburger menu (☰) di mobile
- Scroll smooth ke section yang dipilih

### 4. **Gunakan fitur-fitur**
- Lihat pagination di bawah setiap section
- Gunakan search di halaman Warga
- Klik berita/foto untuk detail modal
- ESC untuk menutup modal

## ✏️ Customization Mudah

### **Mengubah Data**
Edit file `js/data.js`:
```javascript
const newsData = [
    { id: 1, title: "...", description: "...", ... }
];
```

### **Mengubah Warna & Styling**
Edit variabel CSS di `css/style.css`:
```css
:root {
    --primary-color: #2563eb;      /* Warna utama biru */
    --secondary-color: #1e40af;    /* Warna sekunder */
    --accent-color: #fbbf24;       /* Warna aksen emas */
    /* ... dll */
}
```

### **Mengubah Items Per Halaman**
Edit di `js/data.js`:
```javascript
const NEWS_ITEMS_PER_PAGE = 6;
const WARGA_ITEMS_PER_PAGE = 10;
const JADWAL_ITEMS_PER_PAGE = 6;
const GALERI_ITEMS_PER_PAGE = 6;
```

### **Menambah Berita Baru**
```javascript
{
    id: 7,
    title: "Judul Berita",
    description: "Deskripsi singkat",
    content: "Konten lengkap",
    date: "2026-05-16",
    category: "Pengumuman",
    icon: "fas-bell"
}
```

### **Menambah Warga Baru**
```javascript
{
    id: 16,
    nama: "Nama Lengkap",
    alamat: "Jalan...",
    noKK: "1234567890123456",
    noIdentitas: "3305111234567890"
}
```

## 📱 Kompatibilitas Browser

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Tips Pengembangan

1. **Menambah Section Baru**:
   - Tambahkan HTML di `index.html`
   - Tambahkan CSS styling di `css/style.css`
   - Tambahkan JavaScript function di `js/script.js`

2. **Mengubah Layout**:
   - Edit grid columns di CSS (`.news-grid`, `.galeri-grid`, dll)
   - Sesuaikan dengan responsif requirements

3. **Menambah Fitur**:
   - Filter data (by category, date range, dll)
   - Sorting data
   - Export data ke PDF/Excel
   - Integrasi dengan backend API

4. **Performance**:
   - Semua gambar sudah dioptimasi
   - CSS dan JS tidak terlalu berat
   - Pagination membantu load time

## 📞 Informasi Kontak

**RT 9 Desa Sambiroto**
- **Email**: rt9@sambiroto.id
- **WhatsApp**: 081234567890
- **Ketua RT**: Budi Santoso
- **Lokasi**: Desa Sambiroto, Kecamatan [nama], Kabupaten [nama]

## 🎯 Fitur yang Bisa Dikembangkan Ke Depan

- [ ] Dark mode toggle
- [ ] Multi-bahasa support
- [ ] Backend integration (Node.js, PHP, Django)
- [ ] Database (MySQL, MongoDB)
- [ ] User authentication & login
- [ ] Admin panel untuk manage content
- [ ] Notification system
- [ ] Mobile app version
- [ ] Share ke social media
- [ ] Print/Export laporan

## 📄 Lisensi

Proyek ini tersedia untuk keperluan RT 9 Desa Sambiroto.
Free to use and modify.

## 🙏 Terima Kasih

Terima kasih telah menggunakan **Website RT 9 Desa Sambiroto**! 

Semoga website ini bermanfaat untuk meningkatkan komunikasi dan informasi antar warga. 

---

**Dibuat untuk**: RT 9 Desa Sambiroto
**Tanggal**: Mei 2026
**Status**: ✅ Active
**Versi**: 1.0

**Siap digunakan!** 🚀
