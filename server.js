const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
app.use(express.json());

// ensure data directory
const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const messagesFile = path.join(dataDir, "messages.json");
if (!fs.existsSync(messagesFile))
  fs.writeFileSync(messagesFile, JSON.stringify([]));

// helper to read/write messages
function readMessages() {
  try {
    return JSON.parse(fs.readFileSync(messagesFile));
  } catch (e) {
    return [];
  }
}
function writeMessages(arr) {
  fs.writeFileSync(messagesFile, JSON.stringify(arr, null, 2));
}

// serve static site files
app.use("/site", express.static(path.join(__dirname, "site")));

// API endpoint for contact form: persists messages to data/messages.json
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message)
    return res.status(400).json({ error: "Missing fields" });
  const msg = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
    read: false,
  };
  const all = readMessages();
  all.unshift(msg);
  writeMessages(all);
  console.log("Saved contact message:", { name, email });
  return res.json({ success: true });
});

// Admin API to list messages. Protected by ADMIN_KEY env var.
// Set ADMIN_KEY to a secret value and provide it to the admin UI as ?key=SECRET
app.get("/api/admin/messages", (req, res) => {
  const key = req.query.key || req.headers["x-admin-key"];
  if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY)
    return res.status(401).json({ error: "Unauthorized" });
  const all = readMessages();
  res.json(all);
});

// Admin can mark a message as read
app.post("/api/admin/mark-read", (req, res) => {
  const key = req.query.key || req.headers["x-admin-key"];
  if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY)
    return res.status(401).json({ error: "Unauthorized" });
  const { id } = req.body || {};
  if (!id) return res.status(400).json({ error: "Missing id" });
  const all = readMessages();
  const idx = all.findIndex((m) => m.id === id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  all[idx].read = true;
  writeMessages(all);
  res.json({ success: true });
});

// Admin static UI
app.get("/admin", (req, res) => {
  // preserve query string so ?key=SECRET is forwarded to the admin UI
  const qs = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
  res.redirect(`/site/admin.html${qs}`);
});

// fallback: open site index
app.get("/", (req, res) => res.redirect("/site/index.html"));

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`Server running at http://localhost:${port}`),
);
