# Rickclips Studio 1.14.0 · Standar Comet V3 dan Antikythera V2

Terapkan standar ini pada setiap cerita baru. Pertahankan identitas tokoh yang sudah disetujui saat merevisi. Pilih lokasi, benda, gestur dan bunyi sesuai narasi. Baca [arahan gerak dan analogi](ARAHAN.md), lihat [acuan](ACUAN.jpg) dan rancang tindakan baru sesuai VO. Setiap lokasi termasuk lintasan, malam dan bagian analogi mendapat pemeriksaan yang sama.

## Sebelum membuat adegan

- Jadikan waktu suara narator sebagai acuan. Catat ucapan, keputusan, aksi, titik sentuh, perubahan pada benda, reaksi dan arah kamera. Buka dengan tindakan yang mudah dikenali. Perlihatkan mekanisme melalui peristiwa sehari-hari. Kembalikan kamera ke akibat yang dialami tokoh.
- Pilih acuan visual Comet V3 di plugin. Bandingkan tampilan jauh, detail permukaan, ekspresi dan keterbacaan takarir di layar ponsel. Gunakan acuan tambahan pengguna bila tersedia.
- Ganti set, kostum, aksesori, semua waktu, `shots`, properti, indikator dan trek audio contoh. Pertahankan satu dunia, satu kamera perspektif, 30 fps, dan waktu absolut untuk delapan bagian.

## Dunia, tokoh dan kamera

1. Bangun objek dekat, ruang aksi, dan latar jauh dengan skala serta paralaks yang konsisten. Untuk eksterior, gunakan langit HDR, variasi vegetasi, kontur lahan dan kabut jarak. Untuk interior, beri struktur, sumber cahaya dan detail sesuai fungsi ruangan. Bedakan cat, logam, kaca, kayu, tanah dan aspal lewat tekstur, pantulan, tepi, sambungan, bekas pakai serta bayangan kontak.
2. Di `story.js` gunakan `preload()` untuk menunggu semua aset. Contoh bawaan memakai `agoraAssets=true` dan `studio/agora-assets.mjs` untuk bahan Poly Haven serta peta NASA. Contoh Comet memakai `parkAssets=true` untuk mengambil empat aset CC0 terverifikasi di runner. Ganti pemuat dan hapus penanda ini bila dunianya berubah. Gunakan `staticSun=true` hanya untuk lampu Sunlight dan pembentuk bayangan latar yang diam. Pastikan latar `room` tetap terlihat ketika `cast` digambar dengan warna transparan dan kedalaman dipertahankan. Jaga wajah dan benda utama tetap tajam.
3. Pakai `person`, wajah putih dengan garis hitam tegas, mata dan mulut terbaca, baju minim kilap dan anggota tubuh lentur. Bedakan peran melalui siluet dan pakaian. Arahkan mata, kepala, badan, tangan, lalu tahan reaksi. Pakai `flush` dan `steam(head,start)` untuk puncak emosi yang sesuai. Pulihkan warna dan pose setelahnya. Hindari efek yang sama pada setiap reaksi.
4. Dekati sasaran lewat ruang yang benar-benar dilalui. Ikuti benda yang bergerak dan perlihatkan akibatnya tanpa potongan atau kilatan penutup. Daftarkan pasangan tangan, alat, pakaian, kendaraan dan penghalang dalam `build().contacts`. Isi `cameraObstacles` dengan `{name,center:[x,y,z],size:[w,h,d],margin,targetWindows:[[awal,akhir]]}`. Gunakan koordinat dunia dan waktu detik. Periksa lintasan kamera setiap frame dan garis pandang ke titik fokus selama interval pilihan.
5. Susun `captions` sebanyak satu atau dua kata per tampilan dengan waktu ucapan asli, termasuk jeda kosong. Pembagian otomatis frasa panjang memperkirakan waktu. Koreksi terhadap VO. Gunakan teks putih tebal bertepi hitam. Atur `captionY(t,wide)` agar wajah, titik sentuh dan alat selalu terbaca. Periksa SRT dan gambar di tiap format.
6. Pisahkan suasana lokasi, mesin, roda, gesekan, percepatan, deselerasi, benturan dan rem sesuai sumber. Sesuaikan posisi stereo, kecepatan, intensitas dan jarak dengan kamera. Ganti atau hapus `sfxStem` dan folder `sounds` contoh sebelum berpindah cerita. Trek efek tersinkron khusus episode dapat dipasang lewat `sfxStem={file:'sounds/aksi.flac',gain:1,seconds:duration}`. Jaga rekaman pribadi di `media`. Periksa narasi pada volume ponsel.

## Pemeriksaan sebelum penyerahan

- Jalankan `npm run doctor` dan `npm test`. Perbaiki konflik yang dilaporkan. Pengujian otomatis hanya mencakup pasangan dan penghalang yang didaftarkan.
- Tinjau `renders/direction.json` bersama `contacts.json`. Perbaiki semua kegagalan.
- Tentukan `reviewTimes` untuk tampilan jauh, kontak, perubahan laju, ekspresi, transisi dan akhir. Jalankan **Review frames** di GitHub Actions. Bandingkan dengan acuan dan perbaiki sebelum produksi penuh.
- Render melalui **Rickclips Studio** di GitHub Actions. Periksa tujuh sambungan, gambar paling terang, paling netral dan perubahan terbesar pada `renders/*-review.json` dan `*-background-*.jpg`. Tinjau peringatan area putih di atas 80% dengan melihat adegan aslinya. Cek gerak dan kata terakhir setelah menggabungkan VO. Simpan versi yang sudah disetujui.
