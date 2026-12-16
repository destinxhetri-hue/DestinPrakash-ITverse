const notesData = [
  {
    title: "Computer Engineering NEC License Capsule",
    subject: "NEC License • All Chapters",
    pages: "85 Pages • PDF",
    description: "High-yield formulas, key concepts, and quick revision tables across core engineering subjects.",
    price: "NPR 150",
    isFree: false,
    sampleLink: "https://google.com"
  },
  {
    title: "Operating Systems & Deadlocks Summary",
    subject: "BSc CSIT / Loksewa IT",
    pages: "24 Pages • PDF",
    description: "Scheduling algorithms, paging, segmentation, and Banker's algorithm solved examples.",
    price: "Free",
    isFree: true,
    sampleLink: "https://google.com"
  },
  {
    title: "Database Management & SQL Quick Guide",
    subject: "IT Officer / Computer Operator",
    pages: "48 Pages • PDF",
    description: "Normalization (1NF–BCNF), ER diagrams, ACID properties, and complex SQL queries.",
    price: "NPR 120",
    isFree: false,
    sampleLink: "https://google.com"
  }
];

const quizBank = [
  { q: "Which scheduling algorithm gives the minimum average waiting time?", opts: ["FCFS", "SJF (Shortest Job First)", "Round Robin", "Priority"], ans: 1 },
  { q: "Which normal form removes transitive dependency?", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 2 },
  { q: "Which OSI layer handles logical addressing and routing?", opts: ["Data Link", "Network", "Transport", "Session"], ans: 1 }
];

let currentFilter = "all";
let qIndex = 0;

function renderNotes() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const grid = document.getElementById("notesGrid");
  const filtered = notesData.filter(n => {
    const matchesFilter = currentFilter === "all" || (currentFilter === "free" && n.isFree) || (currentFilter === "premium" && !n.isFree);
    const matchesSearch = n.title.toLowerCase().includes(query) || n.subject.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  grid.innerHTML = filtered.map(n => `
    <div class="card">
      <span class="card-tag">${n.subject}</span>
      <h3>${n.title}</h3>
      <p>${n.description}</p>
      <div class="card-meta"><span>${n.pages}</span><span>${n.price}</span></div>
      <div class="card-actions">
        <a href="${n.sampleLink}" target="_blank" class="btn-outline">${n.isFree ? "Download Free" : "Free Sample"}</a>
        ${!n.isFree ? `<button class="btn-primary" onclick="openModal('${n.title}', '${n.price}')">Buy Note</button>` : ""}
      </div>
    </div>
  `).join("");
}

function openModal(title, price) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalPrice").textContent = price;
  const msg = encodeURIComponent(`Hello Prakash, I paid ${price} for "${title}". Here is my payment screenshot:`);
  document.getElementById("waLink").href = `https://wa.me{msg}`;
  document.getElementById("mailLink").href = `mailto:destinprakashitverse@gmail.com{encodeURIComponent("Payment: " + title)}&body=${msg}`;
  document.getElementById("payModal").classList.remove("hidden");
}

function loadQuiz() {
  const item = quizBank[qIndex];
  document.getElementById("quizQuestion").textContent = `Q${qIndex + 1}. ${item.q}`;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("quizOptions").innerHTML = item.opts.map((opt, i) =>
    `<button class="quiz-opt" onclick="checkAns(${i})">${opt}</button>`
  ).join("");
}

function checkAns(i) {
  const correct = quizBank[qIndex].ans;
  const fb = document.getElementById("quizFeedback");
  fb.textContent = i === correct ? "Correct! Great job." : `Incorrect. Correct answer: ${quizBank[qIndex].opts[correct]}`;
}

document.getElementById("searchInput").addEventListener("input", renderNotes);
document.querySelectorAll(".pill").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".pill").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderNotes();
}));
document.getElementById("closeModal").addEventListener("click", () => document.getElementById("payModal").classList.add("hidden"));
document.getElementById("themeToggle").addEventListener("click", () => document.body.classList.toggle("dark"));
document.getElementById("nextQuizBtn").addEventListener("click", () => { qIndex = (qIndex + 1) % quizBank.length; loadQuiz(); });

renderNotes();
loadQuiz();
