import React, { useEffect, useState, useRef } from "react";
import { Edit, Trash2, Plus } from "lucide-react";
import AdminNavbar from "../components/AdminNavbar";
import API from "../api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("Add Product"); // tab state
  const [form, setForm] = useState({
    name: "",
    category: "",
    image: "",
    description: "",
    ingredients: "",
    variants: [{ weight: "", price: "", priceNumber: 0 }],
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const formRef = useRef(null);

  useEffect(() => {
    fetchDashboard();
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/admin/dashboard");
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await API.get("/admin/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await API.get("/admin/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await API.put(`/admin/products/${editingProduct._id}`, form);
        showMessage("success", "✅ Product updated successfully!");
      } else {
        await API.post("/admin/products", form);
        showMessage("success", "✅ Product added successfully!");
      }
      setForm({
        name: "",
        category: "",
        image: "",
        description: "",
        ingredients: "",
        variants: [{ weight: "", price: "", priceNumber: 0 }],
      });
      setEditingProduct(null);
      fetchProducts();
      fetchDashboard();
      setActiveTab("Products"); // switch to products table after adding
    } catch (err) {
      console.error(err);
      showMessage("error", "❌ Failed to save product.");
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await API.delete(`/admin/products/${id}`);
        fetchProducts();
        fetchDashboard();
        showMessage("success", "🗑️ Product deleted successfully!");
      } catch (err) {
        console.error(err);
        showMessage("error", "❌ Failed to delete product.");
      }
    }
  };

  const handleVariantChange = (index, field, value) => {
    const updated = [...form.variants];
    updated[index][field] = value;
    if (field === "price") updated[index].priceNumber = Number(value);
    setForm({ ...form, variants: updated });
  };

  const addVariant = () => {
    setForm({
      ...form,
      variants: [...form.variants, { weight: "", price: "", priceNumber: 0 }],
    });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setForm(product);
    setActiveTab("Add Product"); // show form for editing
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#E8F5E9] to-[#F8F8F3] p-6 sm:p-10 font-poppins">
      <AdminNavbar
  activeTab={activeTab}
  setActiveTab={setActiveTab}
  productsCount={products.length}
  ordersCount={orders.length}
/>

      <h1 className="text-4xl font-bold my-6 text-center text-[#2F4F2F]">
        🌿 Admin Dashboard
      </h1>

      {/* Stats */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 max-w-4xl mx-auto">
        {[{ title: "Products", value: stats.totalProducts || 0 },
          { title: "Orders", value: stats.totalOrders || 0 }].map((stat, i) => (
          <div
            key={i}
            className="bg-white/80 shadow-lg border border-[#9FC98D]/30 p-6 rounded-2xl"
          >
            <h2 className="text-lg font-semibold text-gray-600">{stat.title}</h2>
            <p className="text-3xl font-bold text-[#4E944F] mt-2">{stat.value}</p>
          </div>
        ))}
      </div> */}

      {/* Notification */}
      {message.text && (
        <div
          className={`mb-6 p-4 rounded-md text-center font-semibold max-w-4xl mx-auto ${
            message.type === "success"
              ? "bg-green-100 text-green-700 border border-green-400"
              : "bg-red-100 text-red-700 border border-red-400"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* === TABS CONTENT === */}
      {activeTab === "Add Product" && (
        <div ref={formRef} className="bg-white border border-[#9FC98D]/30 rounded-2xl shadow-md p-8 mb-10 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-[#2F4F2F]">
            {editingProduct ? "✏️ Edit Product" : "➕ Add New Product"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full border rounded p-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Category"
              className="w-full border rounded p-2"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              className="w-full border rounded p-2"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
            <textarea
              placeholder="Description"
              className="w-full border rounded p-2"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <textarea
              placeholder="Ingredients"
              className="w-full border rounded p-2"
              value={form.ingredients}
              onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
            />

            <h3 className="font-semibold mt-4">Variants</h3>
            {form.variants.map((variant, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Weight"
                  className="border rounded p-2 flex-1"
                  value={variant.weight}
                  onChange={(e) => handleVariantChange(index, "weight", e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Price"
                  className="border rounded p-2 flex-1"
                  value={variant.price}
                  onChange={(e) => handleVariantChange(index, "price", e.target.value)}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addVariant}
              className="flex items-center gap-1 text-[#4E944F] font-semibold"
            >
              <Plus size={16} /> Add Variant
            </button>

            <button
              type="submit"
              className="w-full mt-4 bg-[#4E944F] text-white py-2 rounded font-semibold hover:bg-[#3D7A3D]"
            >
              {editingProduct ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>
      )}

      {activeTab === "Products" && (
        <div className="bg-white border border-[#9FC98D]/30 rounded-2xl shadow-md p-8 mb-10 max-w-6xl mx-auto overflow-x-auto">
          <h2 className="text-2xl font-bold mb-6 text-[#2F4F2F]">All Products</h2>
          <table className="w-full border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-[#E8F5E9] text-[#2F4F2F]">
                <th className="p-3 border-b">Name</th>
                <th className="p-3 border-b">Category</th>
                <th className="p-3 border-b">Price(s)</th>
                <th className="p-3 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b hover:bg-[#F4FFF4]">
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.category}</td>
                  <td className="p-3">
                    {p.variants.map((v) => (
                      <div key={v._id}>
                        {v.weight}: ₹{v.price}
                      </div>
                    ))}
                  </td>
                  <td className="p-3 text-center space-x-2">
                    <button onClick={() => handleEdit(p)} className="text-blue-600 hover:underline">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => deleteProduct(p._id)} className="text-red-600 hover:underline">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "Orders" && (
        <div className="bg-white border border-[#9FC98D]/30 rounded-2xl shadow-md p-8 max-w-6xl mx-auto overflow-x-auto">
          <h2 className="text-2xl font-bold mb-6 text-[#2F4F2F]">Orders</h2>
          <table className="w-full border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-[#E8F5E9] text-[#2F4F2F]">
                <th className="p-3 border-b">Order ID</th>
                <th className="p-3 border-b">Customer</th>
                <th className="p-3 border-b">Phone</th>
                <th className="p-3 border-b">Items</th>
                <th className="p-3 border-b">Address</th>
                <th className="p-3 border-b">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((o) => (
                  <tr key={o._id} className="border-b hover:bg-[#F4FFF4]">
                    <td className="p-3 text-center text-[#4E944F] font-medium">{o.orderId}</td>
                    <td className="p-3 text-center">{o.customer?.name}</td>
                    <td className="p-3 text-center">{o.customer?.phone}</td>
                    <td className="p-3 flex justify-center items-center flex-col">
                      {o.items?.map((item, idx) => (
                        <div key={idx} className="mb-1">
                          {item.name} x {item.qty} | ₹{item.qty * item.priceNumber}
                        </div>
                      ))}
                    </td>
                    <td className="p-3 text-center break-words max-w-xs">{o.customer?.address}</td>
                    <td className="p-3 text-center font-bold">₹{o.total}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
