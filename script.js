const envelopeTrigger = document.querySelector("#envelopeTrigger");
const openButton = document.querySelector("#openButton");
const tapHint = document.querySelector("#tapHint");
const letterSection = document.querySelector("#letterSection");

let hasOpened = false;

function openBirthdaySurprise() {
  if (hasOpened) {
    letterSection.scrollIntoView({ behavior: "smooth" });
    return;
  }

  hasOpened = true;
  envelopeTrigger.classList.add("opening");
  envelopeTrigger.disabled = true;
  tapHint.textContent = "A little something, just for you…";
  openButton.textContent = "Opening your surprise…";
  openButton.disabled = true;

  window.setTimeout(() => {
    letterSection.classList.add("visible");
    letterSection.setAttribute("aria-hidden", "false");
    letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 650);
}

envelopeTrigger.addEventListener("click", openBirthdaySurprise);
openButton.addEventListener("click", openBirthdaySurprise);