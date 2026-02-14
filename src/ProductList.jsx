import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "./productsApi";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  async function handleDelete(id) {
    if (window.confirm("Are you sure?")) {
      await deleteProduct(id);
      loadProducts();
    }
  }

  return (
    <div>
      <Link to="/add">Add Product</Link>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.sku}</td>
              <td>{p.category}</td>
              <td>{Number(p.price).toFixed(2)}</td>
              <td>{p.quantity}</td>
              <td>
                <Link to={`/edit/${p.id}`}>Edit</Link>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
