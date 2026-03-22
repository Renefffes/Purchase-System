const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let purchases = "enabled";

// Set purchases status
app.post("/set", (req, res) => {
  const { purchases: value } = req.body;

  if (value !== "enabled" && value !== "disabled") {
    return res.status(400).json({ error: "purchases must be 'enabled' or 'disabled'." });
  }

  purchases = value;
  res.json({ purchases });
});

// Read purchases status
app.get("/get", (req, res) => {
  res.json({ purchases });
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));