document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("lightbox");
  const modalImg = document.getElementById("lightbox-img");

  if (modal && modalImg) {
    document.querySelectorAll(".shot img").forEach((img) => {
      img.addEventListener("click", () => {
        modalImg.src = img.src;
        modal.classList.add("open");
      });
    });

    modal.addEventListener("click", () => {
      modal.classList.remove("open");
    });
  }

  function applyDynamicResponsive() {
    const w = window.innerWidth;
    const root = document.documentElement;
    if (w <= 780) {
      const cardW = Math.max(138, Math.floor((w - 66) / 2));
      root.style.setProperty("--shot-w", cardW + "px");
    } else {
      root.style.removeProperty("--shot-w");
    }
  }

  applyDynamicResponsive();
  window.addEventListener("resize", applyDynamicResponsive);
});
