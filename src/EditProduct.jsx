import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProduct, updateProduct } from "./productsApi";
import ProductForm from "./ProductForm";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      const data = await getProduct(id);
      setProduct(data);
    }
    loadProduct();
  }, [id]);

  async function handleUpdate(updatedProduct) {
    await updateProduct(id, updatedProduct);
    navigate("/");
  }

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Product</h2>
      <ProductForm initialData={product} onSubmit={handleUpdate} />
    </div>
  );
}
