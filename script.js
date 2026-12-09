const data = [
  {
    title: "1. Main-group elements",
    children: [
      { title: "1.1 IA, IIA", files: [
        { file: "content/IA-IIA-coreconcept.md", title: "IA, IIA - Core Concept" },
        { file: "content/IA-IIA-Problem-Solving-Strategy.md", title: "IA, IIA - Problem-Solving Strategy" },
      ]},
      { title: "1.2 IIIA", files: [
        { file: "content/IIIA-coreconcept.md", title: "IIIA - Core Concept" },
        { file: "content/IIIA-Problem-Solving-Strategy.md", title: "IIIA - Problem-Solving Strategy" },
      ]},
      { title: "1.3 IVA", files: [
        { file: "content/IVA-coreconcept.md", title: "IVA - Core Concept" },
        { file: "content/IVA-Problem-Solving-Strategy.md", title: "IVA - Problem-Solving Strategy" },
      ]},
      { title: "1.4 VA", files: [
        { file: "content/VA-coreconcept.md", title: "VA - Core Concept" },
        { file: "content/VA-Problem-Solving-Strategy.md", title: "VA - Problem-Solving Strategy" },
      ]},
      { title: "1.5 VIA", files: [
        { file: "content/VIA-coreconcept.md", title: "VIA - Core Concept" },
        { file: "content/VIA-Problem-Solving-Strategy.md", title: "VIA - Problem-Solving Strategy" },
      ]},
      { title: "1.6 VIIA", files: [
        { file: "content/VIIA-coreconcept.md", title: "VIIA - Core Concept" },
        { file: "content/VIIA-Problem-Solving-Strategy.md", title: "VIIA - Problem-Solving Strategy" },
      ]},
      { title: "1.7 VIIIA", files: [
        { file: "content/VIIIA-coreconcept.md", title: "VIIIA - Core Concept" },
        { file: "content/VIIIA-Problem-Solving-Strategy.md", title: "VIIIA - Problem-Solving Strategy" },
      ]},
    ]
  },
  {
    title: "2. Transition elements",
    children: [
      { title: "2.1 IB, IIB", files: [
        { file: "content/IB-IIB-coreconcept.md", title: "IB, IIB - Core Concept" },
        { file: "content/IB-IIB-Problem-Solving-Strategy.md", title: "IB, IIB - Problem-Solving Strategy" },
      ]},
      { title: "2.2 IIIB", files: [
        { file: "content/IIIB-coreconcept.md", title: "IIIB - Core Concept" },
        { file: "content/IIIB-Problem-Solving-Strategy.md", title: "IIIB - Problem-Solving Strategy" },
      ]},
      { title: "2.3 IVB", files: [
        { file: "content/IVB-coreconcept.md", title: "IVB - Core Concept" },
        { file: "content/IVB-Problem-Solving-Strategy.md", title: "IVB - Problem-Solving Strategy" },
      ]},
      { title: "2.4 VB", files: [
        { file: "content/VB-coreconcept.md", title: "VB - Core Concept" },
        { file: "content/VB-Problem-Solving-Strategy.md", title: "VB - Problem-Solving Strategy" },
      ]},
      { title: "2.5 VIB", files: [
        { file: "content/VIB-coreconcept.md", title: "VIB - Core Concept" },
        { file: "content/VIB-Problem-Solving-Strategy.md", title: "VIB - Problem-Solving Strategy" },
      ]},
      { title: "2.6 VIIB", files: [
        { file: "content/VIIB-coreconcept.md", title: "VIIB - Core Concept" },
        { file: "content/VIIB-Problem-Solving-Strategy.md", title: "VIIB - Problem-Solving Strategy" },
      ]},
      { title: "2.7 VIIIB", files: [
        { file: "content/VIIIB-coreconcept.md", title: "VIIIB - Core Concept" },
        { file: "content/VIIIB-Problem-Solving-Strategy.md", title: "VIIIB - Problem-Solving Strategy" },
      ]},
    ]
  }
];

const accordion = document.getElementById("accordion");
const homeDiv = document.getElementById("home");
const readerDiv = document.getElementById("reader");
const contentDiv = document.getElementById("content");

function toggle(el, btn) {
  const isHidden = el.style.display === "none" || el.style.display === "";
  el.style.display = isHidden ? "block" : "none";
  btn.classList.toggle("open", isHidden);
}

function renderAccordion(filter = "") {
  accordion.innerHTML = "";
  const q = filter.toLowerCase().trim();
  data.forEach(mother => {
    const mBtn = document.createElement("button");
    mBtn.className = "mother";
    mBtn.innerHTML = `<span class="arrow">▶</span> ${mother.title}`;
    const mChildren = document.createElement("div");
    mChildren.className = "mother-children";
    mBtn.onclick = () => toggle(mChildren, mBtn);
    accordion.appendChild(mBtn);
    accordion.appendChild(mChildren);

    mother.children.forEach(child => {
      const cBtn = document.createElement("button");
      cBtn.className = "child";
      cBtn.innerHTML = `<span class="arrow">▶</span> ${child.title}`;
      const cFiles = document.createElement("div");
      cFiles.className = "child-files";
      cBtn.onclick = () => toggle(cFiles, cBtn);
      mChildren.appendChild(cBtn);
      mChildren.appendChild(cFiles);

      child.files.filter(f => !q || f.title.toLowerCase().includes(q) || child.title.toLowerCase().includes(q))
        .forEach(f => {
          const div = document.createElement("div");
          div.className = "file";
          div.innerText = f.title;
          div.onclick = () => openChapter(f);
          cFiles.appendChild(div);
        });

      // Khi đang search thì tự bung hết ra để thấy kết quả
      if (q) {
        mChildren.style.display = "block";
        mBtn.classList.add("open");
        cFiles.style.display = "block";
        cBtn.classList.add("open");
      }
    });
  });
}

async function openChapter(f) {
  const res = await fetch(f.file);
  const text = await res.text();
  contentDiv.innerHTML = marked.parse(text);
  if (window.MathJax) await MathJax.typesetPromise();
  homeDiv.style.display = "none";
  readerDiv.style.display = "block";
  window.scrollTo(0,0);
}

document.getElementById("back").onclick = () => {
  homeDiv.style.display = "block";
  readerDiv.style.display = "none";
};

document.getElementById("search").oninput = (e) => {
  renderAccordion(e.target.value);
};

document.getElementById("toggle-view").onclick = () => {
  contentDiv.classList.toggle("two-col");
};

renderAccordion();