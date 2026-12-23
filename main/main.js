import lottie from "lottie-web";
const settingspg = "https://lgmjames23.github.io/hall-of-james/alt-screen/settings.html";
var navtoggle = document.getElementById("nav-toggle");
var nav = document.getElementById("nav");
var settingsbtn = document.getElementById("settingsb");
var homebtn = document.getElementById("homeb");
var darkbtn = document.getElementById("darkmodebtn");
var dismissed = false;
var darkmode = false;
var tb =  Number(sessionStorage.getItem("tabCount")) || 0;
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("theme-dark");
  darkmode = true;
  if(darkbtn){
    darkbtn.style.backgroundImage = 'url("../assets/lite-mode-icon.png")';
    }
   var label = document.getElementById("dmbooleanlbl");
  if (label) {
    label.textContent = "On";
  }
}
if (settingsbtn) {
  settingsbtn.addEventListener("click", toSettings);
}
if (navtoggle) {
  navtoggle.addEventListener("click", toggleNav);
}
if (homebtn) {
  homebtn.addEventListener("click", toHome);
}
if (darkbtn) {
  darkbtn.addEventListener("click", toggleDM);
}

function toggleDM() {
  document.body.classList.toggle("theme-dark");
  darkmode = !darkmode;
  var label = document.getElementById("dmbooleanlbl");
  localStorage.setItem("theme", darkmode ? "dark" : "light");
  if (label) {
    label.textContent = darkmode ? "On" : "Off";
  }
  location.reload();
}

function toggleNav() {
  if (!nav) return;
  var isHidden = nav.classList.toggle("hideNav");
  navtoggle.setAttribute("aria-expanded", String(!isHidden));
}

function toSettings() {
  if (window.innerWidth > 768 && tb <= 5) {
    tb++;
    window.open(settingspg, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = settingspg;
  }
}

function toHome() {
  window.location.href = "https://lgmjames23.github.io/hall-of-james/index.html";
}

function hideLoader(){
if(dismissed) return;
  dismissed = true;
  
}
function showLoader(){
lottie.loadAnimation({
  container: document.getElementById('lottie'),
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: 'https://lottie.host/47dfb984-b254-44c1-b548-05c22d804b50/nqa292nz2u.json',
});
