import { books } from "./data.js";
import Book from "./Book.jsx";

function BookList() {
  return (
    <>
      <h1>Book List are: total {books.length} found</h1>

      {books.map((item, index) => (
        <Book key={index} {...item} />
      ))}
    </>
  );
}

export default BookList;