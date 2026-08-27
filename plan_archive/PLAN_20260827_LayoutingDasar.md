# Papan Kerja - Gelombang 1.5 (Perbaikan Layouting Dasar)

## Status: Dalam Pengerjaan

### Daftar Tugas:
- [x] Perbaikan Lebar Sidebar menjadi 160px di semua komponen.
- [x] Resolusi *Syntax Error* pada `GridLesson.jsx` yang muncul akibat unbalanced tags (menggunakan Python script khusus yang menjamin keseimbangan AST/Tag).
- [x] Penyeragaman proporsi Mock Footer (tinggi 64px) dan penyesuaian tata letaknya di `BreadcrumbLesson`, `ContainerLesson`, dan `GridLesson` agar persis menempel pada tepi bawah layar.
- [x] Perbaikan *Overflow* (Scroll): Mengganti `overflow: hidden`/`visible` menjadi `overflowY: auto` pada kontainer konten utama agar halaman bisa di-*scroll* dengan baik saat konten lebih panjang dari layar.
- [x] Perbaikan *Clipping* & *Event Bubbling* (Fokus Interaktif): Menambahkan `paddingTop` pada wadah *scroll* agar *tooltip/label* komponen (seperti label biru di Grid) tidak terpotong tepi layar atas, dan mengganti *event* `onMouseEnter/Leave` menjadi `onMouseOver/Out` dengan `stopPropagation()` agar batas fokus transisi (hover) antara komponen anak ke induk tidak terputus.

### Waiting for User Approval
*(Menunggu persetujuan).*


