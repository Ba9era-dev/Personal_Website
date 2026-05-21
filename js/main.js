let button = document.querySelector(".toggle_menu");
let menu = document.querySelector("#menu");

button.addEventListener("click", () => {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
});
