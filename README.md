📘 Book Notes Web App

A simple Book Notes Management Application built with Node.js, Express, PostgreSQL, and EJS templates.
It allows users to add, edit, delete, and search books they’ve read, along with ratings and personal notes.

🚀 Features

📚 Add new books with title, author, rating, notes, and reading date

✏️ Edit existing book details

❌ Delete books from the list

🔍 Search for a book by title or author

🖼️ Automatically fetches book cover using ISBN (from Open Library API)

🧰 Tech Stack

Backend: Node.js, Express.js

Database: PostgreSQL

Frontend: EJS templates, CSS (inside public/ folder)

API Used: Open Library Covers API

🗂️ Project Structure

booknotes-app/
│
├── index.js              # Main server file
├── books_only.sql        # Database schema + sample data
├── package.json
│
├── views/                # EJS templates
│   ├── index.ejs
│   ├── addBook.ejs
│   ├── editBook.ejs
│   └── bookDetails.ejs
│
└── public/               # Static assets (CSS, images)

