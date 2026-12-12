var navtoggle = document.getElementById("nav-toggle");
var nav = document.getElementById("nav");
navtoggle.addEventListener('click', toggleNav);
function toggleNav() {
nav.classList.toggle("hideNav");
};
