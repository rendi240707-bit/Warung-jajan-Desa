/* =========================================================
   WARUNG JAJAN DESA — cart.js
   Keranjang belanja front-end saja (localStorage), tanpa database.
   Checkout diarahkan ke WhatsApp toko.
   ========================================================= */

// >>> GANTI nomor WhatsApp toko di sini (format: kode negara tanpa "+" atau "0" di depan) <<<
const WA_NUMBER = "6281234567890"; // TODO: ganti dengan nomor WA asli Warung Jajan Desa

const CART_KEY = "wjd_cart";

function getCart(){
  try{
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  }catch(e){
    return [];
  }
}

function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(id, name, price){
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if(existing){
    existing.qty += 1;
  }else{
    cart.push({ id, name, price, qty: 1 });
  }
  saveCart(cart);
  showToast(name + " ditambahkan ke keranjang");
}

function removeFromCart(id){
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
}

function changeQty(id, delta){
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    removeFromCart(id);
    return;
  }
  saveCart(cart);
  if(typeof renderCartPage === "function") renderCartPage();
}

function cartTotalCount(){
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function cartTotalPrice(){
  return getCart().reduce((sum, item) => sum + item.qty * item.price, 0);
}

function updateCartBadge(){
  document.querySelectorAll(".cart-badge").forEach(el => {
    const count = cartTotalCount();
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

/* Toast konfirmasi "ditambahkan ke keranjang" */
function showToast(message){
  let container = document.getElementById("toastContainer");
  if(!container){
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container position-fixed bottom-0 end-0 p-3";
    container.style.zIndex = 1080;
    document.body.appendChild(container);
  }
  const toastEl = document.createElement("div");
  toastEl.className = "toast toast-jajan align-items-center";
  toastEl.setAttribute("role", "status");
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"><i class="bi bi-check-circle-fill me-2"></i>${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;
  container.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 2200 });
  toast.show();
  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
}

/* Pasang listener ke semua tombol "Tambah ke Keranjang" di halaman */
function bindAddToCartButtons(){
  document.querySelectorAll(".btn-add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const { id, name, price } = btn.dataset;
      addToCart(id, name, parseInt(price, 10));
    });
  });
}

/* Bangun pesan WhatsApp dari isi keranjang + data pengiriman */
function buildWhatsAppMessage(nama, telepon, alamat, catatan){
  const cart = getCart();
  let lines = [];
  lines.push("Halo Warung Jajan Desa, saya ingin memesan:");
  lines.push("");
  cart.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name} x${item.qty} = ${formatRupiah(item.qty * item.price)}`);
  });
  lines.push("");
  lines.push(`Total: ${formatRupiah(cartTotalPrice())}`);
  lines.push("");
  lines.push(`Nama: ${nama}`);
  lines.push(`No. HP: ${telepon}`);
  lines.push(`Alamat: ${alamat}`);
  if(catatan && catatan.trim() !== ""){
    lines.push(`Catatan: ${catatan}`);
  }
  lines.push("");
  lines.push("Mohon konfirmasi ketersediaan & ongkos kirimnya. Terima kasih! 🙏");
  return lines.join("\n");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  bindAddToCartButtons();
});
