// Reusable BookCard component.
// Receives book information via props from its parent and displays it.
function BookCard({ title, author, category, available }) {
  return (
    <div className="book-card">
      <h3>{title}</h3>
      <p>
        <strong>Author:</strong> {author}
      </p>
      <p>
        <strong>Category:</strong> {category}
      </p>
      <p className={available ? "status-available" : "status-unavailable"}>
        {available ? "Available" : "Not Available"}
      </p>
    </div>
  );
}

export default BookCard;
