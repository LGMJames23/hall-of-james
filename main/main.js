var navtoggle = document.getElementById("nav-toggle");
var nav = document.getElementById("nav");
var settingsbtn = document.getElementById("settingsb");
var homebtn = document.getElementById("homeb");
if(settingsbtn){
settingsbtn.addEventListener('click', toSettings);
}
if(nav){
navtoggle.addEventListener('click', toggleNav);
}
if(homeb){
homebtn.addEventListener('click', toHome);
}
function toggleNav() {
  var isHidden = nav.classList.toggle("hideNav");
  navtoggle.setAttribute("aria-expanded", String(!isHidden));
}
function toSettings() {
window.location.href = "https://lgmjames23.github,io.hall-of-james/alt-screen/settings.html";
}
function toHome() {
  window.location.href = "https://lgmjames23.github.io/hall-of-james/index.html";
}
