require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());

let notes = [
  { id: 1, subject: "Note 1", text: "Yello world!" },
  { id: 2, subject: "Note 2", text: "somemore boring contents" }
];

app.get("/notes", (req, res) => {
  res.status(200).json(notes); // Send array as JSON
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: "Server error!" });
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Note-Taking API is running at http://localhost:${PORT}`);
});
