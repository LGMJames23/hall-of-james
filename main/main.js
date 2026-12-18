var navtoggle = document.getElementById("nav-toggle");
var nav = document.getElementById("nav");
var settingsbtn = document.getElementById("settingsb");
var homebtn = document.getElementById("homeb");
var darkbtn = document.getElementById("darkmodeb");
var darkmode = false;
const settingspg = "https://lgmjames23.github.io/hall-of-james/alt-screen/settings.html";
if(settingsbtn){
settingsbtn.addEventListener('click', toSettings);
}
if(navtoggle){
navtoggle.addEventListener('click', toggleNav);
}
if(homebtn){
homebtn.addEventListener('click', toHome);
}
if(darkbtn){
  darkbtn.addEventListener('click', toggleDM);
}
function toggleDM(){
  var darkMode = document.body.classlist.toggle("theme-dark");
darkmode = !darkmode;
  var label = document.getElementById("dmbooleanlbl");
  if(darkmode){
    label.textContext = "On";       
  }
  else { 
    label.textContext = "Off";
  }
}
function toggleNav() {
  var isHidden = nav.classList.toggle("hideNav");
  navtoggle.setAttribute("aria-expanded", String(!isHidden));
}

function toSettings() {
  if (window.innerWidth > 48) {
    window.open(settingspg, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = settingspg;
  }
}
function toHome() {
  window.location.href = "https://lgmjames23.github.io/hall-of-james/index.html";
}
