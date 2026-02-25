import { useState, useEffect } from "react";

function App() {
  // Array of colors for note backgrounds
  const colors = ["#f06292", "#ba68c8", "#ffd54f", "#4fc3f7", "#aed581"];

  // State for the list of notes
  const [notes, setNotes] = useState([]);
  // State for the text of the new note
  const [text, setText] = useState("");
  // State for the selected color for the new note
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  // State for the search query
  const [search, setSearch] = useState("");

  // Effect to load notes from local storage when the component mounts
  useEffect(() => {
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  // Effect to save notes to local storage whenever the notes state changes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Function to add a new note
  const addNote = () => {
    // Prevent adding empty notes
    if (!text.trim()) return;

    // Add the new note to the beginning of the notes array
    setNotes([
      {
        id: Date.now(),
        text,
        color: selectedColor,
      },
      ...notes,
    ]);

    // Clear the text input
    setText("");
  };

  // Filter notes based on the search query
  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(search.toLowerCase())
  );

  // Function to delete a note
  const deleteNote = (id) => {
    // Filter out the note with the specified id
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="app">
      <h2>NotesApp</h2>

      {/* Search input */}
      <input
        className="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Note input section */}
      <div className="note-input">
        <textarea
          placeholder="Enter your note here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onInput={(e) => {
            // Auto-resize the textarea based on content
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
          }}
        />

        <div className="bottom">
          {/* Color palette */}
          <div className="colors">
            {colors.map((color) => (
              <span
                key={color}
                className={`color ${
                  selectedColor === color ? "active" : ""
                }`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>

          {/* Add note button */}
          <button onClick={addNote}>ADD</button>
        </div>
      </div>

      {/* Note list section */}
      <div className="note-list">
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className="note-card"
            style={{ backgroundColor: note.color }}
          >
            <div className="note-text">{note.text}</div>

            {/* Delete note button */}
            <button
              className="delete-btn"
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
