var navtoggle = document.getElementById("nav-toggle");
var nav = document.getElementById("nav");
var settingsbtn = document.getElementById("settingsb");
var homebtn = document.getElementById("homeb");
settingsbtn.addEventListener('click', toSettings);
navtoggle.addEventListener('click', toggleNav);
homebtn.addEventListener('click', toHome);
function toggleNav() {
  var isHidden = nav.classList.toggle("hideNav");
  navtoggle.setAttribute("aria-expanded", String(!isHidden));
}
function toSettings() {
window.location.href = "settings.html";
}
function toHome() {
  window.location.href = "index.html";
}
