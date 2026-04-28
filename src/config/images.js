// ============================================================
//  PANDUAN GANTI GAMBAR
// ============================================================
//  1. Taruh file gambar ke folder: src/image/
//  2. Import di sini, contoh:
//       import namaGambar from '../image/nama-file.jpg'
//  3. Ganti nilai di bawah sesuai kebutuhan
// ============================================================

import damarBg from '../image/damar.png';

export const images = {
  // Gambar latar belakang Hero (halaman utama)
  hero: damarBg,

  // Gambar di section About — ganti: import aboutImg dari src/image/ lalu tulis: about: aboutImg
  about: damarBg,

  // Gambar di section Sustainability — ganti sama seperti about
  sustainability: damarBg,
};

// Gambar produk diatur di: src/i18n/translations.js (bagian atas file, import img1–img4)
