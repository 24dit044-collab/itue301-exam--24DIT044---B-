// Run with: npm run seed:demo
// Demonstrates:
//   1. A successful MongoDB write using the Mongoose schemas (proves schema works)
//   2. A validation failure (missing required field) handled with a clean JSON-style error

require("dotenv").config();
const connectDB = require("./db");
const mongoose = require("mongoose");
const Book = require("./models/Book");
const Member = require("./models/Member");
const Borrowing = require("./models/Borrowing");

function formatValidationError(err) {
  return {
    success: false,
    message: "Validation failed",
    errors: Object.values(err.errors).map((e) => e.message),
  };
}

async function run() {
  await connectDB();

  // ---- 1. Successful operation ----
  try {
    const book = await Book.create({
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt & David Thomas",
      category: "Software Engineering",
      isbn: "9780135957059",
      available: true,
    });
    console.log("Book created successfully:");
    console.log(book);

    const member = await Member.create({
      name: "Nikunj",
      email: "nikunj.demo@example.com",
      phone: "9999999999",
      department: "Information Technology",
    });
    console.log("\nMember created successfully:");
    console.log(member);

    const borrowing = await Borrowing.create({
      memberId: member._id,
      bookId: book._id,
      borrowDate: new Date(),
      returnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    console.log("\nBorrowing record created successfully (status defaulted to 'borrowed'):");
    console.log(borrowing);
  } catch (err) {
    console.log("\nUnexpected error during successful-path demo:");
    console.log(formatValidationError(err));
  }

  // ---- 2. Validation failure demo: missing member name ----
  try {
    await Member.create({
      email: "missingname@example.com",
      department: "Information Technology",
      // name intentionally omitted -> required field
    });
  } catch (err) {
    console.log("\nValidation failure demo (missing member name):");
    console.log(JSON.stringify(formatValidationError(err), null, 2));
  }

  // ---- 3. Validation failure demo: invalid borrowing status ----
  try {
    await Borrowing.create({
      memberId: new mongoose.Types.ObjectId(),
      bookId: new mongoose.Types.ObjectId(),
      borrowDate: new Date(),
      returnDate: new Date(),
      status: "lost", // not in enum
    });
  } catch (err) {
    console.log("\nValidation failure demo (invalid status enum):");
    console.log(JSON.stringify(formatValidationError(err), null, 2));
  }

  await mongoose.connection.close();
  process.exit(0);
}

run();
