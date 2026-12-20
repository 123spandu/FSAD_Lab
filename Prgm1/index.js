const express = require('express');
const app = express();
app.use(express.json());

let books = [
    { id: 1, name: 'Harry Potter', author: 'J K Rowling', price: '25$' },
    { id: 2, name: 'Lord of the Rings', author: 'Tolkien', price: '50$' }
];

app.get('/books', (req, res) => res.json(books));

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    book ? res.json(book) : res.status(404).send('Book not found');
});

app.post('/books', (req, res) => {
    const book = { id: books.length + 1, ...req.body };
    books.push(book);
    res.status(201).json(book);
});

app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (!book) return res.status(404).send('Book not found');
    Object.assign(book, req.body);
    res.json(book);
});

app.delete('/books/:id', (req, res) => {
    books = books.filter(b => b.id != req.params.id);
    res.send('Book deleted');
});

app.listen(3000, () => console.log('Server running on port 3000'));