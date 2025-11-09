// import { useState, useEffect } from "react";
// import { Button } from "./SimpleButtons";

// function BookDetails({ book, onBackToList }) {
//     const [similarBooks, setSimilarBooks] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         console.log("BookDetails mounted/updated with book:", book);
//         if (book && book.title) {
//             fetchSimilarBooks(book.title);
//         } else {
//             console.warn("BookDetails: book is missing or has no title", book);
//         }
//     }, [book]);

//     const fetchSimilarBooks = async (query) => {
//         setLoading(true);
//         setError(null);
//         try {
//             // Extract main keywords from the title (take first 2-3 words)
//             const keywords = query.split(" ").slice(0, 3).join(" ");
//             const response = await fetch(
//                 `https://api.itbook.store/1.0/search/${encodeURIComponent(
//                     keywords
//                 )}`
//             );

//             if (!response.ok) {
//                 throw new Error("Failed to fetch similar books");
//             }

//             const data = await response.json();

//             // Check if API returned an error
//             if (data.error && data.error !== "0") {
//                 throw new Error(data.error || "Failed to fetch similar books");
//             }

//             // Filter out the current book and limit to 6 similar books
//             const filteredBooks =
//                 data.books
//                     ?.filter((b) => {
//                         // Filter out if it's the same ISBN
//                         if (
//                             book.isbn13 &&
//                             b.isbn13 &&
//                             b.isbn13 === book.isbn13
//                         ) {
//                             return false;
//                         }
//                         // Filter out if it's exactly the same title
//                         if (
//                             book.title &&
//                             b.title &&
//                             b.title.toLowerCase().trim() ===
//                                 book.title.toLowerCase().trim()
//                         ) {
//                             return false;
//                         }
//                         return true;
//                     })
//                     .slice(0, 6) || [];

//             setSimilarBooks(filteredBooks);
//         } catch (err) {
//             setError(err.message);
//             console.error("Error fetching similar books:", err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (!book) {
//         return (
//             <div className="book_details_container">
//                 <div className="book_details_content">
//                     <p>No book selected.</p>
//                     {onBackToList && (
//                         <Button
//                             back
//                             onClick={onBackToList}
//                         >
//                             Back
//                         </Button>
//                     )}
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="book_details_container">
//             <div className="book_details_content">
//                 <div className="book_details_header">
//                     <h2>Book Details</h2>
//                     {onBackToList && (
//                         <Button
//                             back
//                             onClick={onBackToList}
//                         >
//                             Back
//                         </Button>
//                     )}
//                 </div>
//                 <div className="book_details_info">
//                     <div className="book_details_image">
//                         {book.image ? (
//                             <img
//                                 src={book.image}
//                                 alt={book.title || "Book cover"}
//                                 className="book_details_cover"
//                             />
//                         ) : (
//                             <div className="book_details_empty_cover"></div>
//                         )}
//                     </div>
//                     <div className="book_details_text">
//                         <h3 className="book_details_title">
//                             {book.title || "Unknown Title"}
//                         </h3>
//                         <p className="book_details_author">
//                             <strong>Author:</strong>{" "}
//                             {book.author || "Unknown Author"}
//                         </p>
//                         <p className="book_details_publisher">
//                             <strong>Publisher:</strong>{" "}
//                             {book.publisher || "N/A"}
//                         </p>
//                         <p className="book_details_year">
//                             <strong>Publication Year:</strong>{" "}
//                             {book.publication_year || "N/A"}
//                         </p>
//                         <p className="book_details_page">
//                             <strong>Page Count:</strong> {book.page || "N/A"}
//                         </p>
//                         {book.language && (
//                             <p className="book_details_language">
//                                 <strong>Language:</strong> {book.language}
//                             </p>
//                         )}
//                         {book.price && (
//                             <p className="book_details_price">
//                                 <strong>Price:</strong> {book.price}
//                             </p>
//                         )}
//                         {book.url && (
//                             <a
//                                 href={book.url}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="book_details_link"
//                             >
//                                 View on IT Bookstore →
//                             </a>
//                         )}
//                     </div>
//                 </div>

//                 <div className="similar_books_section">
//                     <h3 className="similar_books_title">Similar Books</h3>
//                     {loading && (
//                         <p className="similar_books_loading">
//                             Loading similar books...
//                         </p>
//                     )}
//                     {error && (
//                         <p className="similar_books_error">
//                             Error loading similar books: {error}
//                         </p>
//                     )}
//                     {!loading && !error && similarBooks.length === 0 && (
//                         <p className="similar_books_empty">
//                             No similar books found.
//                         </p>
//                     )}
//                     {!loading && !error && similarBooks.length > 0 && (
//                         <div className="similar_books_grid">
//                             {similarBooks.map((similarBook, index) => (
//                                 <a
//                                     key={similarBook.isbn13 || index}
//                                     href={similarBook.url}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="similar_book_card"
//                                 >
//                                     <div className="similar_book_image">
//                                         {similarBook.image ? (
//                                             <img
//                                                 src={similarBook.image}
//                                                 alt={
//                                                     similarBook.title ||
//                                                     "Book cover"
//                                                 }
//                                                 className="similar_book_cover"
//                                             />
//                                         ) : (
//                                             <div className="similar_book_empty_cover"></div>
//                                         )}
//                                     </div>
//                                     <div className="similar_book_info">
//                                         <p className="similar_book_title">
//                                             {similarBook.title ||
//                                                 "Unknown Title"}
//                                         </p>
//                                         {similarBook.subtitle && (
//                                             <p className="similar_book_subtitle">
//                                                 {similarBook.subtitle}
//                                             </p>
//                                         )}
//                                         {similarBook.price && (
//                                             <p className="similar_book_price">
//                                                 {similarBook.price}
//                                             </p>
//                                         )}
//                                     </div>
//                                 </a>
//                             ))}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default BookDetails;
