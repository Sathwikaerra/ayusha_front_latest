import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    benefits: "",
    description: "",
    ingredients: "",
    imageUrl: "",
    variants: [{ weight: "", price: "" }], // ✅ multiple weight-price pairs
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle changes in variant rows (weight, price)
  const handleVariantChange = (index, e) => {
    const newVariants = [...formData.variants];
    newVariants[index][e.target.name] = e.target.value;
    setFormData({ ...formData, variants: newVariants });
  };

  // ✅ Add new variant row
  const addVariant = () => {
    setFormData({
      ...formData,
      variants: [...formData.variants, { weight: "", price: "" }],
    });
  };

  // ✅ Remove a variant
  const removeVariant = (index) => {
    const newVariants = formData.variants.filter((_, i) => i !== index);
    setFormData({ ...formData, variants: newVariants });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.imageUrl) {
      toast.error("Please fill all required fields (name and image URL).");
      return;
    }

    if (formData.variants.some(v => !v.weight || !v.price)) {
      toast.error("Please fill all variant weights and prices.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/admin/products/add", formData);
      toast.success(res.data.message || "Product added successfully!");

      // Reset form
      setFormData({
        name: "",
        category: "",
        benefits: "",
        description: "",
        ingredients: "",
        imageUrl: "",
        variants: [{ weight: "", price: "" }],
      });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error adding product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Add Product</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Basic fields */}
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <textarea
          name="benefits"
          placeholder="Benefits"
          value={formData.benefits}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <textarea
          name="ingredients"
          placeholder="Ingredients"
          value={formData.ingredients}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        {/* ✅ Dynamic weight-price variants */}
        <div>
          <h3 className="font-semibold mb-2">Product Variants</h3>
          {formData.variants.map((variant, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                name="weight"
                placeholder="Weight (e.g., 250g)"
                value={variant.weight}
                onChange={(e) => handleVariantChange(index, e)}
                className="border p-2 rounded w-1/2"
                required
              />
              <input
                name="price"
                type="number"
                step="0.01"
                placeholder="Price (₹)"
                value={variant.price}
                onChange={(e) => handleVariantChange(index, e)}
                className="border p-2 rounded w-1/2"
                required
              />
              {formData.variants.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeVariant(index)}
                  className="text-red-600 font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addVariant}
            className="text-green-600 font-semibold text-sm"
          >
            + Add another variant
          </button>
        </div>

        {/* Image URL */}
        <input
          name="imageUrl"
          placeholder="Image URL (https://...)"
          value={formData.imageUrl}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        {formData.imageUrl && (
          <img
            src={formData.imageUrl}
            alt="Preview"
            className="h-32 w-auto object-contain mx-auto mt-2 border rounded"
          />
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white py-2 rounded hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
