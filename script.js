const chapters = [
  { file: "content/IA-IIA.md", title: "1.1 IA, IIA", group: "main" },
  { file: "content/IIIA.md", title: "1.2 IIIA", group: "main" },
  { file: "content/IVA.md", title: "1.3 IVA", group: "main" },
  { file: "content/VA.md", title: "1.4 VA", group: "main" },
  { file: "content/VIA.md", title: "1.5 VIA", group: "main" },
  { file: "content/VIIA.md", title: "1.6 VIIA", group: "main" },
  { file: "content/VIIIA.md", title: "1.7 VIIIA", group: "main" },
  { file: "content/IB-IIB.md", title: "2.1 IB, IIB", group: "trans" },
  { file: "content/IIIB.md", title: "2.2 IIIB", group: "trans" },
  { file: "content/IVB.md", title: "2.3 IVB", group: "trans" },
  { file: "content/VB.md", title: "2.4 VB", group: "trans" },
  { file: "content/VIB.md", title: "2.5 VIB", group: "trans" },
  { file: "content/VIIB.md", title: "2.6 VIIB", group: "trans" },
  { file: "content/VIIIB.md", title: "2.7 VIIIB", group: "trans" },
];

const cardsMain = document.getElementById("cards-main");
const cardsTrans = document.getElementById("cards-transition");
const homeDiv = document.getElementById("home");
const readerDiv = document.getElementById("reader");
const contentDiv = document.getElementById("content");

function renderCards(filter = "") {
  cardsMain.innerHTML = "";
  cardsTrans.innerHTML = "";
  chapters.filter(c => c.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach(c => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerText = c.title;
      div.onclick = () => openChapter(c);
      if (c.group === "main") cardsMain.appendChild(div);
      else cardsTrans.appendChild(div);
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

document.getElementById("search").oninput = (e) => {
  renderCards(e.target.value);
};

document.getElementById("toggle-view").onclick = () => {
  contentDiv.classList.toggle("two-col");
};

renderCards();