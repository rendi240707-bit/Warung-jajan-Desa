/* =========================================================
   WARUNG JAJAN DESA — main.js
   Perilaku UI umum: tutup menu mobile setelah klik, tahun footer,
   filter kategori di halaman katalog.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Tutup navbar mobile otomatis setelah memilih menu
  const navCollapse = document.getElementById("navMain");
  if(navCollapse){
    navCollapse.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if(bsCollapse) bsCollapse.hide();
      });
    });
  }

  // Tahun berjalan di footer
  document.querySelectorAll(".current-year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Filter kategori produk (khusus katalog.html)
  const chips = document.querySelectorAll(".chip[data-filter]");
  if(chips.length){
    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        const filter = chip.dataset.filter;
        document.querySelectorAll("[data-card-category]").forEach(card => {
          const match = filter === "semua" || card.dataset.cardCategory === filter;
          card.closest(".product-col").style.display = match ? "" : "none";
        });
      });
    });
  }
});
