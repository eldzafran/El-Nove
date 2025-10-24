# El Move

Aplikasi pelacakan pengiriman berbasis web yang modern, responsif, dan mudah digunakan. Dibangun dengan HTML5, CSS3, JavaScript murni, dan Bootstrap 5 tanpa memerlukan build tools atau backend.

![El Move](https://img.shields.io/badge/Status-Ready%20to%20Deploy-brightgreen)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.2-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Fitur Utama

- **Real-time Tracking**: Pantau status pengiriman secara real-time
- **Timeline Riwayat**: Lihat detail lengkap perjalanan paket
- **Estimasi Tiba**: Dapatkan estimasi waktu kedatangan yang akurat
- **Responsive Design**: Optimal di semua perangkat (mobile, tablet, desktop)
- **Pencarian Terbaru**: Simpan dan akses pencarian terakhir
- **Share & Copy**: Bagikan atau salin nomor resi dengan mudah
- **Animasi Halus**: Transisi dan animasi yang smooth menggunakan AOS
- **Aksesibilitas**: ARIA attributes dan keyboard-friendly

## 🎨 Desain & Tema

- **Warna Utama**: `#1a57db` (Bootstrap Primary Override)
- **Skema Warna**: Kombinasi biru modern dengan abu-abu netral
- **Typography**: Inter font family untuk readability optimal
- **Animasi**: AOS (Animate On Scroll) untuk efek reveal yang halus
- **Icons**: Bootstrap Icons untuk konsistensi visual

## 📁 Struktur Proyek

```
el-move/
├── index.html              # Landing page + form tracking
├── tracking.html           # Hasil pelacakan + timeline
├── about.html              # Tentang aplikasi & fitur
├── contact.html            # Form kontak & feedback
├── assets/
│   ├── css/
│   │   └── style.css       # Custom CSS + tema #1a57db
│   ├── js/
│   │   ├── main.js         # Utilities, dark mode, form handling
│   │   └── tracking.js     # Logika tracking & render data
│   ├── data/
│   │   └── shipments.json  # Dummy data untuk demo
│   └── img/
│       ├── logo.svg        # Logo aplikasi
│       └── hero-illustration.svg # Ilustrasi hero section
└── README.md               # Dokumentasi lengkap
```

## 🛠️ Teknologi yang Digunakan

### Frontend
- **HTML5**: Semantic markup dengan ARIA attributes
- **CSS3**: Custom properties, flexbox, grid, animations
- **JavaScript ES6+**: Modern JavaScript dengan async/await
- **Bootstrap 5.3.2**: UI framework via CDN
- **Bootstrap Icons**: Icon library via CDN
- **AOS**: Animate On Scroll library via CDN

### CDN Dependencies
```html
<!-- Bootstrap 5 CSS & JS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

<!-- Bootstrap Icons -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">

<!-- AOS Animation -->
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
```

## 🚀 Cara Menjalankan

### 1. Clone Repository
```bash
git clone https://github.com/username/el-move.git
cd el-move
```

### 2. Jalankan Lokal
Karena proyek ini menggunakan file statis tanpa build tools, Anda bisa langsung menjalankan:

**Opsi 1: Buka langsung**
```bash
# Buka index.html di browser
open index.html
# atau
start index.html
```

**Opsi 2: Live Server (Recommended)**
```bash
# Install live-server global
npm install -g live-server

# Jalankan di root directory
live-server
```

**Opsi 3: Python HTTP Server**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### 3. Akses Aplikasi
Buka browser dan akses:
- **Local**: `http://localhost:8000` atau `http://127.0.0.1:8000`
- **Live Server**: `http://localhost:8080` (default)

## 🌐 Deploy ke GitHub Pages

### Metode 1: Deploy dari Branch Main (Recommended)

1. **Push kode ke GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Shipment Tracker ready for deployment"
   git push origin main
   ```

2. **Aktifkan GitHub Pages**
   - Buka repository di GitHub
   - Klik **Settings** → **Pages**
   - Di bagian **Source**, pilih **Deploy from a branch**
   - Pilih **Branch**: `main`
   - Pilih **Folder**: `/ (root)`
   - Klik **Save**

3. **Akses Website**
   - URL akan tersedia di: `https://username.github.io/el-move`
   - GitHub akan memproses deployment dalam beberapa menit

### Metode 2: Deploy ke Branch gh-pages

```bash
# Buat branch gh-pages
git checkout -b gh-pages

# Push ke gh-pages
git push origin gh-pages

# Kembali ke main
git checkout main
```

## 📱 Demo Data

Aplikasi menggunakan dummy data untuk demonstrasi. Beberapa nomor resi yang bisa dicoba:

- `TEST123` - Status: Dalam perjalanan (El Move Express)
- `DEMO456` - Status: Delivered (El Move Express)
- `AB123456789ID` - Status: Out for delivery
- `CD987654321ID` - Status: Delivered  
- `EF456789123ID` - Status: Dalam perjalanan
- `GH789123456ID` - Status: Di kota tujuan
- `IJ321654987ID` - Status: Di gudang
- `KL654321987ID` - Status: Order created
- `MN987654321ID` - Status: Out for delivery
- `OP147258369ID` - Status: Dalam perjalanan

## 🎯 Fitur Detail

### 1. Landing Page (index.html)
- Hero section dengan form tracking
- Section fitur dengan 4 card utama
- CTA section untuk engagement
- Animasi AOS pada scroll

### 2. Tracking Page (tracking.html)
- Form pencarian baru
- Recent searches dropdown
- Status progress dengan 6 tahap
- Detail pengirim & penerima
- Timeline riwayat dengan filter
- Copy & share functionality

### 3. About Page (about.html)
- Informasi misi aplikasi
- Grid teknologi yang digunakan
- FAQ dengan accordion Bootstrap
- CTA untuk engagement

### 4. Contact Page (contact.html)
- Form kontak dengan validasi
- Informasi kontak lengkap
- Map placeholder
- FAQ section

## 🎨 Customization

### Mengubah Warna Tema
Edit file `assets/css/style.css`:

```css
:root {
  --bs-primary: #1a57db;        /* Ganti warna utama */
  --bs-primary-rgb: 26, 87, 219;
  --primary-gradient: linear-gradient(135deg, #1a57db 0%, #0d47a1 100%);
  --primary-hover: #0d47a1;     /* Warna hover */
}
```

### Menambah Data Tracking
Edit file `assets/data/shipments.json`:

```json
{
  "tracking_number": "YOUR_TRACKING_NUMBER",
  "courier": "Courier Name",
  "sender": "Sender Name",
  "sender_address": "Sender Address",
  "receiver": "Receiver Name", 
  "destination": "Destination City",
  "eta": "2024-12-31T23:59:59",
  "status": "Status Name",
  "history": [
    {
      "datetime": "2024-12-01T10:00:00",
      "location": "Location Name",
      "status": "Status Description"
    }
  ]
}
```

## 🔧 Konfigurasi

### AOS Animation Settings
```javascript
AOS.init({
  duration: 800,        // Durasi animasi (ms)
  easing: 'ease-in-out', // Jenis easing
  once: true,           // Animasi sekali saja
  offset: 100,          // Offset trigger (px)
  delay: 100            // Delay antar elemen (ms)
});
```

### Recent Searches
Pencarian terakhir disimpan di `localStorage` dengan key `shipmentTrackerRecentSearches` (maksimal 5 item).

## 📊 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Masalah Umum

**1. Data tidak muncul**
- Pastikan file `assets/data/shipments.json` ada
- Cek console browser untuk error
- Pastikan server HTTP berjalan (bukan file://)

**2. Animasi tidak berjalan**
- Pastikan AOS library ter-load
- Cek console untuk error JavaScript
- Pastikan elemen memiliki atribut `data-aos`

**3. GitHub Pages tidak update**
- Tunggu beberapa menit untuk deployment
- Cek Actions tab di GitHub
- Pastikan branch dan folder benar

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

- **Email**: support@shipmenttracker.com
- **Phone**: +62 21 1234 5678
- **GitHub Issues**: [Create an issue](https://github.com/username/shipment-tracker/issues)

## 🙏 Acknowledgments

- [Bootstrap](https://getbootstrap.com/) - UI Framework
- [Bootstrap Icons](https://icons.getbootstrap.com/) - Icon Library  
- [AOS](https://michalsnik.github.io/aos/) - Animation Library
- [Unsplash](https://unsplash.com/) - Stock Photos (if used)

---

**Catatan**: Aplikasi ini menggunakan data dummy untuk keperluan demonstrasi. Dalam implementasi nyata, data akan diambil dari API kurir yang sesungguhnya.

Made with ❤️ for better tracking experience
