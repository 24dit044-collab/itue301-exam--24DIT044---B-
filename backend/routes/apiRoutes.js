const express = require("express");
const router = express.Router();

const books = require("../data/books");
const borrowings = require("../data/borrowings");

// GET /api/v1/books - Return all books
router.get("/books", (req, res) => {
  res.status(200).json({
    success: true,
    count: books.length,
    data: books,
  });
});

// GET /api/v1/borrowings - Return all borrowing records
router.get("/borrowings", (req, res) => {
  res.status(200).json({
    success: true,
    count: borrowings.length,
    data: borrowings,
  });
});

// POST /api/v1/borrowings - Create a new borrowing record
router.post("/borrowings", (req, res, next) => {
  try {
    const { memberId, bookId, borrowDate, returnDate, status } = req.body;

    if (!memberId || !bookId || !borrowDate) {
      const err = new Error(
        "memberId, bookId and borrowDate are required fields"
      );
      err.statusCode = 400;
      throw err;
    }

    const allowedStatuses = ["borrowed", "returned", "overdue"];
    const newRecord = {
      id: borrowings.length + 1,
      memberId,
      bookId,
      borrowDate,
      returnDate: returnDate || null,
      status: allowedStatuses.includes(status) ? status : "borrowed",
    };

    borrowings.push(newRecord);

    res.status(201).json({
      success: true,
      data: newRecord,
    });
  } catch (err) {
    next(err); // handled by global error handler
  }
});

module.exports = router;
