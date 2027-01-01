# Taman depan rumah Nate Walker

Tiga model GLB ini dibuat dalam meter. Masing-masing dapat diletakkan sendiri dengan Three.js GLTFLoader. Titik bagian bawah berada di Y = 0. Sumbu Y mengarah ke atas dan sisi muka menghadap +Z.

| Model | Isi |
| --- | --- |
| Hosta.glb | Pot terakota, tatakan, tanah, butiran perlit, serpihan kayu, tangkai, 26 daun hosta, dan tetesan air. |
| Window-Flowers.glb | Kotak bunga kayu dengan penjepit, bunga warna koral dan krem, kuncup, serta sulur. |
| Boxwood.glb | Satu ruas semak dengan batang kecil dan pembatas beton. |

## Pemakaian

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
const pot = (await new GLTFLoader().loadAsync('./models/Hosta.glb')).scene
pot.position.set(1.126, 0, 0.59)
pot.traverse(o => {
  if (o.isMesh && !o.material.transparent) {
    o.castShadow = true
    o.receiveShadow = true
  }
})
scene.add(pot)
```

Peta material tersimpan di GLB. Aktifkan pencahayaan sekitar serta bayangan dari matahari di aplikasi tujuan. Penampilan gambar contoh juga dipengaruhi oleh simulasi hamburan cahaya pada daun, Fresnel, SSAO, pantulan planar dan ACES Filmic pada proyek Three.js. File GLB menyimpan model dan material PBR. Efek yang bergantung pada kamera dan kondisi lingkungan dijalankan oleh kode adegan.

Angka pada checks.json berasal dari proses impor ulang setiap GLB di Three.js. Ukuran berurutan mengikuti sumbu X, Y dan Z dalam meter. Tekstur kayu dan beton berasal dari [Wood Table Worn](https://polyhaven.com/a/wood_table_worn) dan [Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004) milik Poly Haven, tersedia dengan [lisensi CC0](https://polyhaven.com/license).
