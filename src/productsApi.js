const BASE_URL = "https://698f54d4dcc9a4df204a6086.mockapi.io/api/products";

export async function getProducts() {
  const res = await fetch(BASE_URL);
  return await res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  return await res.json();
}

export async function createProduct(product) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return await res.json();
}

export async function updateProduct(id, product) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return await res.json();
}

export async function deleteProduct(id) {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
}
