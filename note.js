const noteTitle = document.getElementById("noteTitle");
const noteColor = document.getElementById("noteColor");
const noteContent = document.getElementById("noteContent");
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const saveNoteBtn = document.getElementById("saveNoteBtn");

let noteIndex = new URLSearchParams(window.location.search).get("id");
let notes = JSON.parse(localStorage.getItem("notes") || "[]");
let imageData = "";

if (noteIndex !== null && notes[noteIndex]) {
    const note = notes[noteIndex];
    noteTitle.value = note.title;
    noteColor.value = note.color;
    noteContent.value = note.content;
    imageData = note.image || "";
    updatePreview();
}

noteContent.addEventListener("input", updatePreview);
imageInput.addEventListener("change", handleImageUpload);

function updatePreview() {
    const markdown = marked.parse(noteContent.value);
    const imgTag = imageData ? `<img src="${imageData}" style="max-width:100%;">` : "";
    preview.innerHTML = `<h2 style="color:${noteColor.value}">${noteTitle.value}</h2>${markdown}${imgTag}`;
}

function handleImageUpload() {
    const file = imageInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = () => {
            imageData = reader.result;
            updatePreview();
        };
        reader.readAsDataURL(file);
    }
}

saveNoteBtn.addEventListener("click", () => {
    const newNote = {
        title: noteTitle.value || "Untitled",
        color: noteColor.value,
        content: noteContent.value,
        preview: noteContent.value.substring(0, 50) + "...",
        image: imageData
    };

    if (noteIndex !== null) {
        notes[noteIndex] = newNote;
    } else {
        notes.push(newNote);
    }

    localStorage.setItem("notes", JSON.stringify(notes));

    // Save animation
    saveNoteBtn.innerText = "✅ Saved!";
    saveNoteBtn.style.background = "green";
    setTimeout(() => {
        window.location.href = "index.html";
    }, 500);
});
