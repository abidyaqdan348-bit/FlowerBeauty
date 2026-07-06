const formatCurrency = (value) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
const getProduct = (id) => PRODUCTS.find((product) => product.id === id);
const cartKey = "flowerbeauty_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, quantity = 1) {
  const product = getProduct(id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({ id, quantity });
  saveCart(cart);
  showToast(`${product.name} ditambahkan ke keranjang.`);
}

function updateCartItem(id, quantity) {
  const cart = getCart().map((item) => item.id === id ? { ...item, quantity } : item).filter((item) => item.quantity > 0);
  saveCart(cart);
  renderCartPage();
}

function removeCartItem(id) {
  saveCart(getCart().filter((item) => item.id !== id));
  renderCartPage();
}

function getCartDetails() {
  return getCart().map((item) => ({ ...getProduct(item.id), quantity: item.quantity })).filter((item) => item.id);
}

function getCartTotal() {
  return getCartDetails().reduce((sum, item) => sum + (item.salePrice || item.price) * item.quantity, 0);
}

function updateCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
  });
}

function showToast(message) {
  const toast = document.querySelector("#liveToast");
  if (!toast || !window.bootstrap) return;
  toast.querySelector(".toast-body").textContent = message;
  new bootstrap.Toast(toast).show();
}

function initLayout(activePage = "") {
  const nav = document.querySelector("#site-nav");
  const footer = document.querySelector("#site-footer");
  if (nav) {
    const links = [
      ["index.html", "Home", "home"],
      ["katalog.html", "Katalog", "katalog"],
      ["keranjang.html", "Keranjang", "keranjang"],
      ["checkout.html", "Checkout", "checkout"],
      ["login.html", "Login", "login"],
      ["admin.html", "Admin", "admin"],
      ["kontak.html", "Kontak", "kontak"]
    ];
    nav.innerHTML = `
      <nav class="navbar navbar-expand-lg sticky-top">
        <div class="container">
          <a class="navbar-brand" href="index.html">FlowerBeauty</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Buka navigasi">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="mainNav">
            <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              ${links.map(([href, label, key]) => `<li class="nav-item"><a class="nav-link ${activePage === key ? "active" : ""}" href="${href}">${label}${key === "keranjang" ? ` <span class="cart-count" data-cart-count>0</span>` : ""}</a></li>`).join("")}
            </ul>
          </div>
        </div>
      </nav>`;
  }
  if (footer) {
    footer.innerHTML = `
      <footer class="footer mt-auto">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <h3 class="brand-font h4">FlowerBeauty</h3>
              <p>Buket segar bernuansa modern, elegan, dan lembut untuk setiap momen berharga.</p>
            </div>
            <div class="col-6 col-lg-2">
              <h4 class="h6 text-white">Menu</h4>
              <div class="d-grid gap-2"><a href="index.html">Home</a><a href="katalog.html">Katalog</a><a href="keranjang.html">Keranjang</a><a href="kontak.html">Kontak</a></div>
            </div>
            <div class="col-6 col-lg-3">
              <h4 class="h6 text-white">Kategori</h4>
              <div class="d-grid gap-2"><a href="katalog.html?category=Mawar">Mawar</a><a href="katalog.html?category=Tulip">Tulip</a><a href="katalog.html?category=Wedding%20Bouquet">Wedding Bouquet</a></div>
            </div>
            <div class="col-lg-3">
              <h4 class="h6 text-white">Kontak</h4>
              <p class="mb-1">WhatsApp: 0812-3456-7890</p>
              <p class="mb-1">Email: hello@flowerbeauty.local</p>
              <p class="mb-0">Buka setiap hari, 08.00-20.00</p>
            </div>
          </div>
          <hr class="border-light opacity-25 my-4">
          <div class="d-flex flex-column flex-md-row justify-content-between gap-2 small">
            <span>&copy; 2026 FlowerBeauty. All rights reserved.</span>
            <span>Static site siap untuk GitHub dan Netlify.</span>
          </div>
        </div>
      </footer>`;
  }
  document.body.insertAdjacentHTML("beforeend", `<div class="toast-container position-fixed bottom-0 end-0 p-3"><div id="liveToast" class="toast" role="status" aria-live="polite" aria-atomic="true"><div class="toast-body"></div></div></div>`);
  updateCartCount();
}

