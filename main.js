var nav-toggle = document.getElementById("nav-toggle");
var settingsBar = true;
var nav = document.getElementById("nav");
var settings = document.getElementById("settings_button");
var home = document.getElementById("home_button");
nav-toggle.addEventListener('click', toggleNav(settingsBar));
function.toggleNav(settingsBar) {
if(settingsBar == true){
settingsBar = false;
  nav.style.display='none';
} else {
  settingsBar=true;
  nav.style.display='flex';
}
};
