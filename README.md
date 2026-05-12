# 🌗 Light & Dark Mode Toggle

Aplikasi web interaktif yang menampilkan toggle tema **Light/Dark Mode** dengan animasi halus dan desain modern. Dibangun menggunakan React, TypeScript, dan Framer Motion.

---

## ✨ Fitur-Fitur

| Fitur | Deskripsi |
|---|---|
| 🔄 **Toggle Light/Dark Mode** | Beralih antara tema terang dan gelap dengan satu klik melalui tombol toggle animasi. |
| 💾 **Persistensi Tema** | Preferensi tema disimpan di `localStorage`, sehingga pilihan pengguna tetap tersimpan meskipun halaman di-refresh. |
| 🖥️ **Deteksi Tema Sistem** | Secara otomatis mendeteksi preferensi tema sistem operasi pengguna (`prefers-color-scheme`) saat pertama kali dimuat. |
| 🎞️ **Animasi Halus** | Transisi antar tema menggunakan animasi spring dari Framer Motion untuk pengalaman visual yang mulus dan elegan. |
| 🎨 **Decorative Blur Effect** | Efek blur dekoratif di latar belakang yang berubah secara dinamis sesuai dengan tema aktif. |
| 📱 **Desain Responsif** | Tampilan yang menyesuaikan di berbagai ukuran layar menggunakan Tailwind CSS. |
| 🏷️ **Status Indicator** | Label indikator yang menunjukkan mode tema yang sedang aktif ("Light Mode Active" / "Dark Mode Active"). |
| ♿ **Aksesibilitas** | Tombol toggle dilengkapi `aria-label` dan dukungan `focus-visible` untuk navigasi keyboard. |

---

## ⚙️ Fungsi Utama

### `useState` & `useEffect` — Manajemen State Tema
```tsx
const [isDark, setIsDark] = useState(false);
const [mounted, setMounted] = useState(false);
```
- `isDark` — Menyimpan state tema saat ini (terang/gelap).
- `mounted` — Mencegah *hydration mismatch* dengan menunda render hingga komponen selesai di-mount.

### `useEffect` — Inisialisasi Tema
```tsx
useEffect(() => {
  const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && isSystemDark)) {
    setIsDark(true);
    document.documentElement.classList.add('dark');
  }
  setMounted(true);
}, []);
```
Saat pertama kali dimuat, fungsi ini:
1. Mengecek apakah ada tema tersimpan di `localStorage`.
2. Jika tidak ada, mendeteksi preferensi tema dari sistem operasi.
3. Menerapkan class `dark` pada elemen `<html>` jika diperlukan.

### `toggleTheme()` — Beralih Tema
```tsx
const toggleTheme = () => {
  setIsDark(!isDark);
  if (!isDark) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
};
```
Fungsi ini:
1. Membalik state `isDark`.
2. Menambah/menghapus class `dark` pada `<html>`.
3. Menyimpan preferensi tema ke `localStorage`.

### Animasi Toggle (Framer Motion)
```tsx
<motion.div
  animate={{ x: isDark ? 96 : 0 }}
  transition={{ type: "spring", stiffness: 500, damping: 30 }}
/>
```
Knob toggle bergerak secara animatif menggunakan *spring physics* untuk efek yang natural.

---

## 🛠️ Tech Stack

| Teknologi | Versi | Keterangan |
|---|---|---|
| **React** | ^19.0.1 | Library UI untuk membangun antarmuka berbasis komponen. |
| **TypeScript** | ~5.8.2 | Superset JavaScript dengan *static typing*. |
| **Vite** | ^6.2.3 | Build tool modern dengan *Hot Module Replacement* (HMR). |
| **Tailwind CSS** | ^4.1.14 | Framework CSS utility-first untuk styling cepat dan responsif. |
| **Framer Motion** | ^12.23.24 | Library animasi deklaratif untuk React. |
| **Lucide React** | ^0.546.0 | Paket ikon SVG (digunakan untuk ikon Sun & Moon). |

---

## 🚀 Cara Menjalankan

**Prasyarat:** Node.js

1. Clone repositori ini:
   ```bash
   git clone https://github.com/username/Light-Dark-Mode-Toggle-.git
   cd Light-Dark-Mode-Toggle-
   ```

2. Install dependensi:
   ```bash
   npm install
   ```

3. Jalankan aplikasi:
   ```bash
   npm run dev
   ```

4. Buka browser di `http://localhost:3000`

---

## 📁 Struktur Proyek

```
Light-Dark-Mode-Toggle-/
├── index.html          # Entry point HTML
├── package.json        # Dependensi & scripts
├── vite.config.ts      # Konfigurasi Vite + Tailwind
├── tsconfig.json       # Konfigurasi TypeScript
└── src/
    ├── main.tsx        # Entry point React (render root)
    ├── App.tsx         # Komponen utama dengan logika toggle tema
    └── index.css       # Stylesheet global + import Tailwind
```

---

## 📝 Lisensi

Proyek ini bersifat open-source dan bebas digunakan.
