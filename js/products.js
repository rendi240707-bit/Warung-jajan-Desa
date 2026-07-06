

const PRODUCTS = [
  {
    id: "Pangsit",
    name: "Pangsit",
    cat: "pangsit",
    catClass: "cat-Pangsit",
    price: 23000,
    img: "assets/img/pangsit.jpg",
    desa: "Desa KotaTanah",
    rating: 4.8,
    ulasan: 127,
    desc: "Keripik singkong renyah dengan bumbu rahasia turun-temurun, digoreng garing sempurna dari singkong pilihan."
  },
  {
    id: "Donat-Kering-Coklat",
    name: "donat Kering",
    cat: "Donat kering",
    catClass: "cat-donatkerung",
    price: 21000,
    img: "donatker.jpg",
    desa: "Desa KotaTanah",
    rating: 4.7,
    ulasan: 94,
    desc: "Keripik singkong berbalut sambal balado pedas gurih, favorit para pecinta rasa pedas."
  },
  {
    id: "Ritak",
    name: "Ritak Renyah",
    cat: "Ritak",
    catClass: "cat-ritak",
    price: 20000,
    img: "assets/img/ritak.jpg",
    desa: "Desa KotaTanah",
    rating: 4.7,
    ulasan: 89,
    desc: "Rempeyek kacang tanah renyah gurih, dibuat dengan resep tradisional. Cocok jadi camilan atau pelengkap nasi."
  },
  {
    id: "kacang-Sembunyi",
    name: "Kacang Sembunyi",
    cat: "Kacang Sembunyi",
    catClass: "cat-kacangsembunyi",
    price: 18000,
    img: "kacangsembunyi.jpg",
    desa: "Desa KotaTanah",
    rating: 4.6,
    ulasan: 98,
    desc: "Kerupuk udang asli dengan kandungan udang melimpah, renyah dan gurih untuk lauk maupun camilan."
  },
  {
    id: "Untir-Untir",
    name: "Untir Untir Manis",
    cat: "Kue Basah",
    catClass: "cat-UntirUtir",
    price: 25000,
    img: "assets/img/untiruntir.jpg",
    desa: "Desa Sejahtera",
    rating: 4.9,
    ulasan: 156,
    desc: "Paket klepon, onde-onde, dan lemper segar. Dibuat baru setiap hari dengan bahan berkualitas."
  },
  {
    id: "kue-kering",
    name: "Kue Kering ",
    cat: "Kue Kering",
    catClass: "cat-kuekering",
    price: 5000,
    emoji: "🍪",
    desa: "Desa KotaTanah",
    rating: 4.8,
    ulasan: 73,
    desc: "Aneka kue kering nastar, putri salju, dan kastengel. Sempurna untuk oleh-oleh atau sajian tamu."
  },
  {
    id: "Roti-Bolu",
    name: "Bolu",
    cat: "Kue Basah",
    catClass: "cat-Kuebasah",
    price: 35000,
    emoji: "🍘",
    desa: "Desa KotaTanah",
    rating: 4.5,
    ulasan: 41,
    desc: "Opak singkong tipis dan renyah dengan rasa manis gurih khas kampung, dipanggang tradisional."
  },
  {
    id: "Keripik-Singkong",
    name: "keripik singkong",
    cat: "Pangsit",
    catClass: "cat-pangsit",
    price: 20000,
    img: "keripik.img",
    desa: "Desa Makmur Jaya",
    rating: 4.6,
    ulasan: 52,
    desc: "Emping melinjo asli tanpa bahan pengawet, diolah langsung oleh warga dengan rasa gurih alami."
  }
];

function formatRupiah(num){
  return "Rp " + num.toLocaleString("id-ID");
}
