let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNote() {
  const title = document.getElementById("noteTitle").value;
  const text = document.getElementById("noteText").value;

  if (title.trim() === "" && text.trim() === "") {
    alert("Please write something first.");
    return;
  }

  const note = {
    id: Date.now(),
    title: title,
    text: text,
  };

  notes.push(note);

  localStorage.setItem("notes", JSON.stringify(notes));

  document.getElementById("noteTitle").value = "";
  document.getElementById("noteText").value = "";

  displayNotes();
}

function displayNotes() {
  const notesContainer = document.getElementById("notes");

  notesContainer.innerHTML = "";

  notes.forEach(function (note) {
    const noteElement = document.createElement("div");

    noteElement.className = "note";

    const titleElement = document.createElement("h3");
    titleElement.textContent = note.title;

    const textElement = document.createElement("p");
    textElement.textContent = note.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
      deleteNote(note.id);
    };

    noteElement.appendChild(titleElement);
    noteElement.appendChild(textElement);
    noteElement.appendChild(deleteButton);

    notesContainer.appendChild(noteElement);
  });
}

function deleteNote(id) {
  notes = notes.filter(function (note) {
    return note.id !== id;
  });

  localStorage.setItem("notes", JSON.stringify(notes));

  displayNotes();
}

displayNotes();
