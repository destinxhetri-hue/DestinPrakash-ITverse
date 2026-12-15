// =========================================================
// ADD OR EDIT YOUR NOTES HERE (Copy-paste a block to add more)
// =========================================================
const notesData = [
  {
    title: "Computer Architecture & Organization",
    subject: "BSc CSIT / BIT / BCA",
    pages: "48 Pages • Handwritten + Diagrams",
    description: "Complete unit-wise notes covering ALU design, pipelining, memory hierarchy, and past exam solutions.",
    price: "NPR 150",
    isFree: false,
    sampleLink: "https://google.com"
  },
  {
    title: "C Programming Complete Cheat Sheet",
    subject: "Programming",
    pages: "15 Pages • PDF",
    description: "Free quick-reference guide covering pointers, arrays, structures, file handling, and common viva questions.",
    price: "Free",
    isFree: true,
    sampleLink: "https://google.com"
  },
  {
    title: "Database Management System (DBMS)",
    subject: "IT / Loksewa Computer Operator",
    pages: "60 Pages • Typed PDF",
    description: "Detailed notes on ER diagrams, normalization (1NF–BCNF), SQL queries, transactions, and concurrency control.",
    price: "NPR 200",
    isFree: false,
    sampleLink: "https://google.com"
  }
];

// =========================================================
// WEBSITE LOGIC (No need to edit below this line)
// =========================================================
const notesGrid = document.getElementById("notesGrid");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const modal = document.getElementById("paymentModal");

function renderNotes() {
  const query = searchInput.value.toLowerCase();
  const filter = filterSelect.value;

  const filtered = notesData.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(query) ||
      note.subject.toLowerCase().includes(query) ||
      note.description.toLowerCase().includes(query);

    const matchesFilter =
      filter === "all" ||
      (filter === "free" && note.isFree) ||
      (filter === "paid" && !note.isFree);

    return matchesSearch && matchesFilter;
  });

  notesGrid.innerHTML = filtered
    .map(
      (note) => `
      <div class="note-card">
        <div>
          <span class="badge">${note.subject}</span>
          <h3>${note.title}</h3>
          <p class="note-meta">${note.pages}</p>
          <p>${note.description}</p>
        </div>
        <div class="note-footer">
          <span class="price ${note.isFree ? "free" : ""}">${note.price}</span>
          <div class="card-actions">
            <a href="${note.sampleLink}" target="_blank" class="btn-secondary">
              ${note.isFree ? "Download Free" : "Free Sample"}
            </a>
            ${
              !note.isFree
                ? `<button class="btn-buy" onclick="openPaymentModal('${note.title}', '${note.price}')">Buy Note</button>`
                : ""
            }
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openPaymentModal(title, price) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalPrice").innerText = price;

  const message = encodeURIComponent(
    `Hello Prakash, I have paid ${price} for "${title}" on DestinPrakash ITverse. Here is my payment screenshot:`
  );
  document.getElementById("whatsappLink").href = `https://wa.me{message}`;
  document.getElementById("emailLink").href = `mailto:destinxhetri@gmail.com Purchase: ${encodeURIComponent(title)}&body=${message}`;

  modal.style.display = "flex";
}

document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

searchInput.addEventListener("input", renderNotes);
filterSelect.addEventListener("change", renderNotes);

renderNotes();
