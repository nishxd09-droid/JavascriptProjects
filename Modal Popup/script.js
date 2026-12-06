const openBtn = document.querySelector(".openBtn");
const popup = document.querySelector(".card");
const close = document.querySelector(".card-button");
const close2 = document.querySelector(".exit-button");


openBtn.addEventListener("click", () => {
  popup.style.display = "block";
});

close.addEventListener("click", () => {
  popup.style.display = "none";
});

close2.addEventListener("click", () => {
  popup.style.display = "none";
});