var navtoggle = document.getElementById("nav-toggle");
var nav = document.getElementById("nav");
navtoggle.addEventListener('click', toggleNav);
function toggleNav() {
  var isHidden = nav.classList.toggle("hideNav");
  navtoggle.setAttribute("aria-expanded", String(!isHidden));
};
