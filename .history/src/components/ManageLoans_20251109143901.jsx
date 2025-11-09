import { useState, useEffect } from "react";
import { Button } from "./SimpleButtons";

function ManageLoans({ books, onQuit, onLoansUpdate }) {
  const [borrower, setBorrower] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [loanPeriod, setLoanPeriod] = useState(1);
  const [loans, setLoans] = useState([]);

  // Load Loan Information from Local Storage
  const loadLoansFromStorage = () => {
    try {
      const storedLoans = localStorage.getItem("loans");
      return storedLoans ? JSON.parse(storedLoans) : [];
    } catch (error) {
      console.error("Error loading loans from localStorage:", error);
      return [];
    }
  };

  // Save Loan Information in Local Storage
  const saveLoansToStorage = (loansToSave) => {
    try {
      localStorage.setItem("loans", JSON.stringify(loansToSave));
    } catch (error) {
      console.error("Error saving loans to localStorage:", error);
    }
  };

  // 컴포넌트 마운트 시 Local Storage에서 대출 정보 불러오기
  useEffect(() => {
    setLoans(loadLoansFromStorage());
  }, []);

  // Shows current loan book list
  const borrowedBooks = loans.map((loan) => loan.book);

  // Show books only can be borrowed
  const availableBooks = books.filter(
    (book) => !borrowedBooks.includes(book.title)
  );

  // Calculate and format return date, November 1st...
  const formatReturnDate = (loanDate, weeks) => {
    // Calculate return data based on today
    const startDate = loanDate ? new Date(loanDate) : new Date();
    const returnDate = new Date(startDate);
    returnDate.setDate(returnDate.getDate() + weeks * 7);

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const day = returnDate.getDate();
    const month = months[returnDate.getMonth()];

    // Data format as 1st, 2nd...
    let suffix = "th";
    if (day === 1 || day === 21 || day === 31) {
      suffix = "st";
    } else if (day === 2 || day === 22) {
      suffix = "nd";
    } else if (day === 3 || day === 23) {
      suffix = "rd";
    }

    return `${month} ${day}${suffix}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!borrower.trim() || !selectedBook) {
      alert("Please fill in all fields");
      return;
    }

    const newLoan = {
      id: Date.now(),
      borrower: borrower.trim(),
      book: selectedBook,
      period: loanPeriod,
      date: new Date().toISOString(),
    };

    // Add loan information and save in local storage
    const updatedLoans = [...loans, newLoan];
    setLoans(updatedLoans);
    saveLoansToStorage(updatedLoans);

    // Loan information update in Book Card page
    if (onLoansUpdate) {
      onLoansUpdate();
    }

    // Reset form fields
    setBorrower("");
    setSelectedBook("");
    setLoanPeriod(1);
  };

  return (
    <div className="manage_loans_page">
      <div className="manage_loans_header">
        <h1 className="manage_loans_title">📚 Manage Loans</h1>
        <Button
          quit
          onClick={onQuit}
        >
          QUIT
        </Button>
      </div>

      <div className="loan_form_container">
        <form
          onSubmit={handleSubmit}
          className="loan_form"
        >
          <div className="form_control">
            <label htmlFor="borrower">Borrower:</label>
            <input
              type="text"
              id="borrower"
              value={borrower}
              onChange={(e) => setBorrower(e.target.value)}
              placeholder="Your name..."
            />
          </div>

          <div className="form_control">
            <label htmlFor="book">Book:</label>
            <select
              id="book"
              value={selectedBook}
              onChange={(e) => setSelectedBook(e.target.value)}
            >
              <option value="">Select a book</option>
              {availableBooks.length === 0 ? (
                <option
                  value=""
                  disabled
                >
                  No books available
                </option>
              ) : (
                availableBooks.map((book, index) => (
                  <option
                    key={index}
                    value={book.title}
                  >
                    {book.title}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="form_control">
            <label htmlFor="loan_period">Loan period: (in weeks)</label>
            <input
              type="number"
              id="loan_period"
              value={loanPeriod}
              onChange={(e) => setLoanPeriod(Number(e.target.value))}
              min="1"
            />
          </div>

          <Button
            type="submit"
            submit
          >
            SUBMIT
          </Button>
        </form>
      </div>

      <div className="loans_list_container">
        <h2 className="loans_list_title">Currently on loan</h2>
        {loans.length === 0 ? (
          <p className="no_loans_message">No loans recorded.</p>
        ) : (
          <div className="loans_list">
            {loans.map((loan) => (
              <div
                key={loan.id}
                className="loan_item"
              >
                <div className="loan_info">
                  <div className="loan_borrower">Borrower: {loan.borrower}</div>
                  <div className="loan_book">Book: {loan.book}</div>
                  <div className="loan_period">
                    Due date: {formatReturnDate(loan.date, loan.period)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageLoans;
