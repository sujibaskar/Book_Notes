CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255),
  isbn VARCHAR(20),
  cover_url VARCHAR(255),
  rating INT,
  notes TEXT,
  date_read DATE
);

INSERT INTO books (title, author, isbn, cover_url, rating, notes, date_read)
VALUES
  ('Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', '9780747532743',
   'https://covers.openlibrary.org/b/isbn/9780747532743-M.jpg', 5,
   'A magical start to an epic series.', '2023-04-15'),

  ('1984', 'George Orwell', '9780451524935',
   'https://covers.openlibrary.org/b/isbn/9780451524935-M.jpg', 4,
   'A chilling dystopian novel about totalitarianism.', '2023-02-20'),

  ('Atomic Habits', 'James Clear', '9780735211292',
   'https://covers.openlibrary.org/b/isbn/9780735211292-M.jpg', 5,
   'Excellent book on building better habits.', '2024-01-10');