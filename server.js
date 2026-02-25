const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());

// serve static site files
app.use("/site", express.static(path.join(__dirname, "site")));

// simple API endpoint for contact form
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message)
    return res.status(400).json({ error: "Missing fields" });
  // In a real app, you'd persist or email this. For now, log to console.
  console.log("Contact form submission:", { name, email, message });
  return res.json({ success: true });
});

// fallback: open site index
app.get("/", (req, res) => res.redirect("/site/index.html"));

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`Server running at http://localhost:${port}`),
);
