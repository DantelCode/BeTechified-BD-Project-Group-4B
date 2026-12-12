require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

// The temporerary in-memory storage for the notes
let notes = [
  { id: 1, subject: "Note 1", text: "Hello world!" },
  { id: 2, subject: "Fun Ideas", text: "Brainstorm a spontaneous adventure and add plenty of snacks!" }
];

// Get all notes
app.get("/notes", (req, res) => {
  res.status(200).json(notes);
});

// Get one note
app.get("/notes/:id", (req, res) => {
  const id = Number(req.params.id); // ID parameter is converted to a number to match the notes array's numeric IDs.
  const note = notes.find((item) => item.id === id); // Find the note with the matching ID.

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  return res.status(200).json(note);
});

// Create a note
app.post("/notes", (req, res) => {
  const { subject, text } = req.body; // Destructure the subject and text from the request body.

  if (!subject || !text) {
    return res.status(400).json({ message: "Subject and text are required" });
  }

  const newNote = { id: notes.length + 1, subject, text };
  notes.push(newNote);

  return res.status(201).json(newNote);
});

// Update a note
app.patch("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  const { subject, text } = req.body;

  // Reject the request if neither subject nor text is provided
  if (!subject && !text) {
    return res.status(400).json({ message: "Subject and text cannot be empty" });
  }

  // Update the note with the new values, only if they are provided in the request body
  Object.assign(note, { ...(subject !== undefined && { subject }), ...(text !== undefined && { text }) });

  return res.status(200).json(note);
});

// Delete a note
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const initialLength = notes.length; // count the initial length of the notes array before deletion

  notes = notes.filter((note) => note.id !== id); // Find and remove the note with the matching ID

  if (notes.length === initialLength) {
    return res.status(404).json({ message: "Note not found" });
  }

  // Reorganize the IDs of the remaining notes to ensure they are sequential after deletion
  notes.forEach((note, index) => {
    note.id = index + 1;
  });

  return res.status(200).json({ message: "Note deleted successfully" });
});

// Handle unexpected server errors
app.use((error, _req, res, _next) => {
  console.error(error);
  return res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT;
if (!PORT) {
  console.log("No .env file containing PORT has been found.");
  return;
} else {
  app.listen(PORT, () => {
    console.log(`Note-Taking API is running at http://localhost:${PORT}`);
  });
}