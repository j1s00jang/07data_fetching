function BookCard({
    image,
    title,
    author,
    selected,
    onSelect,
    onViewDetails,
    isOnLoan,
}) {
    const handleDetailsClick = (e) => {
        e.stopPropagation(); // BookCard의 onClick 이벤트가 발생하지 않도록 함
        console.log("Details button clicked in BookCard");
        if (onViewDetails) {
            console.log("Calling onViewDetails");
            onViewDetails();
        } else {
            console.warn("onViewDetails is not provided");
        }
    };

    return (
        <div className="book_item">
            <div
                className={`book_card_container ${selected ? "selected" : ""}`}
                id="book_card_container_primary"
                onClick={onSelect}
            >
                <div className="book_cover_container">
                    {image ? (
                        <img
                            src={image}
                            alt={title || "Book cover"}
                            className="book_cover"
                        />
                    ) : (
                        <div className="empty_cover"></div>
                    )}
                    {isOnLoan && <div className="on_loan_badge">On Loan</div>}
                </div>
                <div className="book_info_container">
                    <p className="book_title_text">{title || ""}</p>
                    <p className="book_author_text">{author || ""}</p>
                    {selected && (
                        <div
                            className="book_details_link_text"
                            onClick={handleDetailsClick}
                        >
                            Details
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default BookCard;
