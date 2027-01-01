# Pustaka lingkungan Rickclips Studio

Semua proyek yang dibuat dengan Rickclips Studio 1.15.0 memuat pustaka ini. Pilih bagian yang mendukung cerita sebelum membuat objek baru. Modul, tekstur dan model berada di dalam proyek. Lokasi folder dapat berpindah tanpa bergantung pada proyek asal.

![Teras dengan dua pot dan kotak bunga](previews/porch.jpg)

## Memakai satu objek

Impor dari `story.js` di akar proyek. Letakkan panggilan `place` di dalam `build(wide)` setelah membuat `room` dan `cast`. Pembuat film memuat tekstur sebelum membangun adegan ketika modul ini diimpor. Gunakan impor statis.

```js
import { place } from './environment/index.js'

// Di dalam build(wide)
const pot = place(room, 'hosta', { at: [1.1, 0, 0.61], seed: 317 })
const tree = place(room, 'maple', { at: [-4.7, 0, 1.9], scale: 0.9 })
place(room, 'boxwood', { at: [-2.6, 0, 1.1], yaw: Math.PI / 12 })
const bus = place(cast, 'bus', { at: [0, -0.11, 6.6] })

// Di dalam pose(t, i), gunakan waktu absolut dalam detik
bus.move(t, -19 + 4.5 * t)
```

Setiap panggilan mengembalikan grup Three.js dengan transformasi sendiri. `at` adalah [X, Y, Z] dalam meter, `yaw` dalam radian terhadap Y, `scale` positif, `variant` bilangan bulat mulai nol dan `seed` bilangan bulat. Kendaraan bergerak searah sumbu X lokal. Argumen kedua `move` adalah jarak lokal. Gunakan `room` untuk bagian statis dan `cast` untuk bagian yang bergerak. Tempatkan objek sebelum menyiapkan pencahayaan akhir lokasi. Objek tunggal mengikuti kamera dan suasana cerita.

## Memakai satu blok lengkap

```js
import * as T from 'three'
import { mapleAvenue, place } from './environment/index.js'

// Di dalam build(wide), menggantikan pembuat latar contoh
const room = new T.Scene()
const cast = new T.Scene()
const city = mapleAvenue(room, cast)
const car = place(cast, 'car', { at: [1.2, -0.11, 9.1], variant: 2 })
```

Gunakan dua Scene kosong. Panggil `mapleAvenue` sekali. Preset sudah mengatur lampu, langit, bayangan serta dua bidang pantulan. Pertahankan posisi blok pada asal koordinat agar genangan tepat di permukaan. Tambahkan pemeran, pergerakan, kamera, properti dan kontak adegan dalam `story.js`. Untuk contoh Potato lama, berkas cerita adalah `king/stage.js` dan jalur impornya `../environment/index.js`.

| Acuan | Posisi dunia [X, Y, Z] |
|---|---|
| Teras rumah utama | [0, 0, 0.6] |
| Pot kanan | [1.126, 0, 0.59] |
| Pohon dekat rumah | [−3.3, 0, 1.1] |
| Halte kaca | [4.25, 0, 1.06] |
| Lajur kendaraan | [0, −0.11, 6.6] |

Untuk tampilan seluruh teras, mulai dengan kamera di [1.81, 1.563, 4.87] menghadap [0.03, 1.268, 0.35]. Sesuaikan bidang pandang untuk 9:16 atau 16:9. Periksa jarak terhadap benda nyata dan tambahkan objek besar ke pemeriksaan kontak serta penghalang kamera di cerita.

## Katalog

| Jenis | Nama untuk place | Pilihan |
|---|---|---|
| Tanaman | `maple`, `hosta`, `porch-pots`, `window-flowers`, `boxwood` | Seed mengatur bentuk pohon dan tanaman tunggal. Dua pot menggunakan jarak pintu rumah utama. |
| Bangunan | `house-317`, `townhouse`, `shop`, `skyline`, `fire-escape` | `house-317` sudah memiliki pot dan bunga jendela. Gunakan variant untuk mengubah tampilan rumah deret dan toko. |
| Tata jalan | `road`, `sidewalks`, `streetscape` | Tiga kelompok sesuai tata letak Maple Avenue dengan asal pada pintu rumah. |
| Perlengkapan | `hydrant`, `streetlight`, `utility-pole`, `bin` | Tempat sampah hijau atau biru. Tiang listrik menyertakan kabel sepanjang 12,37 meter. |
| Angkutan | `bus-stop`, `bus-sign`, `route-map` | Halte mencakup bangku dan peta. |
| Kendaraan | `car`, `bus`, `truck` | Mobil varian 2 adalah taksi dan 4 adalah van. Gunakan crowded untuk bus zombi atau brand untuk nama operator truk. |

Lihat [jalan](previews/avenue.jpg), [halte](previews/stop.jpg), [aspal](previews/road.jpg), [pot](previews/planter.jpg), [urat daun](previews/sprouts.jpg), [kotak bunga](previews/flowers.jpg) dan [pantulan](previews/rain.jpg). Gambar ini berasal dari produksi acuan. Sudut dan hasil akhir dipengaruhi kamera tiap episode.

## Bahan dan efek

- `surface` menyediakan `road`, `timber`, `brick`, `cement`, `tiles` dan `stucco`. Contoh pemakaian adalah `surface('brick', 0xffdfc0, 3, 2, 0.9)`. Gunakan [model GLB](models/README.md) untuk pemakaian lintas aplikasi. Ekspor `models` memuat URL lokal `hosta`, `boxwood` dan `window-flowers`.
- Preset menggabungkan noise prosedural, AO dari tekstur dan SSAO 14 sampel, bayangan matahari, pendekatan subsurface scattering untuk daun dan kulit, pantulan planar, Fresnel, ACES Filmic dan PBR. Render memilih bidang pantulan menurut arah kamera. Biaya pemuatan tekstur dibayar hanya oleh cerita yang mengimpor pustaka.
- Untuk adegan kebakaran gunakan `const moveFire = effects(cast, {blastAt: 12})` di dalam `build` dan `moveFire(t)` di dalam `pose`. Titik api default mengikuti peta blok, ledakan berada di [−3.74, −0.075, 9.114]. Pilihan `fires` memakai daftar [X, Z, Y, skala]. Api dan zombi hanya muncul jika dipilih.
- Di luar pembuat film Rickclips, panggil `await preload()` sebelum membangun objek, aktifkan shadowMap dan gunakan fungsi hasil `environmentPass(renderer, room, cast, camera, width, height)` untuk setiap frame Maple Avenue. Panggil `dispose()` pada fungsi itu saat menutup adegan. Gunakan server HTTP yang mendukung modul ES dan pemetaan impor Three.js seperti pada `index.html`.

## Pemeriksaan

Jalankan `npm run environment:list` untuk melihat nama aset dan `npm run environment:test` untuk memeriksa berkas lokal, geometri, posisi, kedua rasio layar, efek dan rute pemuatan tekstur. Uji ini berjalan di Node tanpa menghasilkan gambar. Ikuti [panduan produksi](../CREW.md) untuk pemeriksaan visual. Lihat [sumber bahan](CREDITS.md).
