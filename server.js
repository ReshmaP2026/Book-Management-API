
const express = require('express');

const app = express();
app.use(express.json());

// Temporary book storage
let books = [
    { id: 1, title: "Wings of Fire", author: "A.P.J. Abdul Kalam" },
    { id: 2, title: "The Alchemist", author: "Paulo Coelho" }
];

// 1. GET - View all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// 2. POST - Add a new book
app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    const newBook = {
        id: books.length
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        title,
        author
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});

// 3. PUT - Update a book
app.put('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    book.title = title;
    book.author = author;

    res.status(200).json({
        message: "Book updated successfully",
        book
    });
});

// 4. DELETE - Delete a book
app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json({
        message: "Book deleted successfully",
        book: deletedBook[0]
    });
});

// Start server
app.listen(3000, () => {
    console.log('Book Management API running on port 3000');
});
