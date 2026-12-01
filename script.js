const topbar = document.querySelector(".topbar");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

function setMenuOpen(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!nav.classList.contains("open"));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (event) => {
  if (nav.classList.contains("open") && !topbar.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

const sponsorOpen = document.getElementById("sponsorship-open");
const sponsorModal = document.getElementById("sponsorship-modal");
function openSponsorModal() {
  sponsorModal.classList.add("open");
  sponsorModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeSponsorModal() {
  sponsorModal.classList.remove("open");
  sponsorModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
if (sponsorOpen) sponsorOpen.addEventListener("click", openSponsorModal);
if (sponsorModal) {
  sponsorModal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeSponsorModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sponsorModal.classList.contains("open")) closeSponsorModal();
  });
}
