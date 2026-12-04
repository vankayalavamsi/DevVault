const newNoteBtn = document.getElementById("newNoteBtn");
const deleteNoteBtn = document.getElementById("deleteNoteBtn");

const noteList = document.getElementById("noteList");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");

const searchInput = document.getElementById("searchInput");
const noteCount = document.getElementById("noteCount");
const wordCount = document.getElementById("wordCount");
const lastSaved = document.getElementById("lastSaved");

let notes = JSON.parse(localStorage.getItem("myNotes")) || [];
let activeNoteId = null;
let saveTimer;

// Save notes to localStorage
function saveNotes() {
  localStorage.setItem("myNotes", JSON.stringify(notes));
}

// Format date
function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

// Update word count
function updateWordCount() {
  const text = noteContent.value.trim();

  const words = text
    ? text.split(/\s+/).length
    : 0;

  wordCount.textContent = `${words} ${words === 1 ? "word" : "words"}`;
}

// Update editor state
function updateEditor() {
  const activeNote = notes.find(note => note.id === activeNoteId);

  if (!activeNote) {
    noteTitle.value = "";
    noteContent.value = "";

    noteTitle.disabled = true;
    noteContent.disabled = true;
    deleteNoteBtn.disabled = true;

    noteTitle.placeholder = "Create a new note to get started";
    noteContent.placeholder = "Your writing will appear here...";

    lastSaved.textContent = "No note selected";
    wordCount.textContent = "0 words";
    return;
  }

  noteTitle.disabled = false;
  noteContent.disabled = false;
  deleteNoteBtn.disabled = false;

  noteTitle.placeholder = "Give your note a title...";
  noteContent.placeholder = "Start writing your thoughts here...";

  noteTitle.value = activeNote.title;
  noteContent.value = activeNote.content;

  lastSaved.textContent = "Note selected";
  updateWordCount();
}

// Render sidebar notes
function renderNotes() {
  noteList.replaceChildren();

  const searchTerm = searchInput.value.toLowerCase();

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm) ||
    note.content.toLowerCase().includes(searchTerm)
  );

  noteCount.textContent = notes.length;

  if (filteredNotes.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "empty-notes";

    emptyMessage.textContent = notes.length === 0
      ? "No notes yet. Create your first note!"
      : "No matching notes found.";

    noteList.appendChild(emptyMessage);
    return;
  }

  filteredNotes.forEach(note => {
    const li = document.createElement("li");
    li.className = "note-item";

    if (note.id === activeNoteId) {
      li.classList.add("active");
    }

    const title = document.createElement("h4");
    title.textContent = note.title || "Untitled Note";

    const preview = document.createElement("p");
    preview.textContent = note.content || "No content yet...";

    const date = document.createElement("small");
    date.textContent = formatDate(note.updatedAt);

    li.append(title, preview, date);

    li.addEventListener("click", () => {
      activeNoteId = note.id;
      updateEditor();
      renderNotes();
    });

    noteList.appendChild(li);
  });
}

// Create new note
function createNewNote() {
  const newNote = {
    id: Date.now().toString(),
    title: "",
    content: "",
    updatedAt: new Date().toISOString()
  };

  notes.unshift(newNote);

  activeNoteId = newNote.id;

  saveNotes();
  updateEditor();
  renderNotes();

  noteTitle.focus();
}

// Automatically save current note
function saveCurrentNote() {
  const activeNote = notes.find(note => note.id === activeNoteId);

  if (!activeNote) return;

  activeNote.title = noteTitle.value;
  activeNote.content = noteContent.value;
  activeNote.updatedAt = new Date().toISOString();

  saveNotes();
  renderNotes();

  lastSaved.textContent = "Saved just now ✓";
  updateWordCount();
}

// Debounced saving
function handleTyping() {
  lastSaved.textContent = "Saving...";

  clearTimeout(saveTimer);

  saveTimer = setTimeout(() => {
    saveCurrentNote();
  }, 400);
}

// Delete current note
function deleteCurrentNote() {
  if (!activeNoteId) return;

  const confirmed = confirm("Are you sure you want to delete this note?");

  if (!confirmed) return;

  notes = notes.filter(note => note.id !== activeNoteId);

  activeNoteId = null;

  saveNotes();

  updateEditor();
  renderNotes();
}

// Event listeners
newNoteBtn.addEventListener("click", createNewNote);

deleteNoteBtn.addEventListener("click", deleteCurrentNote);

noteTitle.addEventListener("input", handleTyping);

noteContent.addEventListener("input", handleTyping);

searchInput.addEventListener("input", renderNotes);

// Initial setup
if (notes.length > 0) {
  activeNoteId = notes[0].id;
}

updateEditor();
renderNotes();