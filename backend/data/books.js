// Small hardcoded in-memory books list, used by Task 3 / Task 4.
// (Separate from the MongoDB/Mongoose implementation in Task 5.)
let books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Software Engineering",
    isbn: "9780132350884",
    available: true,
  },
  {
    id: 2,
    title: "Introduction to Algorithms",
    author: "Cormen, Leiserson, Rivest, Stein",
    category: "Computer Science",
    isbn: "9780262033848",
    available: false,
  },
  {
    id: 3,
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    category: "Programming",
    isbn: "9781593279509",
    available: true,
  },
  {
    id: 4,
    title: "Database System Concepts",
    author: "Silberschatz, Korth, Sudarshan",
    category: "Databases",
    isbn: "9780078022159",
    available: true,
  },
];

module.exports = books;
