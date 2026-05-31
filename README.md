# AC Service Care

Aplikasi web single page untuk pemesanan jasa AC dengan integrasi WhatsApp. Dibangun menggunakan React.js, Vite, Tailwind CSS, JavaScript, dan Framer Motion.

## Fitur

- Form pemesanan jasa AC
- Validasi input
- Dropdown jenis layanan
- Dropdown tipe AC
- Dropdown merk AC
- Textarea alamat pelanggan
- Integrasi otomatis ke WhatsApp
- Format pesan WhatsApp rapi dan profesional
- Toast notification
- Loading state saat submit
- Reset form
- Dark mode toggle
- Animasi halus menggunakan Framer Motion
- Responsive untuk mobile, tablet, dan desktop
- Footer dengan credit pembuat

## Teknologi

- React.js
- Vite
- Tailwind CSS
- JavaScript
- Framer Motion

## Struktur Folder

```text
src/
├── assets/
├── components/
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── InputField.jsx
│   ├── SelectField.jsx
│   ├── ServiceForm.jsx
│   └── TextareaField.jsx
├── data/
│   ├── acTypes.js
│   ├── brands.js
│   └── services.js
├── pages/
│   └── Home.jsx
├── utils/
│   ├── validation.js
│   └── whatsapp.js
├── App.jsx
├── main.jsx
└── styles.css
```

## Instalasi

Jalankan perintah berikut dari folder project:

```bash
npm install
```

## Menjalankan Development Server

```bash
npm run dev
```

Lalu buka URL yang muncul di terminal, biasanya:

```text
http://localhost:5173/
```

## Build Production

```bash
npm run build
```

Hasil build akan dibuat di folder:

```text
dist/
```

## Preview Build

```bash
npm run preview
```

## Integrasi WhatsApp

Nomor tujuan WhatsApp berada di file:

```text
src/utils/whatsapp.js
```

Nomor yang digunakan:

```js
const WHATSAPP_NUMBER = "6283895775553";
```

Saat form dikirim, aplikasi akan membuat URL:

```text
https://wa.me/6283895775553?text={pesan}
```

Pesan diproses menggunakan `encodeURIComponent()` sebelum dibuka.

## Format Pesan WhatsApp

```text
━━━━━━━━━━━━━━━━━━
PEMESANAN JASA AC
━━━━━━━━━━━━━━━━━━

Nama Pelanggan:
{nama}

Jenis Layanan:
{layanan}

Tipe AC:
{tipeAc}

Merk AC:
{merkAc}

Alamat:
{alamat}

━━━━━━━━━━━━━━━━━━
Terima kasih telah menghubungi layanan AC kami.
━━━━━━━━━━━━━━━━━━
```

## Mengubah Data Dropdown

Jenis layanan:

```text
src/data/services.js
```

Tipe AC:

```text
src/data/acTypes.js
```

Merk AC:

```text
src/data/brands.js
```

## Mengubah Nama Brand

Nama brand utama berada di:

```text
src/components/Header.jsx
```

Teks footer berada di:

```text
src/components/Footer.jsx
```

## Validasi Form

Aturan validasi berada di:

```text
src/utils/validation.js
```

Field yang divalidasi:

- Nama pelanggan wajib diisi
- Jenis layanan wajib dipilih
- Tipe AC wajib dipilih
- Merk AC wajib dipilih
- Alamat wajib diisi

## Dark Mode

Dark mode diatur dari:

```text
src/App.jsx
```

Preferensi tema disimpan ke `localStorage` dengan key:

```text
ac-service-theme
```

## Catatan Pengembangan

- Edit file di folder `src/`, bukan langsung di folder `dist/`.
- Folder `dist/` adalah hasil build otomatis dari Vite.
- Setelah mengubah source code, jalankan ulang `npm run build` jika ingin memperbarui hasil production.

## Pembuat

Dibuat oleh Ilhamsupriadi.
