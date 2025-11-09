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
    const [selectedBookForDetails, setSelectedBookForDetails] = useState(null);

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

    const selectBook = (clickedBook) => {
        console.log("selectBook called with:", clickedBook);
        // 책 객체를 받아서 ISBN13 또는 title로 매칭
        let wasAlreadySelected = false;
        let newlySelectedBook = null;
        let foundBookInArray = null;

        // 먼저 books 배열에서 클릭한 책을 찾기
        foundBookInArray = books.find((book) => {
            if (clickedBook.isbn13 && book.isbn13) {
                return book.isbn13 === clickedBook.isbn13;
            }
            return book.title === clickedBook.title;
        });

        // books 배열에서 찾은 책이 없으면 clickedBook을 직접 사용
        const bookToUse = foundBookInArray || clickedBook;

        const updatedBooks = books.map((book) => {
            // ISBN13이 있으면 ISBN13으로 비교, 없으면 title로 비교
            const isClickedBook = clickedBook.isbn13
                ? book.isbn13 === clickedBook.isbn13
                : book.title === clickedBook.title;

            if (isClickedBook) {
                // 클릭한 책 처리
                wasAlreadySelected = book.selected;
                const newSelectedState = !book.selected;

                if (newSelectedState) {
                    // 선택되는 경우 - 찾은 책 또는 clickedBook의 전체 정보를 사용
                    newlySelectedBook = { ...bookToUse, selected: true };
                    console.log("Newly selected book:", newlySelectedBook);
                }

                return {
                    ...book,
                    selected: newSelectedState,
                };
            } else {
                // 다른 책은 모두 선택 해제
                return {
                    ...book,
                    selected: false,
                };
            }
        });

        // 뷰 모드 결정 (상태 업데이트 전에 결정)
        if (newlySelectedBook) {
            // 새로 책을 선택한 경우 Details 뷰로 이동
            // selectedBookForDetails를 먼저 설정하여 렌더링 시 확실히 전달
            console.log(
                "Setting selectedBookForDetails and viewMode to details"
            );
            setSelectedBookForDetails(newlySelectedBook);
            setViewMode("details");
        } else if (wasAlreadySelected) {
            // 이미 선택된 책을 다시 클릭한 경우 (선택 해제) 목록 뷰로
            console.log("Deselecting book, returning to list view");
            setSelectedBookForDetails(null);
            setViewMode("list");
        }

        // 상태 업데이트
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
        // Back 버튼 클릭 시 선택 해제하지 않고 목록으로만 이동
        setViewMode("list");
    };

    // BookCard 클릭 시 선택 상태 변경 없이 바로 Details로 이동
    const viewBookDetails = (clickedBook) => {
        console.log("viewBookDetails called with:", clickedBook);

        if (!clickedBook) {
            console.error("viewBookDetails: clickedBook is null or undefined");
            return;
        }

        // books 배열에서 클릭한 책을 찾기
        let foundBook = books.find((book) => {
            if (clickedBook.isbn13 && book.isbn13) {
                return book.isbn13 === clickedBook.isbn13;
            }
            if (clickedBook.title && book.title) {
                return book.title === clickedBook.title;
            }
            return false;
        });

        // books 배열에서 찾은 책이 없으면 clickedBook을 직접 사용
        const bookToView = foundBook || clickedBook;

        console.log("Book to view:", bookToView);
        console.log("Book title:", bookToView?.title);
        console.log("Book isbn13:", bookToView?.isbn13);

        // 선택 상태 변경 없이 바로 Details 뷰로 이동
        // React의 상태 업데이트는 배치되므로 동시에 호출해도 안전
        setSelectedBookForDetails(bookToView);
        setViewMode("details");
        console.log("Navigating to details view for book:", bookToView);
    };

    const getSelectedBook = () => {
        return books.find((book) => book.selected);
    };

    // Details 뷰에 표시할 책: selectedBookForDetails가 있으면 사용, 없으면 books에서 찾기
    const selectedBook = selectedBookForDetails || getSelectedBook();

    // 디버깅을 위한 로그
    useEffect(() => {
        console.log("ViewMode:", viewMode);
        console.log("SelectedBookForDetails:", selectedBookForDetails);
        console.log("SelectedBook:", selectedBook);
        console.log("Books count:", books.length);
    }, [viewMode, selectedBookForDetails, selectedBook, books.length]);

    // viewMode가 details일 때 selectedBookForDetails가 없으면 list로 되돌리기
    // 단, viewBookDetails가 방금 호출된 경우는 제외하기 위해 충분한 지연을 둠
    useEffect(() => {
        if (viewMode === "details") {
            const timer = setTimeout(() => {
                // selectedBookForDetails가 설정되지 않았고, 선택된 책도 없을 때만 list로 되돌림
                if (!selectedBookForDetails) {
                    const selectedBook = getSelectedBook();
                    if (!selectedBook) {
                        console.log(
                            "No book selected in details view after delay, returning to list"
                        );
                        setViewMode("list");
                    }
                }
            }, 500); // 충분한 지연을 두어 상태 업데이트가 완료되도록 함

            return () => clearTimeout(timer);
        }
    }, [viewMode, selectedBookForDetails]);

    // API에서 책 상세 정보 가져오기
    const fetchBookDetails = async (isbn13) => {
        try {
            const response = await fetch(
                `https://api.itbook.store/1.0/books/${isbn13}`
            );
            if (!response.ok) {
                throw new Error(`Failed to fetch book details for ${isbn13}`);
            }
            const data = await response.json();

            // API 에러 체크
            if (data.error && data.error !== "0") {
                throw new Error(data.error || "Failed to fetch book details");
            }

            return data;
        } catch (error) {
            console.error(`Error fetching book ${isbn13}:`, error);
            return null;
        }
    };

    // books.json의 책들을 API에서 상세 정보와 함께 로드
    const loadBooksFromAPI = async () => {
        setIsLoadingBooks(true);
        try {
            const booksWithDetails = await Promise.all(
                booksData.map(async (book) => {
                    // 이미 localStorage에 있는 책인지 확인 (ISBN13으로 비교)
                    const existingBook = books.find(
                        (b) => b.isbn13 === book.isbn13
                    );

                    // 이미 상세 정보가 있으면 그대로 사용 (author 필드가 있으면 상세 정보가 있는 것으로 판단)
                    if (
                        existingBook &&
                        existingBook.author &&
                        existingBook.author !== "Unknown Author"
                    ) {
                        return {
                            ...existingBook,
                            selected: false,
                        };
                    }

                    // API에서 상세 정보 가져오기
                    if (book.isbn13) {
                        const details = await fetchBookDetails(book.isbn13);
                        if (details) {
                            return {
                                title: details.title || book.title,
                                subtitle:
                                    details.subtitle || book.subtitle || "",
                                author:
                                    details.authors ||
                                    book.author ||
                                    "Unknown Author",
                                publisher:
                                    details.publisher || book.publisher || "",
                                publication_year:
                                    details.year || book.publication_year || "",
                                language:
                                    details.language || book.language || "",
                                page: details.pages || book.page || "",
                                isbn13: details.isbn13 || book.isbn13,
                                price: details.price || book.price || "",
                                image: details.image || book.image || "",
                                url: details.url || book.url || "",
                                selected: false,
                            };
                        }
                    }

                    // API에서 정보를 가져오지 못한 경우 기본 정보 사용
                    return {
                        ...book,
                        author: book.author || "Unknown Author",
                        publisher: book.publisher || "",
                        publication_year: book.publication_year || "",
                        language: book.language || "",
                        page: book.page || "",
                        selected: false,
                    };
                })
            );

            setBooks(booksWithDetails);
            saveBooksToStorage(booksWithDetails);
            alert(
                `Successfully loaded ${booksWithDetails.length} books from API!`
            );
        } catch (error) {
            console.error("Error loading books from API:", error);
            alert("Failed to load books from API. Please try again.");
        } finally {
            setIsLoadingBooks(false);
        }
    };

    return (
        <div className="app_container">
            <Header />
            <main className="main_content">
                {!showManageLoans ? (
                    viewMode === "list" ? (
                        <BookGrid
                            books={
                                filteredBooks.length > 0 ? filteredBooks : books
                            }
                            allBooks={books}
                            onAddBook={addBook}
                            onSelectBook={selectBook}
                            onViewBookDetails={viewBookDetails}
                            onDeleteSelected={deleteSelectedBook}
                            onEditBook={handleEditBook}
                            onUpdateBook={updateBook}
                            editingBook={editingBook}
                            onFilterChange={handleFilterChange}
                            onManageLoansClick={handleManageLoansClick}
                            onViewDetails={handleViewDetails}
                            onLoadBooksFromAPI={loadBooksFromAPI}
                            isLoadingBooks={isLoadingBooks}
                            loans={loans}
                        />
                    ) : (
                        (() => {
                            // viewMode가 details일 때는 selectedBookForDetails 또는 selectedBook을 사용
                            const bookToDisplay =
                                selectedBookForDetails || selectedBook;

                            if (bookToDisplay) {
                                console.log(
                                    "Rendering BookDetails with book:",
                                    bookToDisplay
                                );
                                return (
                                    <BookDetails
                                        book={bookToDisplay}
                                        onBackToList={handleBackToList}
                                    />
                                );
                            } else {
                                console.log("No book selected, showing fallback");
                                console.log(
                                    "selectedBookForDetails:",
                                    selectedBookForDetails
                                );
                                console.log("selectedBook:", selectedBook);
                                console.log("viewMode:", viewMode);
                                return (
                                    <div className="book_details_container">
                                        <div className="book_details_content">
                                            <p>No book selected.</p>
                                            <button onClick={handleBackToList}>
                                                Back to List
                                            </button>
                                        </div>
                                    </div>
                                );
                            }
                        })()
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
