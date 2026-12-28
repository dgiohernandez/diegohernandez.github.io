// Mobile navigation and active-section link.
document.documentElement.classList.add("js-enabled");
const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const links = navigation.querySelectorAll("a");
menu.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
function updateCurrent() {
  const hash = window.location.hash || "#about";
  links.forEach(link => {
    const current = link.getAttribute("href") === hash;
    link.classList.toggle("current", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }
});
window.addEventListener("hashchange", updateCurrent);
updateCurrent();
document.querySelectorAll(".photo-flip").forEach(card => {

    const button = card.querySelector(".photo-flip-button");
    const front = card.querySelector(".photo-flip-front");
    const back = card.querySelector(".photo-flip-back");

    button.addEventListener("click", () => {

        const flipped = card.classList.toggle("flipped");

        button.setAttribute("aria-pressed", flipped);
        front.setAttribute("aria-hidden", flipped);
        back.setAttribute("aria-hidden", !flipped);

    });

});