import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BookGrid from "./components/BookGrid.jsx";
import ManageLoans from "./components/ManageLoans.jsx";
import booksData from "./data/books.json";
import "./index.css";
import "./App.css";

function App() {
    // 로컬 스토리지에서 책 데이터 로드
    const loadBooksFromStorage = () => {
        try {
            const storedBooks = localStorage.getItem("books");
            return storedBooks ? JSON.parse(storedBooks) : [];
        } catch (error) {
            console.error("Error loading books from localStorage:", error);
            return [];
        }
    };

    const [books, setBooks] = useState(loadBooksFromStorage);
    const [editingBook, setEditingBook] = useState(null);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [selectedPublisher, setSelectedPublisher] = useState("All");
    const [showManageLoans, setShowManageLoans] = useState(false);
    const [viewMode, setViewMode] = useState("list"); // 'list' or 'details'
    const [isLoadingBooks, setIsLoadingBooks] = useState(false);

    // Local Storage에서 대출 정보 불러오기
    const loadLoansFromStorage = () => {
        try {
            const storedLoans = localStorage.getItem("loans");
            return storedLoans ? JSON.parse(storedLoans) : [];
        } catch (error) {
            console.error("Error loading loans from localStorage:", error);
            return [];
        }
    };

    const [loans, setLoans] = useState(loadLoansFromStorage);

    // 컴포넌트 마운트 시 및 ManageLoans 페이지 복귀 시 대출 정보 업데이트
    useEffect(() => {
        setLoans(loadLoansFromStorage());
    }, [showManageLoans]); // ManageLoans 페이지로 이동/복귀 시 업데이트

    // 선택된 책이 없고 details 모드에 있다면 list 모드로 돌아가기
    useEffect(() => {
        const selectedBook = books.find((book) => book.selected);
        if (viewMode === "details" && !selectedBook) {
            setViewMode("list");
        }
    }, [books, viewMode]);

    // 로컬 스토리지에 책 데이터 저장
    const saveBooksToStorage = (booksToSave) => {
        try {
            localStorage.setItem("books", JSON.stringify(booksToSave));
        } catch (error) {
            console.error("Error saving books to localStorage:", error);
        }
    };

    const addBook = (newBook) => {
        const updatedBooks = [...books, newBook];
        setBooks(updatedBooks);
        saveBooksToStorage(updatedBooks);
    };

    const selectBook = (bookIndex) => {
        const updatedBooks = books.map((book, index) => ({
            ...book,
            selected: index === bookIndex ? !book.selected : false,
        }));
        setBooks(updatedBooks);
        saveBooksToStorage(updatedBooks);
    };

    const deleteSelectedBook = () => {
        const selectedBook = getSelectedBook();
        if (selectedBook) {
            // Check if book is on loan
            const borrowedBooks = loans.map((loan) => loan.book);
            if (borrowedBooks.includes(selectedBook.title)) {
                alert("Cannot delete a book that is currently on loan.");
                return;
            }
        }
        const updatedBooks = books.filter((book) => !book.selected);
        setBooks(updatedBooks);
        saveBooksToStorage(updatedBooks);
    };

    const handleEditBook = () => {
        const selectedBook = getSelectedBook();
        if (selectedBook) {
            // Check if book is on loan
            const borrowedBooks = loans.map((loan) => loan.book);
            if (borrowedBooks.includes(selectedBook.title)) {
                alert("Cannot edit a book that is currently on loan.");
                return;
            }
            setEditingBook(selectedBook);
            // Edit 모달 열기
            const modal = document.querySelector("dialog");
            if (modal) {
                modal.showModal();
            }
        }
    };

    const updateBook = (updatedBook) => {
        const updatedBooks = books.map((book, index) =>
            book.selected ? { ...updatedBook, selected: true } : book
        );
        setBooks(updatedBooks);
        saveBooksToStorage(updatedBooks);
        setEditingBook(null);
    };

    const handleFilterChange = (publisher) => {
        setSelectedPublisher(publisher);
        if (publisher === "All") {
            setFilteredBooks(books);
        } else {
            setFilteredBooks(
                books.filter((book) => book.publisher === publisher)
            );
        }
    };

    // books가 변경될 때마다 필터링된 책 목록 업데이트
    useEffect(() => {
        handleFilterChange(selectedPublisher);
    }, [books]);

    const handleManageLoansClick = () => {
        setShowManageLoans(true);
    };

    const handleQuitManageLoans = () => {
        setShowManageLoans(false);
    };

    const handleViewDetails = () => {
        setViewMode("details");
    };

    const handleBackToList = () => {
        setViewMode("list");
    };

    const getSelectedBook = () => {
        return books.find((book) => book.selected);
    };

    const selectedBook = getSelectedBook();

    return (
        <div>
            <Header />
            <main>
                {!showManageLoans ? (
                    viewMode === "list" ? (
                        <BookGrid
                            books={
                                filteredBooks.length > 0 ? filteredBooks : books
                            }
                            allBooks={books}
                            onAddBook={addBook}
                            onSelectBook={selectBook}
                            onDeleteSelected={deleteSelectedBook}
                            onEditBook={handleEditBook}
                            onUpdateBook={updateBook}
                            editingBook={editingBook}
                            onFilterChange={handleFilterChange}
                            onManageLoansClick={handleManageLoansClick}
                            onViewDetails={handleViewDetails}
                            loans={loans}
                        />
                    ) : (
                        selectedBook && (
                            <BookDetails
                                book={selectedBook}
                                onBackToList={handleBackToList}
                            />
                        )
                    )
                ) : (
                    <ManageLoans
                        books={books}
                        onQuit={handleQuitManageLoans}
                        onLoansUpdate={() => setLoans(loadLoansFromStorage())}
                    />
                )}
            </main>
            <Footer />
        </div>
    );
}

export default App;
