import { useState } from "react";

function BorrowPage() {
  const [memberName, setMemberName] = useState("");
  const [bookTitle, setBookTitle] = useState("");
  const [borrowDate, setBorrowDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted({ memberName, bookTitle, borrowDate, returnDate });
  }

  return (
    <main>
      <h1>Borrow a Book</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Member Name
          <input
            type="text"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            required
          />
        </label>

        <label>
          Book Title
          <input
            type="text"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            required
          />
        </label>

        <label>
          Borrow Date
          <input
            type="date"
            value={borrowDate}
            onChange={(e) => setBorrowDate(e.target.value)}
            required
          />
        </label>

        <label>
          Return Date
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            required
          />
        </label>

        <button type="submit">Submit Borrow Request</button>
      </form>

      {/* Displays state as it changes, even before submit */}
      <div className="summary-box">
        <p>Currently entered member: {memberName || "(none yet)"}</p>
        <p>Currently entered book: {bookTitle || "(none yet)"}</p>
      </div>

      {submitted && (
        <div className="summary-box">
          <h3>Submitted Borrowing Details</h3>
          <p>Member: {submitted.memberName}</p>
          <p>Book: {submitted.bookTitle}</p>
          <p>Borrow Date: {submitted.borrowDate}</p>
          <p>Return Date: {submitted.returnDate}</p>
        </div>
      )}
    </main>
  );
}

export default BorrowPage;
