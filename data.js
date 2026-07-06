const PRODUCTS = [
  {
    id: "blush-rose-bouquet",
    name: "Blush Rose Bouquet",
    category: "Mawar",
    occasion: "Romantis",
    price: 350000,
    salePrice: 325000,
    image: "assets/img/products/blush-rose-bouquet.jpg",
    featured: true,
    stock: 12,
    size: "Medium",
    flowers: "Mawar soft pink, foliage sage, wrapping cream",
    description: "Buket mawar soft pink yang lembut untuk ulang tahun, anniversary, atau hadiah romantis dengan kesan premium.",
    care: "Simpan di tempat sejuk, ganti air setiap hari, dan potong ujung batang secara miring."
  },
  {
    id: "white-lily-grace",
    name: "White Lily Grace",
    category: "Lily",
    occasion: "Elegan",
    price: 420000,
    salePrice: null,
    image: "assets/img/products/white-lily-grace.jpg",
    featured: true,
    stock: 8,
    size: "Large",
    flowers: "Lily putih, mawar putih, daun eucalyptus",
    description: "Rangkaian lily putih berkarakter anggun untuk momen formal, ucapan terima kasih, atau dekorasi ruang.",
    care: "Jauhkan dari matahari langsung dan bersihkan serbuk sari lily agar bunga tetap rapi."
  },
  {
    id: "sunny-sunflower-joy",
    name: "Sunny Sunflower Joy",
    category: "Sunflower",
    occasion: "Ulang Tahun",
    price: 280000,
    salePrice: null,
    image: "assets/img/products/sunny-sunflower-joy.jpg",
    featured: false,
    stock: 10,
    size: "Medium",
    flowers: "Sunflower, solidago, baby's breath",
    description: "Buket sunflower cerah untuk menyampaikan semangat, ucapan selamat, dan energi positif.",
    care: "Letakkan di vas tinggi dan tambahkan air bersih secukupnya agar batang tetap kuat."
  },
  {
    id: "tulip-pastel-charm",
    name: "Tulip Pastel Charm",
    category: "Tulip",
    occasion: "Hadiah",
    price: 390000,
    salePrice: 365000,
    image: "assets/img/products/tulip-pastel-charm.jpg",
    featured: true,
    stock: 6,
    size: "Medium",
    flowers: "Tulip pastel, baby's breath, wrapping soft pink",
    description: "Buket tulip pastel dengan tampilan manis, modern, dan cocok untuk hadiah personal yang berkesan.",
    care: "Tulip akan mengikuti arah cahaya, putar vas secara berkala untuk menjaga bentuk rangkaian."
  },
  {
    id: "babys-breath-cloud",
    name: "Baby's Breath Cloud",
    category: "Baby's Breath",
    occasion: "Minimalis",
    price: 250000,
    salePrice: null,
    image: "assets/img/products/babys-breath-cloud.jpg",
    featured: false,
    stock: 15,
    size: "Small",
    flowers: "Baby's breath putih, wrapping cream",
    description: "Buket baby's breath minimalis yang ringan, lembut, dan cocok untuk hadiah sederhana namun tetap elegan.",
    care: "Bisa dikeringkan secara natural dengan menggantung buket terbalik di area teduh."
  },
  {
    id: "hydrangea-bloom-box",
    name: "Hydrangea Bloom Box",
    category: "Hydrangea",
    occasion: "Eksklusif",
    price: 450000,
    salePrice: null,
    image: "assets/img/products/hydrangea-bloom-box.jpg",
    featured: true,
    stock: 5,
    size: "Box",
    flowers: "Hydrangea, mawar, foliage lembut",
    description: "Flower box hydrangea dengan karakter mewah untuk hadiah eksklusif dan perayaan spesial.",
    care: "Tambahkan sedikit air ke floral foam setiap hari agar rangkaian tetap segar."
  },
  {
    id: "garden-mixed-bouquet",
    name: "Garden Mixed Bouquet",
    category: "Mixed Bouquet",
    occasion: "Serbaguna",
    price: 375000,
    salePrice: null,
    image: "assets/img/products/garden-mixed-bouquet.jpg",
    featured: false,
    stock: 9,
    size: "Large",
    flowers: "Mawar, tulip, baby's breath, foliage",
    description: "Kombinasi bunga segar bernuansa soft pink dan cream untuk berbagai momen bahagia.",
    care: "Buka wrapping setelah diterima jika ingin dipindahkan ke vas dan ganti air secara rutin."
  },
  {
    id: "wedding-serenity-bouquet",
    name: "Wedding Serenity Bouquet",
    category: "Wedding Bouquet",
    occasion: "Pernikahan",
    price: 650000,
    salePrice: null,
    image: "assets/img/products/wedding-serenity-bouquet.jpg",
    featured: true,
    stock: 4,
    size: "Premium",
    flowers: "Mawar putih, lily, hydrangea, eucalyptus",
    description: "Buket pernikahan elegan bernuansa putih dan sage untuk tampilan yang timeless dan refined.",
    care: "Simpan di ruangan sejuk sebelum acara dan hindari area panas agar bentuk tetap prima."
  }
];

const TESTIMONIALS = [
  { name: "Alya Prameswari", product: "Blush Rose Bouquet", rating: 5, message: "Buketnya cantik sekali, warnanya lembut dan sampai tepat waktu. Packaging terasa premium." },
  { name: "Nadia Kirana", product: "Tulip Pastel Charm", rating: 5, message: "Foto produk sesuai dengan aslinya. Proses pesannya mudah dan adminnya responsif." },
  { name: "Dimas R.", product: "Wedding Serenity Bouquet", rating: 5, message: "Dipakai untuk lamaran keluarga. Rangkaiannya elegan dan semua orang suka." }
];

const ORDERS = [
  { id: "FB-1024", customer: "Alya Prameswari", total: 325000, status: "Dibayar", date: "2026-07-04" },
  { id: "FB-1025", customer: "Nadia Kirana", total: 365000, status: "Diproses", date: "2026-07-05" },
  { id: "FB-1026", customer: "Dimas R.", total: 650000, status: "Menunggu pembayaran", date: "2026-07-06" }
];
