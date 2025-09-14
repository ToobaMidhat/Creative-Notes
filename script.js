const notesContainer = document.getElementById("notesContainer");
const addNoteBtn = document.getElementById("addNoteBtn");
const searchInput = document.getElementById("searchInput");
const darkModeToggle = document.getElementById("darkModeToggle");

function loadNotes() {
    notesContainer.innerHTML = "";
    const notes = JSON.parse(localStorage.getItem("notes") || "[]");
    notes.forEach((note, index) => {
        if (note.title.toLowerCase().includes(searchInput.value.toLowerCase())) {
            const card = document.createElement("div");
            card.classList.add("note-card");
            card.style.borderColor = note.color;

            card.innerHTML = `
                <button class="delete-btn" onclick="deleteNote(${index}, event)">🗑</button>
                <h3>${note.title}</h3>
                <p>${note.preview}</p>
            `;

            card.addEventListener("click", (e) => {
                if (!e.target.classList.contains("delete-btn")) {
                    card.classList.add("opening");
                    setTimeout(() => {
                        window.location.href = `note.html?id=${index}`;
                    }, 300);
                }
            });

            notesContainer.appendChild(card);
        }
    });
}

function deleteNote(index, e) {
    e.stopPropagation(); // Prevent note opening
    let notes = JSON.parse(localStorage.getItem("notes") || "[]");
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}

searchInput.addEventListener("input", loadNotes);
addNoteBtn.addEventListener("click", () => {
    window.location.href = "note.html";
});

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark"));
});

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
}

loadNotes();
