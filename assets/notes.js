const notes = document.querySelector("#notes");
const pages = [...notes.querySelectorAll(".pages section")];
const previous = notes.querySelector("#previous");
const next = notes.querySelector("#next");
const language = notes.querySelector("#language");
const positions = [[28, 72], [46, 54], [10, 90], [40, 60], [32, 68]];
let current = 0;

function showPage(index) {
  current = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, i) => { page.hidden = i !== current; });
  const [left, right] = positions[current];
  notes.style.setProperty("--left", left + "%");
  notes.style.setProperty("--right", right + "%");
  notes.querySelector("output").value = (current + 1) + " / " + pages.length;
  previous.disabled = current === 0;
  next.disabled = current === pages.length - 1;
  notes.scrollTop = 0;
}

document.querySelector(".read-notes").onclick = () => {
  showPage(0);
  notes.showModal();
};
notes.querySelector("#close-notes").onclick = () => notes.close();
previous.onclick = () => showPage(current - 1);
next.onclick = () => showPage(current + 1);
notes.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showPage(current - 1);
  if (event.key === "ArrowRight") showPage(current + 1);
});
language.onclick = () => {
  const english = language.textContent === "English";
  notes.querySelectorAll("[lang]").forEach(element => {
    element.hidden = (element.lang === "en") !== english;
  });
  language.textContent = english ? "中文" : "English";
  notes.scrollTop = 0;
};
