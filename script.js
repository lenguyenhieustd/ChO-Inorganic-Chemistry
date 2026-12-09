const chapters = [
  { file: "content/main-group.md", title: "1. Main-group elements" },
  { file: "content/transition.md", title: "2. Transition elements" },
];
const cardsDiv = document.getElementById("cards");
const homeDiv = document.getElementById("home");
const readerDiv = document.getElementById("reader");
const contentDiv = document.getElementById("content");
function renderCards(filter = "") {
  cardsDiv.innerHTML = "";
  chapters.filter(c => c.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach(c => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerText = c.title;
      div.onclick = () => openChapter(c);
      cardsDiv.appendChild(div);
    });
}
async function openChapter(c) {
  const res = await fetch(c.file);
  const text = await res.text();
  contentDiv.innerHTML = marked.parse(text);
  MathJax.typesetPromise();
  homeDiv.style.display = "none";
  readerDiv.style.display = "block";
  window.scrollTo(0,0);
}
document.getElementById("back").onclick = () => {
  homeDiv.style.display = "block";
  readerDiv.style.display = "none";
};
document.getElementById("search").oninput = (e) => { renderCards(e.target.value); };
document.getElementById("toggle-view").onclick = () => { contentDiv.classList.toggle("two-col"); };
renderCards();