function productCard(product) {
  const price = product.salePrice || product.price;
  return `
    <article class="product-card fade-up">
      <a href="detail.html?id=${product.id}" aria-label="Lihat detail ${product.name}"><img src="${product.image}" alt="${product.name}" loading="lazy"></a>
      <div class="p-3 p-lg-4">
        <div class="d-flex justify-content-between align-items-center gap-2 mb-2"><span class="badge rounded-pill">${product.category}</span><span class="small text-muted-soft">Stok ${product.stock}</span></div>
        <h3 class="h5 mb-2"><a class="text-dark" href="detail.html?id=${product.id}">${product.name}</a></h3>
        <p class="small text-muted-soft mb-3">${product.description}</p>
        <div class="d-flex align-items-center gap-2 mb-3"><span class="price">${formatCurrency(price)}</span>${product.salePrice ? `<span class="old-price">${formatCurrency(product.price)}</span>` : ""}</div>
        <div class="d-grid gap-2 d-sm-flex">
          <a class="btn btn-outline-primary flex-fill" href="detail.html?id=${product.id}">Detail</a>
          <button class="btn btn-primary flex-fill" type="button" data-add-cart="${product.id}">Tambah</button>
        </div>
      </div>
    </article>`;
}

function bindCartButtons(scope = document) {
  scope.querySelectorAll("[data-add-cart]").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.addCart, Number(button.dataset.qty || 1)));
  });
}

function renderFeaturedProducts() {
  const target = document.querySelector("#featured-products");
  if (!target) return;
  target.innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 4).map(productCard).join("");
  bindCartButtons(target);
}

function renderTestimonials() {
  const target = document.querySelector("#testimonials");
  if (!target) return;
  target.innerHTML = TESTIMONIALS.map((item) => `
    <div class="col-md-4"><article class="testimonial"><div class="text-warning mb-2">${"★".repeat(item.rating)}</div><p>"${item.message}"</p><strong>${item.name}</strong><div class="small text-muted-soft">${item.product}</div></article></div>
  `).join("");
}

function renderCatalog() {
  const grid = document.querySelector("#product-grid");
  if (!grid) return;
  const search = document.querySelector("#searchInput");
  const category = document.querySelector("#categoryFilter");
  const count = document.querySelector("#product-count");
  const params = new URLSearchParams(location.search);
  const initialCategory = params.get("category") || "Semua";
  const categories = ["Semua", ...new Set(PRODUCTS.map((p) => p.category))];
  category.innerHTML = categories.map((item) => `<option value="${item}" ${item === initialCategory ? "selected" : ""}>${item}</option>`).join("");
  const apply = () => {
    const term = search.value.toLowerCase().trim();
    const selected = category.value;
    const filtered = PRODUCTS.filter((p) => (selected === "Semua" || p.category === selected) && [p.name, p.category, p.occasion, p.description].join(" ").toLowerCase().includes(term));
    count.textContent = `${filtered.length} produk ditemukan`;
    grid.innerHTML = filtered.length ? filtered.map((p) => `<div class="col-sm-6 col-lg-4 col-xl-3">${productCard(p)}</div>`).join("") : `<div class="col-12"><div class="soft-panel p-5 text-center"><h2 class="h4">Produk tidak ditemukan</h2><p class="text-muted-soft mb-0">Coba kata kunci atau kategori lain.</p></div></div>`;
    bindCartButtons(grid);
  };
  search.addEventListener("input", apply);
  category.addEventListener("change", apply);
  apply();
}

