import { useState } from "react";

function PublisherFilter({ books, onFilterChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPublisher, setSelectedPublisher] = useState("All");

    const publishers = [
        "All",
        ...new Set(books.map((book) => book.publisher).filter(Boolean)),
    ];

    const handlePublisherSelect = (publisher) => {
        setSelectedPublisher(publisher);
        setIsOpen(false);
        onFilterChange(publisher);
    };

    return (
        <div className="publisher_filter_container">
            <label className="filter_label">filter by publisher:</label>
            <div className="dropdown_container">
                <button
                    className="dropdown_button"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {selectedPublisher}
                    <span className="dropdown_arrow">▼</span>
                </button>

                {isOpen && (
                    <div className="dropdown_menu">
                        {publishers.map((publisher, index) => (
                            <div
                                key={index}
                                className={`dropdown_item ${
                                    selectedPublisher === publisher
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() => handlePublisherSelect(publisher)}
                            >
                                {selectedPublisher === publisher && (
                                    <span className="checkmark">✓</span>
                                )}
                                {publisher}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default PublisherFilter;
