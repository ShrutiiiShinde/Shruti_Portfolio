const cards = document.querySelectorAll(".fade");

window.addEventListener("load", () => {

  cards.forEach((item, index) => {

    setTimeout(() => {
      item.classList.add("show");
    }, index * 250);

  });

});
