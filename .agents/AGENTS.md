# Project UI/UX Standards (Subtle Wireframe Aesthetic)

## 1. Subtle, Clean, and Minimalist Wireframes
- **Borders**: Gunakan ketebalan border maksimal **1px** (tipis) untuk semua komponen tiruan (*mock UI*) atau elemen kerangka. Jangan gunakan 2px kecuali untuk elemen penekanan khusus. (Contoh: `1px solid #e2e8f0` atau `1px solid #cbd5e1`).
- **Garis Penghubung (SVG Lines)**: Gunakan garis putus-putus yang halus (`strokeDasharray="4 4"`) dengan ketebalan proporsional, serta beri warna netral yang elegan (seperti `#94a3b8`).
- **Gaya Komponen**: Hindari *box-shadow* atau gaya berat (*heavy styles*) yang mendistraksi pada elemen *wireframe*. Prioritaskan tampilan yang datar (*flat*), menggunakan warna latar yang sangat lembut (misal: `#f8fafc`, `#ffffff`).

## 2. Tata Letak (Layouting) Presisi
- **Jarak (Spacing)**: Jaga kerapatan komponen (seperti antara judul dan infografis) seoptimal mungkin. Jangan segan menggunakan *margin* negatif (contoh: `marginBottom: '-24px'`) jika diperlukan untuk menutupi ruang *padding* tersembunyi.
- **Centering (Pemusatan)**: Saat memusatkan elemen teks utama, hindari gangguan lebar elemen di sampingnya (seperti tombol). Gunakan struktur kontainer flex (`justifyContent: 'center'`) dan berikan `position: 'absolute'` pada elemen penyerta di kanannya (dengan `left: '100%'`) agar titik pusat layar benar-benar simetris mutlak.

## 3. Komponen Interaktif
- **Tombol Aksi**: Tombol yang mengubah status (*state*) harus memberikan umpan balik visual instan. Saat status aktif, gunakan warna kontras tinggi yang fungsional (misal: merah `#ef4444` untuk fungsi menyembunyikan), dan biru modern (`#0ea5e9`) untuk status normal.
- Tombol harus terkesan menyatu dengan area deskripsi, jangan biarkan mengambang jauh sendirian di tengah layar kosong.