function renderDetail() {
  const target = document.querySelector("#product-detail");
  if (!target) return;
  const product = getProduct(new URLSearchParams(location.search).get("id")) || PRODUCTS[0];
  const price = product.salePrice || product.price;
  document.title = `${product.name} | FlowerBeauty`;
  target.innerHTML = `
    <div class="row g-5 align-items-start">
      <div class="col-lg-6 detail-gallery"><img src="${product.image}" alt="${product.name}"></div>
      <div class="col-lg-6">
        <span class="eyebrow">${product.category}</span>
        <h1 class="display-5 mt-2">${product.name}</h1>
        <p class="lead text-muted-soft">${product.description}</p>
        <div class="d-flex align-items-center gap-2 mb-4"><span class="price fs-3">${formatCurrency(price)}</span>${product.salePrice ? `<span class="old-price">${formatCurrency(product.price)}</span>` : ""}</div>
        <div class="soft-panel p-4 mb-4">
          <div class="row g-3 small"><div class="col-6"><strong>Ukuran</strong><br>${product.size}</div><div class="col-6"><strong>Stok</strong><br>${product.stock}</div><div class="col-12"><strong>Isi rangkaian</strong><br>${product.flowers}</div><div class="col-12"><strong>Perawatan</strong><br>${product.care}</div></div>
        </div>
        <label class="form-label fw-bold" for="qtyInput">Jumlah</label>
        <input class="form-control qty-control mb-3" id="qtyInput" type="number" value="1" min="1" max="${product.stock}">
        <div class="d-grid d-sm-flex gap-2"><button class="btn btn-primary" type="button" id="detailAdd">Tambah ke Keranjang</button><button class="btn btn-soft" type="button" id="buyNow">Beli Sekarang</button></div>
      </div>
    </div>`;
  document.querySelector("#detailAdd").addEventListener("click", () => addToCart(product.id, Math.max(1, Number(document.querySelector("#qtyInput").value))));
  document.querySelector("#buyNow").addEventListener("click", () => { addToCart(product.id, Math.max(1, Number(document.querySelector("#qtyInput").value))); window.location.href = "checkout.html"; });
  const related = document.querySelector("#related-products");
  if (related) {
    related.innerHTML = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4).map((p) => `<div class="col-sm-6 col-lg-3">${productCard(p)}</div>`).join("");
    bindCartButtons(related);
  }
}

function renderCartPage() {
  const target = document.querySelector("#cart-content");
  if (!target) return;
  const items = getCartDetails();
  if (!items.length) {
    target.innerHTML = `<div class="soft-panel p-5 text-center"><h1 class="h3">Keranjang masih kosong</h1><p class="text-muted-soft">Pilih buket favoritmu dari katalog FlowerBeauty.</p><a class="btn btn-primary" href="katalog.html">Lihat Katalog</a></div>`;
    return;
  }
  target.innerHTML = `
    <div class="row g-4"><div class="col-lg-8"><div class="soft-panel p-3 p-lg-4"><div class="table-responsive"><table class="table align-middle"><thead><tr><th>Produk</th><th>Jumlah</th><th>Subtotal</th><th></th></tr></thead><tbody>
    ${items.map((item) => `<tr><td><div class="d-flex gap-3 align-items-center"><img class="cart-thumb" src="${item.image}" alt="${item.name}"><div><strong>${item.name}</strong><div class="small text-muted-soft">${formatCurrency(item.salePrice || item.price)}</div></div></div></td><td><input class="form-control" style="max-width:90px" type="number" min="1" value="${item.quantity}" data-cart-qty="${item.id}"></td><td>${formatCurrency((item.salePrice || item.price) * item.quantity)}</td><td><button class="btn btn-sm btn-outline-primary auto-width" data-remove-cart="${item.id}">Hapus</button></td></tr>`).join("")}
    </tbody></table></div></div></div><div class="col-lg-4"><div class="soft-panel p-4 sticky-lg-top" style="top: 96px"><h2 class="h4">Ringkasan</h2><div class="d-flex justify-content-between my-3"><span>Total</span><strong>${formatCurrency(getCartTotal())}</strong></div><a class="btn btn-primary w-100" href="checkout.html">Lanjut Checkout</a></div></div></div>`;
  target.querySelectorAll("[data-cart-qty]").forEach((input) => input.addEventListener("change", () => updateCartItem(input.dataset.cartQty, Number(input.value))));
  target.querySelectorAll("[data-remove-cart]").forEach((button) => button.addEventListener("click", () => removeCartItem(button.dataset.removeCart)));
}

