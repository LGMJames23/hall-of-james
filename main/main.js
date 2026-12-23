const settingspg = "https://lgmjames23.github.io/hall-of-james/alt-screen/settings.html";
const loadingScreen = document.querySelector("dotlottie-wc");
var navtoggle = document.getElementById("nav-toggle");
var nav = document.getElementById("nav");
var settingsbtn = document.getElementById("settingsb");
var homebtn = document.getElementById("homeb");
var darkbtn = document.getElementById("darkmodebtn");
var darkmode = false;
var tb =  Number(sessionStorage.getItem("tabCount")) || 0;
var loader = true;
var pages = document.querySelectorAll(".loading-max");

showLoader();
if (document.readyState === 'complete') {
  setTimeout(hideLoadingScreen, 500);
} else {
  window.addEventListener('load', () => setTimeout(hideLoadingScreen, 500));
}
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
  if (!nav || !navtoggle) return;
  var isHidden = nav.classList.toggle("hideNav");
  navtoggle.setAttribute("aria-expanded", String(!isHidden));
}

function toSettings() {
  if (window.innerWidth > 768 && tb <= 5) {
    tb++;
    sessionStorage.setItem("tabCount", tb);
    window.open(settingspg, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = settingspg;
  }
}

function toHome() {
  window.location.href = "https://lgmjames23.github.io/hall-of-james/index.html";
}

function hideLoadingScreen() {
  if (loader) {
    setTimeout(() => {
    loader = false;
    pages.forEach(el => el.style.display = "");
    if (loadingScreen) {
      loadingScreen.style.display = "none";
      loadingScreen.style.alignSelf = "";
      }
  }, 500);
}
}

function showLoader() {
    loader = true;
    pages.forEach(el => el.style.display = "none");
    if (loadingScreen) {
      loadingScreen.style.display = "";
      loadingScreen.style.alignSelf = "center";
      if (loadingScreen.dotLottie) loadingScreen.dotLottie.resize();
    }
  }


