import { useState, useEffect } from "react";

function ProductForm({ onAddBook, onUpdateBook, editingBook }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publisher: "",
    publication_year: "",
    language: "",
    page: "",
    image: "",
    url: "",
  });

  // when I hit edit button, the form will show the data I put in the form

  useEffect(() => {
    if (editingBook) {
      setFormData({
        title: editingBook.title || "",
        author: editingBook.author || "",
        publisher: editingBook.publisher || "",
        publication_year: editingBook.publication_year || "",
        language: editingBook.language || "",
        page: editingBook.page || "",
        image: editingBook.image || "",
        url: editingBook.url || "",
      });
    }
  }, [editingBook]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookData = {
      title: formData.title || "",
      author: formData.author || "by",
      publisher: formData.publisher || "",
      publication_year: formData.publication_year || "",
      language: formData.language || "",
      page: formData.page || "",
      image: formData.image || "",
      url: formData.url || "",
      price: "",
      selected: false,
    };

    if (editingBook) {
      // Edit
      onUpdateBook(bookData);
    } else {
      // Add
      onAddBook(bookData);
    }

    setFormData({
      title: "",
      author: "",
      publisher: "",
      publication_year: "",
      language: "",
      page: "",
      image: "",
      url: "",
    });

    // Save btn to close
    const modal = document.querySelector("dialog");
    if (modal) {
      modal.close();
    }
  };

  return (
    <div className="form_container">
      <h2 className="form_title">{editingBook ? "Edit Book" : "Add Book"}</h2>
      <form onSubmit={handleSubmit}>
        <div
          className="form_control"
          id="form_control_primary"
        >
          <label>Title</label>
          <input
            name="title"
            type="text"
            placeholder="book title..."
            value={formData.title}
            onChange={handleInputChange}
          />
        </div>
        <div
          className="form_control"
          id="form_control_primary"
        >
          <label>Author</label>
          <input
            name="author"
            type="text"
            placeholder="Author"
            value={formData.author}
            onChange={handleInputChange}
          />
        </div>
        <div
          className="form_control"
          id="form_control_primary"
        >
          <label>Publisher</label>
          <input
            name="publisher"
            type="text"
            placeholder="Publisher"
            value={formData.publisher}
            onChange={handleInputChange}
          />
        </div>
        <div
          className="form_control"
          id="form_control_primary"
        >
          <label>Publication Year</label>
          <input
            name="publication_year"
            type="number"
            value={formData.publication_year}
            onChange={handleInputChange}
          />
        </div>
        <div
          className="form_control"
          id="form_control_primary"
        >
          <label>Language</label>
          <input
            name="language"
            type="text"
            placeholder="Language"
            value={formData.language}
            onChange={handleInputChange}
          />
        </div>
        <div
          className="form_control"
          id="form_control_primary"
        >
          <label>Page</label>
          <input
            name="page"
            type="number"
            value={formData.page}
            onChange={handleInputChange}
          />
        </div>
        <div
          className="form_control"
          id="form_control_primary"
        >
          <label>URL (book cover)</label>
          <input
            name="image"
            type="text"
            value={formData.image}
            onChange={handleInputChange}
          />
        </div>
        <button
          type="submit"
          className="save_btn_primary"
          id="save_btn"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
