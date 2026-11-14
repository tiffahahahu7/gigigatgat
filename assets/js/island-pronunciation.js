const pronunciation = document.getElementById("island-pronunciation");
const pronunciationButton = document.querySelector(".island-logo-audio");

pronunciation.addEventListener("playing", () => {
  pronunciationButton.classList.add("is-playing");
});

for (const event of ["pause", "ended", "waiting", "error"]) {
  pronunciation.addEventListener(event, () => {
    pronunciationButton.classList.remove("is-playing");
  });
}

pronunciationButton.addEventListener("click", () => {
  pronunciation.currentTime = 0;
  pronunciation.play().catch(() => {
    pronunciation.controls = true;
  });
});
