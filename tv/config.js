// Pengaturan layar TV Masjid Arrahman.
// db           : Database URL Firebase (salin dari menu "Layar TV" di aplikasi kas)
// lat/lng      : koordinat masjid (bawaan: Cimahi). Biarkan bila tidak tahu.
// latarMenit   : latar berganti setiap berapa menit
// gambarBawaan : true = gambar bawaan (Ka'bah, masjid, Al-Qur'an, dll.) ikut ditampilkan
//                false = hanya foto dari folder tv/latar/
// Foto sendiri : upload ke folder tv/latar/ dengan nama 1.jpg, 2.jpg, 3.jpg, ... (berurutan)
window.KAS_TV = {
  window.KAS_TV={db:'https://ar-rahman-dewasutratex-default-rtdb.asia-southeast1.firebasedatabase.app'};
  lat: -6.8722,
  lng: 107.5425,
  latarMenit: 5,
  gambarBawaan: true
};
