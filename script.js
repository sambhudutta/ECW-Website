const topbar = document.querySelector(".topbar");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const aboutBtn = document.querySelector(".nav-about");
const dropdown = document.querySelector(".nav-dropdown");
const submenu = document.querySelector(".nav-submenu");

const launchOverlay = document.getElementById("launch-overlay");
const launchButton = document.getElementById("launch-button");

if (launchOverlay && launchButton) {
  launchButton.addEventListener("click", () => {
    if (launchButton.disabled) return;
    launchButton.disabled = true;
    launchButton.querySelector("span:first-child").textContent = "Launching...";

    const colors = ["#a9d83f", "#67c5ff", "#f06d45", "#f5c22b", "#45a32f"];
    for (let i = 0; i < 80; i += 1) {
      const piece = document.createElement("span");
      piece.className = "launch-confetti";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.top = `${-5 - Math.random() * 20}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--confetti-x", `${-180 + Math.random() * 360}px`);
      piece.style.setProperty("--confetti-r", `${360 + Math.random() * 720}deg`);
      piece.style.animationDelay = `${Math.random() * .75}s`;
      piece.style.animationDuration = `${1.35 + Math.random() * 1.1}s`;
      launchOverlay.appendChild(piece);
    }

    window.setTimeout(() => launchOverlay.classList.add("revealing"), 950);
    window.setTimeout(() => {
      launchOverlay.classList.add("hidden");
      document.body.classList.remove("launch-active");
    }, 2850);
  });
}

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

if (aboutBtn && dropdown && submenu) {
  aboutBtn.addEventListener("click", (event) => {
    const open = !dropdown.classList.contains("open");
    dropdown.classList.toggle("open", open);
    aboutBtn.setAttribute("aria-expanded", String(open));
    event.stopPropagation();
  });

  submenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      dropdown.classList.remove("open");
      aboutBtn.setAttribute("aria-expanded", "false");
      setMenuOpen(false);
    });
  });
}

document.addEventListener("click", (event) => {
  if (nav.classList.contains("open") && !topbar.contains(event.target)) {
    setMenuOpen(false);
    if (aboutBtn) aboutBtn.setAttribute("aria-expanded", "false");
  }
  if (dropdown && !dropdown.contains(event.target)) {
    dropdown.classList.remove("open");
    if (aboutBtn) aboutBtn.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenuOpen(false);
    menuButton.focus();
    if (aboutBtn) aboutBtn.setAttribute("aria-expanded", "false");
  }
  if (event.key === "Escape" && dropdown && dropdown.classList.contains("open")) {
    dropdown.classList.remove("open");
    if (aboutBtn) aboutBtn.setAttribute("aria-expanded", "false");
    aboutBtn.focus();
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
