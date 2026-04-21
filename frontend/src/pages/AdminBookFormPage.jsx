import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance, { getApiErrorMessage } from "../api/axiosInstance";

const initialForm = {
  title: "",
  author: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  imageUrl: ""
};

function AdminBookFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const [form, setForm] = useState(initialForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    const fetchBook = async () => {
      try {
        const response = await axiosInstance.get(`/books/${id}`);
        setForm({
          title: response.data.title,
          author: response.data.author,
          description: response.data.description,
          price: response.data.price,
          stock: response.data.stock,
          category: response.data.category,
          imageUrl: response.data.imageUrl || ""
        });
      } catch (error) {
        setErrorMessage(getApiErrorMessage(error, "Could not load book"));
      }
    };

    fetchBook();
  }, [id, isEditMode]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (
      !form.title.trim() ||
      !form.author.trim() ||
      !form.description.trim() ||
      !form.price ||
      form.stock === "" ||
      !form.category.trim()
    ) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      };

      if (isEditMode) {
        await axiosInstance.put(`/books/${id}`, payload);
      } else {
        await axiosInstance.post("/books", payload);
      }
      navigate("/books");
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Could not save book"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="centered-section">
      <div className="form-card wide-card">
        <h2>{isEditMode ? "Update Book" : "Add New Book"}</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Title
            <input name="title" value={form.title} onChange={handleChange} />
          </label>

          <label>
            Author
            <input name="author" value={form.author} onChange={handleChange} />
          </label>

          <label>
            Category
            <input name="category" value={form.category} onChange={handleChange} />
          </label>

          <label>
            Price
            <input
              name="price"
              type="number"
              step="0.01"
              min="0.01"
              value={form.price}
              onChange={handleChange}
            />
          </label>

          <label>
            Stock
            <input
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={handleChange}
            />
          </label>

          <label>
            Image URL
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} />
          </label>

          <label className="full-width">
            Description
            <textarea
              name="description"
              rows="5"
              value={form.description}
              onChange={handleChange}
            />
          </label>

          {errorMessage && <p className="error-text">{errorMessage}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Saving..." : isEditMode ? "Update Book" : "Create Book"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default AdminBookFormPage;
