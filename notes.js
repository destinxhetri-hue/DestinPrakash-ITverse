const resourcesData = [
  {
    category: "notes",
    badge: "Study Notes • NEC License",
    title: "Computer Engineering NEC License Capsule",
    meta: "85 Pages • PDF",
    price: "NPR 150",
    isFree: false,
    description: "Complete formula sheets, digital logic, OS, DBMS, and architecture summaries for NEC exam prep.",
    link: "https://google.com"
  },
  {
    category: "notes",
    badge: "Study Notes • Loksewa IT",
    title: "Computer Operator & IT Officer Master Notes",
    meta: "64 Pages • PDF",
    price: "NPR 120",
    isFree: false,
    description: "MS Office shortcuts, networking protocols, SQL queries, and Nepal IT Act highlights.",
    link: "https://google.com"
  },
  {
    category: "syllabus",
    badge: "Official Syllabus • Free",
    title: "NEC Computer Engineering License Syllabus (2082/83)",
    meta: "Official PDF",
    price: "Free",
    isFree: true,
    description: "Chapter-wise marks distribution and official subject list issued by Nepal Engineering Council.",
    link: "https://nec.gov.np"
  },
  {
    category: "syllabus",
    badge: "Official Syllabus • PSC",
    title: "Loksewa Sahayak Computer Operator & IT Officer Syllabus",
    meta: "PSC PDF",
    price: "Free",
    isFree: true,
    description: "First & second paper syllabus including practical skill test pattern for Public Service Commission.",
    link: "https://psc.gov.np"
  },
  {
    category: "courses",
    badge: "Online Crash Course",
    title: "NEC License 30-Day Intensive Revision Track",
    meta: "PDFs + 500 MCQs",
    price: "NPR 250",
    isFree: false,
    description: "Structured daily study plan, chapter-wise PDF bundles, and full-length mock practice sets.",
    link: "https://google.com"
  },
  {
    category: "notes",
    badge: "Free Sample • BSc CSIT",
    title: "Operating Systems & Deadlocks Quick Capsule",
    meta: "24 Pages • PDF",
    price: "Free",
    isFree: true,
    description: "CPU scheduling numericals, paging, segmentation, and Banker's algorithm solved examples.",
    link: "https://google.com"
  }
];

const quizBank = [
  { q: "Which scheduling algorithm gives the minimum average waiting time?", opts: ["FCFS", "SJF (Shortest Job First)", "Round Robin", "Priority"], ans: 1 },
  { q: "Which normal form eliminates transitive functional dependency?", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 2 },
  { q: "Which OSI layer is responsible for logical addressing and routing?", opts: ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"], ans: 1 },
  { q: "In MS Excel, which function counts cells that meet a given condition?", opts: ["COUNT()", "COUNTA()", "COUNTIF()", "SUMIF()"], ans: 2 }
];

let activeTab = "all";
let qIdx = 0, score = 0, total = 0, locked = false;

function renderResources() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const grid = document.getElementById("resourceGrid");
  const list = resourcesData.filter(item => {
    const tabOk = activeTab === "all" || item.category === activeTab;
    const textOk = item.title.toLowerCase().includes(q) || item.badge.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    return tabOk && textOk;
  });

  grid.innerHTML = list.map(item => `
    <div class="card">
      <span class="card-badge">${item.badge}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="card-meta"><span>${item.meta}</span><span>${item.price}</span></div>
      <div class="card-actions">
        <a href="${item.link}" target="_blank" class="btn-outline">${item.isFree ? "Download Free" : "Free Sample"}</a>
        ${!item.isFree ? `<button class="btn-primary" onclick="openPayModal('${item.title}', '${item.price}')">Buy / Enroll</button>` : ""}
      </div>
    </div>
  `).join("");
}

function openPayModal(title, price) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalPrice").textContent = price;
  const msg = encodeURIComponent(`Hello Prakash, I paid ${price} for "${title}". Here is my payment screenshot:`);
  document.getElementById("waLink").href = `https://wa.me{msg}`;
  document.getElementById("mailLink").href = `mailto:destinprakashitverse@gmail.com{encodeURIComponent("Order: " + title)}&body=${msg}`;
  document.getElementById("payModal").classList.remove("hidden");
}

function renderQuiz() {
  locked = false;
  const cur = quizBank[qIdx];
  document.getElementById("quizQ").textContent = `Q${qIdx + 1}. ${cur.q}`;
  document.getElementById("quizMsg").textContent = "";
  document.getElementById("quizOpts").innerHTML = cur.opts.map((o, i) => `<button class="quiz-opt" onclick="ansQuiz(${i})">${o}</button>`).join("");
}

function ansQuiz(i) {
  if (locked) return;
  locked = true;
  total++;
  const right = quizBank[qIdx].ans;
  const msg = document.getElementById("quizMsg");
  if (i === right) { score++; msg.textContent = "✅ Correct!"; }
  else { msg.textContent = `❌ Incorrect. Answer: ${quizBank[qIdx].opts[right]}`; }
  document.getElementById("scoreBadge").textContent = `Score: ${score} / ${total}`;
}

// Event Listeners
document.getElementById("searchInput").addEventListener("input", renderResources);
document.querySelectorAll(".tab-btn").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeTab = btn.dataset.tab;
  renderResources();
}));
document.getElementById("techModeBtn").addEventListener("click", () => document.body.classList.toggle("tech-mode"));
document.getElementById("closeModal").addEventListener("click", () => document.getElementById("payModal").classList.add("hidden"));
document.getElementById("nextQBtn").addEventListener("click", () => { qIdx = (qIdx + 1) % quizBank.length; renderQuiz(); });

// Typing Speed Tool
let startTime = null;
document.getElementById("typingInput").addEventListener("input", (e) => {
  if (!startTime) startTime = Date.now();
  const words = e.target.value.trim().split(/\s+/).filter(Boolean).length;
  const mins = (Date.now() - startTime) / 60000;
  const wpm = mins > 0 ? Math.round(words / mins) : 0;
  document.getElementById("typingResult").textContent = `Speed: ${wpm} WPM`;
});

// Percentage Tool
document.getElementById("calcPctBtn").addEventListener("click", () => {
  const obt = parseFloat(document.getElementById("obtMarks").value);
  const tot = parseFloat(document.getElementById("totMarks").value);
  document.getElementById("pctResult").textContent = (tot > 0 && !isNaN(obt)) ? `Result: ${((obt / tot) * 100).toFixed(2)}%` : "Enter valid marks";
});

renderResources();
renderQuiz();