function renderCheckout() {
  const summary = document.querySelector("#checkout-summary");
  const form = document.querySelector("#checkout-form");
  if (!summary || !form) return;
  const renderSummary = () => {
    const items = getCartDetails();
    summary.innerHTML = items.length ? `${items.map((item) => `<div class="d-flex justify-content-between gap-3 border-bottom py-2"><span>${item.name} x ${item.quantity}</span><strong>${formatCurrency((item.salePrice || item.price) * item.quantity)}</strong></div>`).join("")}<div class="d-flex justify-content-between fs-5 pt-3"><span>Total</span><strong>${formatCurrency(getCartTotal())}</strong></div>` : `<p class="text-muted-soft mb-0">Keranjang kosong. Kamu masih bisa mengirim simulasi checkout.</p>`;
  };
  renderSummary();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    localStorage.removeItem(cartKey);
    updateCartCount();
    renderSummary();
    document.querySelector("#checkout-alert").innerHTML = `<div class="alert alert-success">Pesanan simulasi berhasil dibuat. Tim FlowerBeauty akan menghubungi melalui WhatsApp.</div>`;
    form.reset();
    form.classList.remove("was-validated");
  });
}

function initForms() {
  document.querySelectorAll("form[data-simulated]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
      const target = document.querySelector(form.dataset.alertTarget);
      if (target) target.innerHTML = `<div class="alert alert-success">Simulasi berhasil. Data tidak dikirim ke server karena website ini statis.</div>`;
      form.reset();
      form.classList.remove("was-validated");
    });
  });
}

function renderAdmin() {
  const target = document.querySelector("#admin-dashboard");
  if (!target) return;
  const revenue = ORDERS.reduce((sum, order) => sum + order.total, 0);
  target.innerHTML = `
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="soft-panel admin-stat p-4"><span class="text-muted-soft">Produk</span><h2>${PRODUCTS.length}</h2></div></div>
      <div class="col-md-3"><div class="soft-panel admin-stat p-4"><span class="text-muted-soft">Pesanan</span><h2>${ORDERS.length}</h2></div></div>
      <div class="col-md-3"><div class="soft-panel admin-stat p-4"><span class="text-muted-soft">Estimasi Revenue</span><h2 class="h4">${formatCurrency(revenue)}</h2></div></div>
      <div class="col-md-3"><div class="soft-panel admin-stat p-4"><span class="text-muted-soft">Stok Rendah</span><h2>${PRODUCTS.filter((p) => p.stock <= 5).length}</h2></div></div>
    </div>
    <div class="row g-4"><div class="col-lg-7"><div class="soft-panel p-4"><h2 class="h4 mb-3">Manajemen Produk</h2><div class="table-responsive"><table class="table align-middle"><thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th></tr></thead><tbody>${PRODUCTS.map((p) => `<tr><td>${p.name}</td><td>${p.category}</td><td>${formatCurrency(p.salePrice || p.price)}</td><td>${p.stock}</td></tr>`).join("")}</tbody></table></div></div></div><div class="col-lg-5"><div class="soft-panel p-4"><h2 class="h4 mb-3">Pesanan Terbaru</h2>${ORDERS.map((o) => `<div class="border-bottom py-3"><div class="d-flex justify-content-between"><strong>${o.id}</strong><span class="status-pill">${o.status}</span></div><div class="text-muted-soft small">${o.customer} - ${o.date}</div><div>${formatCurrency(o.total)}</div></div>`).join("")}</div></div></div>`;
}
