document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("lightbox");
  const modalImg = document.getElementById("lightbox-img");
  if (!modal || !modalImg) return;

  document.querySelectorAll(".shot img").forEach((img) => {
    img.addEventListener("click", () => {
      modalImg.src = img.src;
      modal.classList.add("open");
    });
  });

  modal.addEventListener("click", () => {
    modal.classList.remove("open");
  });
});
