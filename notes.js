// Clean Homepage Featured Hub Cards (No Prices / No Buy Buttons on Home)
const featuredHubs = [
  {
    badge: "NEC Registration Exam",
    title: "Computer Engineering License Notes",
    desc: "Chapter-wise formulas, key concepts, and PDF capsules covering all 10 NEC syllabus chapters.",
    metaLeft: "10 Chapters",
    metaRight: "Updated 2026",
    btnText: "Read Chapters →",
    link: "notes-license.html"
  },
  {
    badge: "Loksewa Aayog (PSC)",
    title: "IT Officer & Computer Engineer Notes",
    desc: "Structured technical notes, networking, DBMS, OS, and Nepal IT Act capsules for 4th–7th level.",
    metaLeft: "PSC Syllabus",
    metaRight: "Notes + PDFs",
    btnText: "Explore PSC Notes →",
    link: "notes-engineer-officer.html"
  },
  {
    badge: "Public Enterprise & Banking",
    title: "NRB, RBB, NEA & NTC IT Prep",
    desc: "Focused preparation materials for Banking IT, Nepal Electricity Authority, and Telecom exams.",
    metaLeft: "4 Exam Tracks",
    metaRight: "Syllabi & Notes",
    btnText: "Open Study Hub →",
    link: "notes-banking.html"
  },
  {
    badge: "Self-Assessment",
    title: "Interactive MCQ Mock Tests",
    desc: "Practice topic-wise objective tests for NEC License, PSC Technical, GK/IQ, and Computer Operator.",
    metaLeft: "Instant Score",
    metaRight: "Free Access",
    btnText: "Start Mock Test →",
    link: "mcq.html#nec"
  }
];

const grid = document.getElementById("featuredGrid");
if (grid) {
  grid.innerHTML = featuredHubs.map(item => `
    <div class="card">
      <span class="card-badge">${item.badge}</span>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <div class="card-meta">
        <span>${item.metaLeft}</span>
        <span style="color:var(--primary);">${item.metaRight}</span>
      </div>
      <div class="card-actions">
        <a href="${item.link}" class="btn-primary">${item.btnText}</a>
      </div>
    </div>
  `).join("");
}

// Keep modal close listener safe if modal exists in index.html
const closeBtn = document.getElementById("closeModal");
const payModal = document.getElementById("payModal");
if (closeBtn && payModal) {
  closeBtn.onclick = () => payModal.classList.add("hidden");
}
