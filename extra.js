// Fade-in for extra page elements (same pattern used on other pages)
window.addEventListener("load", () => {
  const fades = document.querySelectorAll(".fade, .extra-card");
  fades.forEach((el, i) => {
    setTimeout(() => el.classList.add("show"), i * 120);
  });
});


