import { useState } from "react";

export default function ProductForm({ initialData, onSubmit }) {
  const [name, setName] = useState(initialData?.name || "");
  const [price, setPrice] = useState(initialData?.price || "");
  const [quantity, setQuantity] = useState(initialData?.quantity || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [sku, setSku] = useState(initialData?.sku || "");
  const [error, setError] = useState("");

  function validate() {
    if (!name || name.length < 3 || name.length > 50)
      return "Name must be 3-50 characters";

    if (!price || isNaN(price) || Number(price) <= 0)
      return "Price must be number > 0";

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0)
      return "Quantity must be integer >= 0";

    if (!["Food", "Electronics", "Clothing", "Other"].includes(category))
      return "Invalid category";

    if (!/^[A-Z]{3}-\d{4}$/.test(sku))
      return "SKU format: ABC-0001";

    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    await onSubmit({
      name,
      price: Number(price),
      quantity: Number(quantity),
      category,
      sku,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
      <input placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} />

      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option>Food</option>
        <option>Electronics</option>
        <option>Clothing</option>
        <option>Other</option>
      </select>

      <input placeholder="ABC-0001" value={sku} onChange={e => setSku(e.target.value)} />

      <button type="submit">Submit</button>
    </form>
  );
}
