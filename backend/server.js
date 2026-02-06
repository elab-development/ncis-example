const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Read from env
const PORT = process.env.PORT || 4000;
const DATA_FILE = process.env.DATA_FILE || "/data/messages.json";

// Ensure file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

app.get("/api/messages", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

app.post("/api/messages", (req, res) => {
  const messages = JSON.parse(fs.readFileSync(DATA_FILE));
  messages.push({ text: req.body.text, time: new Date() });
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));
  res.sendStatus(201);
});

app.listen(PORT, () => console.log(`Backend on ${PORT}`));
