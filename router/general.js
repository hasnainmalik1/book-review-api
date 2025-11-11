const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Task 6: Register a new user
public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (!isValid(username)) {
            users.push({ "username": username, "password": password });
            return res.status(200).json({ message: "User successfully registered. Now you can login" });
        } else {
            return res.status(404).json({ message: "User already exists!" });
        }
    }
    return res.status(404).json({ message: "Unable to register user." });
});

// Task 1: Get the book list available in the shop
public_users.get('/', function (req, res) {
    res.send(JSON.stringify(books, null, 4));
});

// Task 10: Get all books using async callback function
public_users.get('/async', async function (req, res) {
    try {
        // Simulate async operation
        const getBooks = () => {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve(books);
                }, 100);
            });
        };
        
        const allBooks = await getBooks();
        res.send(JSON.stringify(allBooks, null, 4));
    } catch (error) {
        res.status(500).json({ message: "Error fetching books" });
    }
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    if (books[isbn]) {
        res.send(books[isbn]);
    } else {
        res.status(404).json({ message: "Book not found" });
    }
});

// Task 11: Get book details based on ISBN using Promises
public_users.get('/isbn-promise/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    
    const getBookByISBN = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (books[isbn]) {
                resolve(books[isbn]);
            } else {
                reject("Book not found");
            }
        }, 100);
    });

    getBookByISBN
        .then(book => res.send(book))
        .catch(error => res.status(404).json({ message: error }));
});

// Task 3: Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    let booksByAuthor = [];
    
    for (let key in books) {
        if (books[key].author.toLowerCase() === author.toLowerCase()) {
            booksByAuthor.push(books[key]);
        }
    }
    
    if (booksByAuthor.length > 0) {
        res.send(JSON.stringify(booksByAuthor, null, 4));
    } else {
        res.status(404).json({ message: "No books found by this author" });
    }
});

// Task 12: Get book details based on author using Promises
public_users.get('/author-promise/:author', function (req, res) {
    const author = req.params.author;
    
    const getBooksByAuthor = new Promise((resolve, reject) => {
        setTimeout(() => {
            let booksByAuthor = [];
            for (let key in books) {
                if (books[key].author.toLowerCase() === author.toLowerCase()) {
                    booksByAuthor.push(books[key]);
                }
            }
            if (booksByAuthor.length > 0) {
                resolve(booksByAuthor);
            } else {
                reject("No books found by this author");
            }
        }, 100);
    });

    getBooksByAuthor
        .then(bookList => res.send(JSON.stringify(bookList, null, 4)))
        .catch(error => res.status(404).json({ message: error }));
});

// Task 4: Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    let booksByTitle = [];
    
    for (let key in books) {
        if (books[key].title.toLowerCase() === title.toLowerCase()) {
            booksByTitle.push(books[key]);
        }
    }
    
    if (booksByTitle.length > 0) {
        res.send(JSON.stringify(booksByTitle, null, 4));
    } else {
        res.status(404).json({ message: "No books found with this title" });
    }
});

// Task 13: Get book details based on title using async/await
public_users.get('/title-async/:title', async function (req, res) {
    const title = req.params.title;
    
    try {
        const getBooksByTitle = () => {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    let booksByTitle = [];
                    for (let key in books) {
                        if (books[key].title.toLowerCase() === title.toLowerCase()) {
                            booksByTitle.push(books[key]);
                        }
                    }
                    if (booksByTitle.length > 0) {
                        resolve(booksByTitle);
                    } else {
                        reject("No books found with this title");
                    }
                }, 100);
            });
        };
        
        const bookList = await getBooksByTitle();
        res.send(JSON.stringify(bookList, null, 4));
    } catch (error) {
        res.status(404).json({ message: error });
    }
});

// Task 5: Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    if (books[isbn]) {
        res.send(JSON.stringify(books[isbn].reviews, null, 4));
    } else {
        res.status(404).json({ message: "Book not found" });
    }
});

module.exports.general = public_users;