document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  var menu = document.querySelector(".menu");
  var nav = document.getElementById("nav");
  function set(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
  }
  menu.addEventListener("click", function () {
    set(!nav.classList.contains("open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      set(false);
      menu.focus();
    }
  });
});
