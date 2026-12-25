# Penyutradaraan otomatis · Rickclips Studio 1.14.0

Gunakan [empat frame Antikythera V2](ACUAN.jpg) bersama acuan Comet V3 pada setiap produksi. Sesuaikan isi dengan VO dan permintaan terbaru. Pertahankan identitas yang telah disetujui. Pada cerita baru, pilih aktivitas, profesi, alat dan tempat yang sesuai dengan zaman serta situasi. Seluruh contoh waktu, nama, lokasi dan gerakan harus diganti mengikuti cerita.

## Sebelum menulis animasi

1. Dengarkan VO. Untuk setiap perubahan makna catat waktu, tujuan tokoh, apa yang ia lihat, aksi fisik, kontak, akibat pada benda dan keputusan berikutnya. Pilih pembuka yang langsung menunjukkan sebuah pekerjaan atau masalah.
2. Susun adegan agar bisa dimengerti saat suara dan teks dimatikan. Contoh urutan pada acuan adalah melirik guru, mendekat, menahan pinggir meja, membuka pengunci, memeriksa jarum, menguji prediksi lalu mundur terkejut. Terapkan urutan sebab dan akibat ini dengan tindakan yang relevan.
3. Untuk setiap gagasan abstrak, cari benda yang biasa disentuh orang dan mengalami proses yang sepadan. Pilih besaran yang tetap, apa yang diubah dan akibat yang dapat dilihat. Jika aktivitas utamanya sendiri menjelaskan konsep, gunakan aktivitas itu secara langsung. Jaga fakta, konteks dan tempo VO.

## Akting dan kamera

- Arah mata mendahului kepala sekitar 2–4 frame. Geser tumpuan atau putar bahu, baru gerakkan tangan. Berikan kesempatan melihat kontak, respons benda, perubahan ekspresi dan pemulihan. Variasikan durasi sesuai berat benda dan urgensi tindakan. Tokoh yang duduk dapat mencondongkan badan atau meraih sesuatu.
- Gunakan tangan yang berlabuh pada koordinat objek. Periksa engsel, jangkauan, pijakan, pegangan, baju dan alat selama gerak. Hindari tangan meleset, lengan menembus alat, kaki meluncur dan gerak berulang tanpa tujuan. Gunakan gerak kamera untuk mengikuti perhatian tokoh.
- Saat ada kejutan, perlihatkan wajah dan penyebabnya bersamaan. Sisipkan detail mekanisme setelah hubungannya jelas. Kembali ke keputusan tokoh. Setiap figuran punya tujuan sendiri. Jaga agar kepala atau tangan figuran tidak bertumpuk dengan alat utama.

## Semua lokasi

- Rancang latar dekat, ruang kerja dan latar jauh dengan paralaks, ukuran serta jalur berjalan yang konsisten. Periksa pula lintasan antarset, analogi, latar malam dan penutup.
- Gunakan tekstur foto atau material fisik bertekstur yang sesuai, pantulan, sambungan, keausan di tempat yang masuk akal, bayangan kontak dan cahaya dari sumber yang terlihat atau dapat dijelaskan. Tampilkan fungsi tempat melalui jejak aktivitas seperti alat tersusun, kain terlipat, bekas pakai atau orang bekerja. Pertahankan bentuk kartun tokoh.
- Gunakan pencahayaan langit untuk eksterior, cahaya jendela atau lampu setempat untuk interior. Variasikan bukaan, material dan cahaya malam. Ganti balok kosong, deretan jendela identik dan dekorasi melayang sebelum produksi. Untuk ilustrasi ilmiah, gunakan bukti visual yang relevan dan jelaskan bila skala diperbesar.

## Pengujian setiap proyek

Proyek produksi membawa `visualStandard` di `project.json`. Tulis ulang `visualPlan` di `story.js` sesuai VO dan hubungkan ke objek asli dari `build().subjects`. Contoh lengkap terdapat di `story.js` hasil pembuatan proyek.

| Bagian | Isi dan pemeriksaan |
| --- | --- |
| `locations` | Daftarkan setiap lokasi dan perubahan kondisi cahaya dengan `name, at, detail`. Gunakan detik ketika lokasi sudah terlihat. Di runner, pemeriksaan bahan dilakukan setelah aset dimuat. |
| `actions` | Buat satu rentang untuk setiap reaksi penting dengan `from, to, event, actor, prop, contact`. Pilih interval dari awal aksi sampai perubahan ekspresi. Pisahkan close-up khusus benda. |
| `subjects` | Kaitkan nama tokoh dengan hasil `person()` dan nama benda dengan node Three.js di bagian yang bergerak. Untuk kontak, laporkan `report('hand', label, toleransi - jarak)` selama tangan menyentuh sasaran di `contacts()`. Gunakan label yang sama di `contact`. |
| `analogy` | Daftarkan `from, to, actors, objects, activity, fixed, changed, outcome, returnAt, returnTo, consequence`. Cantumkan label kontak tangan pada `contacts` jika tokoh menyentuh alat. Kedua objek bisa berupa pembanding atau benda penyebab dan benda yang terdampak. Catat saat kembali ke akibat pada cerita utama. |
| `compare()` | Untuk perbandingan terukur, kembalikan pasangan angka `fixed, changed, outcome` dari pose sebenarnya saat `to`. Ganti rumus sesuai mekanisme. Untuk analogi kualitatif gunakan perubahan objek, ekspresi dan pemeriksaan gambar tanpa menambahkan angka buatan. |

Pada acuan, dua pedagang menggerakkan pegangan pintu sepanjang busur yang sama. Jarak pegangan ke engsel berbeda. Sudut bukaan pun berbeda. Pengujian menghitung panjang busur dari sudut dan radius aktual. Pilih contoh lain sesuai konsep, misalnya membawa baki saat berbelok untuk menjelaskan inersia.

Jalankan `npm run doctor`, `npm test` dan baca `renders/direction.json`. Untuk skala standar person, batas awal tiap rentang adalah perubahan posisi atau rotasi tubuh lebih dari 0,04 satuan atau radian, rotasi kepala relatif lebih dari 0,045 radian, perpindahan tangan lokal lebih dari 0,09 satuan, perubahan benda lebih dari 0,01 satuan atau radian, dan minimal dua ekspresi terlihat. Pusat wajah yang menghadap kamera dan benda utama harus berada bersama dalam bingkai sedikitnya 80% rentang. Bidik seluruh reaksi penting. Sesuaikan rentang terhadap VO. Perbaiki pose atau kamera bila pengujian gagal.

Jalankan **Review frames** di GitHub Actions tanpa parameter waktu untuk pemeriksaan lengkap. Sampel meliputi lokasi, awal, tengah, akhir, sisi transisi aksi dan kembalinya fokus setelah analogi. Lihat urutannya berdampingan pada ukuran ponsel dengan acuan. Pengukuran pusat objek tidak mendeteksi seluruh penghalang, proporsi, makna, pencahayaan atau kualitas akting. Pastikan wajah, tangan, titik sentuh dan akibat benar-benar terbaca, material tampak wajar dan analogi bisa dipahami tanpa suara. Perbaiki dan pratinjau ulang bagian lemah sebelum render penuh. Setelah delapan bagian selesai, periksa tujuh sambungan, laporan latar, kata terakhir dan audio akhir.
