import { useState } from "react";
import "./ProductForm.css";

const emptyForm = {
  name: "",
  category: "",
  image: "",
  description: "",
  specification: "",
  rating: "",
  price: "",
  quantity: ""
};

function ProductForm({ onAddProduct, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const hasEmptyField = Object.values(form).some(
      (value) => value.toString().trim() === ""
    );

    if (hasEmptyField) {
      setError("Please fill out every field before submitting.");
      return;
    }

    if (Number(form.price) <= 0 || Number(form.quantity) < 0) {
      setError("Price must be greater than 0 and quantity cannot be negative.");
      return;
    }

    onAddProduct({
      name: form.name,
      category: form.category,
      image: form.image,
      description: form.description,
      specification: form.specification,
      rating: Number(form.rating),
      price: Number(form.price),
      quantity: Number(form.quantity)
    });

    setForm(emptyForm);
    setError("");
  };

  return (
    <div className="product-form">
      <h2>Add New Product</h2>

      {error && <p className="form-error">{error}</p>}

      <div className="form-grid">
        <label>
          Product Name
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Bluetooth Speaker" />
        </label>

        <label>
          Category
          <input name="category" value={form.category} onChange={handleChange} placeholder="e.g. Electronics" />
        </label>

        <label>
          Feature Image URL
          <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
        </label>

        <label>
          Rating (1-5)
          <input name="rating" type="number" min="1" max="5" step="0.1" value={form.rating} onChange={handleChange} />
        </label>

        <label>
          Price (₱)
          <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} />
        </label>

        <label>
          Quantity
          <input name="quantity" type="number" min="0" value={form.quantity} onChange={handleChange} />
        </label>

        <label className="form-full-width">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows="3" placeholder="Short product description" />
        </label>

        <label className="form-full-width">
          Specification
          <textarea name="specification" value={form.specification} onChange={handleChange} rows="3" placeholder="Technical or physical specs" />
        </label>
      </div>

      <div className="form-actions">
        <button className="cancel-btn" onClick={onCancel}>Cancel</button>
        <button className="submit-btn" onClick={handleSubmit}>Add Product</button>
      </div>
    </div>
  );
}

export default ProductForm;