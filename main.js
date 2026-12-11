var navtoggle = document.getElementById("nav-toggle");
var settingsBar = true;
var nav = document.getElementById("nav");
var settings = document.getElementById("settings_button");
var home = document.getElementById("home_button");
navtoggle.addEventListener('click', toggleNav);
function toggleNav() {
if(settingsBar == true){
settingsBar = false;
  nav.style.display='none';
} else {
  settingsBar=true;
  nav.style.display='flex';
}
};
