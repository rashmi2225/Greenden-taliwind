//Selecting Side Navbar, MenuIcon

const menuIcon = document.getElementById("menuicon");
const sideNav = document.getElementById("Sidenav");
const closeNav = document.getElementById("close-nav");

menuIcon.addEventListener("click", () => {
    sideNav.style.right = "0";
});

closeNav.addEventListener("click", () => {
    sideNav.style.right = "-50%";
});