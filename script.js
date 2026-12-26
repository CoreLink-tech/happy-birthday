const envelope = document.getElementById("envelope");
const message = document.getElementById("message");
const hint = document.getElementById("hint");
const openButton = document.getElementById("open");
const againButton = document.getElementById("again");

let opened = false;

function openCard() {
  if (opened) {
    message.scrollIntoView({ behavior: "smooth" });
    return;
  }

  opened = true;
  envelope.classList.add("open");
  hint.textContent = "A little note, just for you";
  openButton.textContent = "Your note is ready";

  window.setTimeout(() => {
    message.classList.add("visible");
    message.setAttribute("aria-hidden", "false");
    message.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 650);
}

envelope.addEventListener("click", openCard);
openButton.addEventListener("click", openCard);
againButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});