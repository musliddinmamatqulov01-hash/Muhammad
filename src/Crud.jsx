import { useState } from "react";
import img1 from "./assets/llight 1.png";
import img2 from "./assets/llight 1 (1).png";
import img3 from "./assets/llight 1 (2).png";
import img4 from "./assets/llight 1 (3).png";

import { Button } from "@mui/material";

const initialProducts = [
  { id: 1, name: "Ceiling Light", price: 75, oldPrice: 82, image: img1 },
  { id: 2, name: "Wood Chair", price: 50, oldPrice: 55, image: img2 },
  { id: 3, name: "Papper Cupboard", price: 105, oldPrice: 120, image: img3 },
  { id: 4, name: "Ole Gundorse Spring Bed", price: 75, oldPrice: 82, image: img4 },
  { id: 5, name: "Treos Seroes 911", price: 200, oldPrice: 220, image: img1 },
  { id: 6, name: "Multi Bilderman Slibber", price: 45, oldPrice: 50, image: img2 },
  { id: 7, name: "XORA Corner Desk", price: 320, oldPrice: 350, image: img3 },
  { id: 8, name: "Black Forest Series Wood", price: 225, oldPrice: 240, image: img4 },
];

const emptyForm = { name: "", price: "", oldPrice: "", image: "" };

function ProductForm({ form, setForm, onSave, onCancel, isEditing }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h3 className="mb-4 text-xl font-bold text-gray-900">
          {isEditing ? "Edit Product" : "Add Product"}
        </h3>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Product name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          />
          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          />
          <input
            type="number"
            placeholder="Old price"
            value={form.oldPrice}
            onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
            className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          />
          <input
            type="text"
            placeholder="Image URL (optional)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onSave}
            className="flex-1 rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Save
          </button>
          <button
            onClick={onCancel}
            className="flex-1 rounded-lg border border-gray-300 py-2 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="flex flex-col">
      <div className="relative rounded-2xl bg-gray-100 p-6">
        <img
          src={product.image}
          alt={product.name}
          className="mx-auto h-32 w-full object-contain"
        />

        <button
         
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#e2e2e224] text-xl font-bold text-black shadow-md "
        >
          +
        </button>
      </div>

      <h3 className="mt-4 font-bold text-gray-900">{product.name}</h3>
      <p className="mt-1 text-sm text-gray-600">
        ${Number(product.price).toFixed(2)}{" "}
        <span className="text-gray-400 line-through">
          ${Number(product.oldPrice).toFixed(2)}
        </span>
      </p>

      <div className="mt-3 flex gap-2">
      <Button onClick={() => onEdit(product)} variant="outlined" color="primary">
      Edit
    </Button>
        <Button  onClick={() => onDelete(product.id)} variant="outlined" color="error">
Delete
</Button>
      </div>
    </div>
  );
}

export default function AllProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [page, setPage] = useState(0);

  const itemsPerPage = 8;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const visibleProducts = products.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price) return;

    if (editingId) {
      setProducts(
        products.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: form.name,
                price: Number(form.price),
                oldPrice: Number(form.oldPrice) || Number(form.price),
                image: form.image || p.image,
              }
            : p
        )
      );
    } else {
      setProducts([
        ...products,
        {
          id: Date.now(),
          name: form.name,
          price: Number(form.price),
          oldPrice: Number(form.oldPrice) || Number(form.price),
          image: form.image || img1,
        },
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleDelete = (id) => {
      setProducts(products.filter((p) => p.id !== id));
    
  };

  return (
    <section className="bg-white px-6 py-16 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 lg:text-4xl">
            All Product
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 lg:text-base">
            The products we provide only for you as our service are selected
            from the best products with number 1 quality in the world
          </p>

          <button
            onClick={openAddForm}
            className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Add Product
          </button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={openEditForm}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              className="text-2xl text-gray-600 hover:text-gray-900"
            >
              ←
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`h-2.5 w-2.5 rounded-full ${
                    page === i ? "bg-black" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              className="text-2xl text-gray-600 hover:text-gray-900"
            >
              →
            </button>
          </div>
        )}
      </div>

      {showForm && (
        <ProductForm
          form={form}
          setForm={setForm}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
          isEditing={!!editingId}
        />
      )}
    </section>
  );
}