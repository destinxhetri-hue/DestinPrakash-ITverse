const catalog = [
  { type: "notes", tag: "NEC License", title: "Computer Engineering Formula Capsule", pages: "85 Pages", price: "NPR 150", free: false, desc: "Core formulas and summaries across all 10 NEC chapters.", url: "https://google.com" },
  { type: "notes", tag: "Loksewa IT", title: "Computer Operator & Officer Notes", pages: "64 Pages", price: "NPR 120", free: false, desc: "MS Office, networking, SQL queries, and Nepal IT Act.", url: "https://google.com" },
  { type: "notes", tag: "Free Sample", title: "Operating Systems Quick Summary", pages: "24 Pages", price: "Free", free: true, desc: "CPU scheduling, deadlocks, and memory paging examples.", url: "https://google.com" },
  { type: "syllabus", tag: "NEC Official", title: "NEC Computer Engineering Syllabus", pages: "Official PDF", price: "Free", free: true, desc: "Official chapter weightage and exam blueprint.", url: "https://nec.gov.np" },
  { type: "syllabus", tag: "PSC Official", title: "Loksewa IT Officer & Operator Syllabus", pages: "Official PDF", price: "Free", free: true, desc: "Written paper and practical skill test syllabus.", url: "https://psc.gov.np" },
  { type: "courses", tag: "Prep Course", title: "30-Day NEC Intensive Revision Track", pages: "PDFs + MCQs", price: "NPR 250", free: false, desc: "Structured daily study plan and mock test bundle.", url: "https://google.com" }
];

const questions = [
  { q: "Which scheduling algorithm gives minimum average waiting time?", opts: ["FCFS", "SJF", "Round Robin", "Priority"], ans: 1 },
  { q: "Which normal form removes transitive dependency?", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 2 },
  { q: "Which OSI layer handles logical addressing and routing?", opts: ["Data Link", "Network", "Transport", "Session"], ans: 1 },
  { q: "Which Excel function counts cells matching a condition?", opts: ["COUNT()", "COUNTA()", "COUNTIF()", "SUMIF()"], ans: 2 }
];

function drawCards(containerId, filterType) {
  const box = document.getElementById(containerId);
  if (!box) return;
  const searchEl = document.getElementById("searchInput");
  const term = searchEl ? searchEl.value.toLowerCase() : "";
  const items = catalog.filter(i => {
    const typeMatch = filterType === "all" || i.type === filterType || (filterType === "featured" && i.type !== "syllabus");
    const textMatch = i.title.toLowerCase().includes(term) || i.tag.toLowerCase().includes(term);
    return typeMatch && textMatch;
  });
  box.innerHTML = items.map(i => `
    <div class="card">
      <span class="card-badge">${i.tag}</span>
      <h3>${i.title}</h3>
      <p>${i.desc}</p>
      <div class="card-meta"><span>${i.pages}</span><span>${i.price}</span></div>
      <div class="card-actions">
        <a href="${i.url}" target="_blank" class="btn-outline">${i.free ? "Download Free" : "Free Sample"}</a>
        ${!i.free ? `<button class="btn-primary" onclick="buyItem('${i.title}','${i.price}')">Buy / Enroll</button>` : ""}
      </div>
    </div>`).join("");
}

function buyItem(title, price) {
  const modal = document.getElementById("payModal");
  if (!modal) return;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalPrice").textContent = price;
  const msg = encodeURIComponent(`Hello Prakash, I paid ${price} for "${title}". Here is my screenshot:`);
  document.getElementById("waLink").href = `https://wa.me{msg}`;
  document.getElementById("mailLink").href = `mailto:destinprakashitverse@gmail.com{encodeURIComponent("Order: " + title)}&body=${msg}`;
  modal.classList.remove("hidden");
}

// Initialize Page-Specific Sections
drawCards("featuredGrid", "featured");
drawCards("notesGrid", "all");
drawCards("syllabusGrid", "syllabus");

const searchInput = document.getElementById("searchInput");
if (searchInput) searchInput.addEventListener("input", () => drawCards("notesGrid", "all"));

const closeBtn = document.getElementById("closeModal");
if (closeBtn) closeBtn.addEventListener("click", () => document.getElementById("payModal").classList.add("hidden"));

// MCQ Engine (Runs on mcq.html)
let idx = 0, score = 0, count = 0, done = false;
function loadMCQ() {
  const qEl = document.getElementById("quizQ");
  if (!qEl) return;
  done = false;
  const item = questions[idx];
  qEl.textContent = `Q${idx + 1}. ${item.q}`;
  document.getElementById("quizMsg").textContent = "";
  document.getElementById("quizOpts").innerHTML = item.opts.map((o, k) => `<button class="quiz-opt" onclick="pickMCQ(${k})">${o}</button>`).join("");
}
function pickMCQ(k) {
  if (done) return;
  done = true; count++;
  const right = questions[idx].ans;
  const msg = document.getElementById("quizMsg");
  if (k === right) { score++; msg.textContent = "✅ Correct!"; }
  else { msg.textContent = `❌ Incorrect. Answer: ${questions[idx].opts[right]}`; }
  document.getElementById("scoreBadge").textContent = `Score: ${score} / ${count}`;
}
loadMCQ();
const nextBtn = document.getElementById("nextQBtn");
if (nextBtn) nextBtn.addEventListener("click", () => { idx = (idx + 1) % questions.length; loadMCQ(); });

// Tools Engine (Runs on tools.html)
let t0 = null;
const tInput = document.getElementById("typingInput");
if (tInput) {
  tInput.addEventListener("input", e => {
    if (!t0) t0 = Date.now();
    const words = e.target.value.trim().split(/\s+/).filter(Boolean).length;
    const mins = (Date.now() - t0) / 60000;
    document.getElementById("typingResult").textContent = `Speed: ${mins > 0 ? Math.round(words / mins) : 0} WPM`;
  });
}
const pctBtn = document.getElementById("calcPctBtn");
if (pctBtn) {
  pctBtn.addEventListener("click", () => {
    const o = parseFloat(document.getElementById("obtMarks").value);
    const t = parseFloat(document.getElementById("totMarks").value);
    document.getElementById("pctResult").textContent = (t > 0 && !isNaN(o)) ? `Result: ${((o / t) * 100).toFixed(2)}%` : "Enter valid marks";
  });
}
