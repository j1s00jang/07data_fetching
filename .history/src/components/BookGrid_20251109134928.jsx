import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";
import PublisherFilter from "./PublisherFilter";
import { Button } from "./SimpleButtons";

function BookGrid({
    books,
    allBooks,
    onAddBook,
    onSelectBook,
    onViewBookDetails,
    onDeleteSelected,
    onEditBook,
    onUpdateBook,
    editingBook,
    onFilterChange,
    onManageLoansClick,
    onViewDetails,
    onLoadBooksFromAPI,
    isLoadingBooks,
    loans,
}) {
    // Shows borrowed book list
    const borrowedBooks = loans.map((loan) => loan.book);

    // Get the selected book from allBooks (since selection state is stored there)
    const selectedBook = allBooks.find((book) => book.selected);

    // Check if selected book is on loan
    const isSelectedBookOnLoan = selectedBook
        ? borrowedBooks.includes(selectedBook.title)
        : false;

    return (
        <div>
            <div className="filter_controls_container">
                <div className="control_buttons_left">
                    <button
                        className="manage_loans_button"
                        onClick={onManageLoansClick}
                    >
                        MANAGE LOANS
                    </button>
                    {onLoadBooksFromAPI && (
                        <button
                            className="load_books_button"
                            onClick={onLoadBooksFromAPI}
                            disabled={isLoadingBooks}
                        >
                            {isLoadingBooks
                                ? "Loading..."
                                : "Load Books from API"}
                        </button>
                    )}
                </div>
                <PublisherFilter
                    books={allBooks}
                    onFilterChange={onFilterChange}
                />
            </div>
            <div className="all_btn_grid">
                <div className="new_book_grid">
                    <NewBookButton
                        onAddBook={onAddBook}
                        onUpdateBook={onUpdateBook}
                        editingBook={editingBook}
                    />
                    <div className="edit_delete_btns">
                        <Button
                            edit
                            onClick={onEditBook}
                            disabled={isSelectedBookOnLoan || !selectedBook}
                        >
                            Edit
                        </Button>
                        <Button
                            delete
                            onClick={onDeleteSelected}
                            disabled={isSelectedBookOnLoan || !selectedBook}
                        >
                            Delete
                        </Button>
                        <button
                            onClick={onViewDetails}
                            disabled={!selectedBook}
                            className="view_details_button"
                        >
                            View Details
                        </button>
                    </div>
                </div>

                <div className="book_list">
                    {books.map((book, index) => {
                        // selected prop을 제거하여 빨간 테두리가 나타나지 않도록 함
                        const { selected, ...bookWithoutSelected } = book;
                        return (
                            <BookCard
                                key={book.isbn13 || index}
                                id="book_card_container_primary"
                                {...bookWithoutSelected}
                                index={index}
                                onSelect={() => {
                                    console.log(
                                        "BookCard clicked, book:",
                                        book
                                    );
                                    if (onViewBookDetails) {
                                        console.log(
                                            "Calling onViewBookDetails"
                                        );
                                        onViewBookDetails(book);
                                    } else if (onSelectBook) {
                                        console.log(
                                            "Calling onSelectBook (fallback)"
                                        );
                                        onSelectBook(book);
                                    }
                                }}
                                isOnLoan={borrowedBooks.includes(book.title)}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default BookGrid;
