const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const PORT = 3000;

// Middleware & Static Files
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// DB Connection
mongoose
  .connect("mongodb://localhost:27017/Simple_Blog_App")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

// Model
const User = require("./models/User");

// Routes

// Show create blog form
app.get("/", (req, res) => res.render("index"));

// Handle blog creation
app.post("/create", async (req, res) => {
  const { name, email, image, content } = req.body;
  await User.create({ name, email, image, content });
  res.redirect("/read");
});

// View all blogs
app.get("/read", async (req, res) => {
  const users = await User.find();
  res.render("read", { users });
});

// View single blog details
app.get("/read/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render("details", { user });
});

// Show edit form
app.get("/edit/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render("edit", { user });
});

// Handle update
app.post("/edit/:id", async (req, res) => {
  const { name, email, image, content } = req.body;
  await User.findByIdAndUpdate(req.params.id, { name, email, image, content });
  res.redirect("/read");
});

// Delete
app.get("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect("/read");
});

// Search

app.get("/search", async (req, res) => {
  const keyword = req.query.q;
  const users = await User.find({
    $or: [
      { name: { $regex: keyword, $options: "i" } },
      { email: { $regex: keyword, $options: "i" } },
      { content: { $regex: keyword, $options: "i" } },
    ],
  });
  res.render("read", { users });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
