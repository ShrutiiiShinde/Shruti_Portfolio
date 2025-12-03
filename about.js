const fadeItems = document.querySelectorAll(".fade");

window.addEventListener("load", () => {
  fadeItems.forEach((item, i) => {
    setTimeout(() => {
      item.classList.add("show");
    }, i * 250);
  });
});
