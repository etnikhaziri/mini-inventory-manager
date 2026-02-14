import { useNavigate } from "react-router-dom";
import { createProduct } from "./productsApi";
import ProductForm from "./ProductForm";

export default function AddProduct() {
  const navigate = useNavigate();

  async function handleCreate(product) {
    await createProduct(product);
    navigate("/");
  }

  return (
    <div>
      <h2>Add Product</h2>
      <ProductForm onSubmit={handleCreate} />
    </div>
  );
}
