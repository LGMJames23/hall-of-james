var nav-toggle = document.getElementById("nav-toggle");
var settingsBar = true;
var nav = document.getElementById("nav");
var settings = document.getElementById("settings_button");
var home = document.getElementById("home_button");
nav-toggle.addEventListener('click', toggleNav(settingsBar);
function.toggleNav(sB) {
if(sB == true){
settingsBar = false;
  sB=false;
  nav.style.display='none';
} else {
  sB=true;
  settingsBar=true;
  nav.style.display="flex";
}
};
