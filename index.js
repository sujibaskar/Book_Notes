import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

// PostgreSQL client setup
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "Book",      // ensure this DB exists
  password: "boat0981234567",
  port: 5433,            // adjust if your Postgres port is different
});

db.connect().catch(err => {
  console.error("Failed to connect to DB:", err);
  process.exit(1);
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// Home page: list all books
app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM books ORDER BY id");
    const books = result.rows;
    res.render("index", { books });
  } catch (err) {
    console.error("Error fetching books:", err);
    res.send("Error loading books");
  }
});

// Add a new book (POST)
app.post("/add", async (req, res) => {
  const { title, author, rating, notes, date_read, isbn } = req.body;
  let cover_url = isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg` : "";

  try {
    await db.query(
      "INSERT INTO books (title, author, rating, notes, date_read, cover_url) VALUES ($1, $2, $3, $4, $5, $6)",
      [title, author, rating, notes, date_read, cover_url]
    );
    res.redirect("/");
  } catch (err) {
    console.error("Error adding book:", err);
    res.send("Error in adding the book");
  }
});

// Show edit form
app.get("/edit/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM books WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.redirect("/");
    }
    const book = result.rows[0];
    res.render("edit_bk", { book });
  } catch (err) {
    console.error("Error loading book for edit:", err);
    res.send("Error loading edit page");
  }
});

// Handle edit submission
app.post("/edit/:id", async (req, res) => {
  const { id } = req.params;
  const { title, author, rating, notes, date_read } = req.body;

  try {
    await db.query(
      "UPDATE books SET title = $1, author = $2, rating = $3, notes = $4, date_read = $5 WHERE id = $6",
      [title, author, rating, notes, date_read, id]
    );
    res.redirect("/");
  } catch (err) {
    console.error("Error updating book:", err);
    res.send("Error updating book");
  }
});

// Delete confirmation page
app.get("/delete/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM books WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.redirect("/");
    }
    const book = result.rows[0];
    res.render("delete_bk", { book });
  } catch (err) {
    console.error("Error loading delete page:", err);
    res.send("Error loading delete confirmation");
  }
});

// Perform delete
app.post("/delete/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM books WHERE id = $1", [id]);
    res.redirect("/");
  } catch (err) {
    console.error("Error deleting book:", err);
    res.send("Error deleting book");
  }
});

// Detail / view a single book
app.get("/detail/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM books WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.redirect("/");
    }
    const book = result.rows[0];
    res.render("detail", { book });
  } catch (err) {
    console.error("Error fetching book detail:", err);
    res.send("Error viewing book");
  }
});

// Search by title or author
app.get("/search", async (req, res) => {
  const { query } = req.query;  // name matches your input’s name attribute
  try {
    const wildcard = `%${query}%`;
    const result = await db.query(
      "SELECT * FROM books WHERE title ILIKE $1 OR author ILIKE $1",
      [wildcard]
    );
    const books = result.rows;
    res.render("index", { books });
  } catch (err) {
    console.error("Error searching book:", err);
    res.send("Error searching book");
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
