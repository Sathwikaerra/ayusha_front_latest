import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import QuantitySelector from "../components/QuantitySelector";
import axios from "axios";
import { toast } from "react-toastify";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Fetch product from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/admin/products/${id}`);
        setProduct(res.data);
        // Set first variant as default
        if (res.data.variants && res.data.variants.length > 0) {
          setSelectedVariant(res.data.variants[0]);
        }
      } catch (err) {
        toast.error("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleVariantChange = (e) => {
    const index = e.target.value;
    setSelectedVariant(product.variants[index]);
  };

  const handleAddToCart = () => {
    if (!selectedVariant) {
      toast.error("Please select a variant before adding to cart.");
      return;
    }

    dispatch(addToCart({ 
      product, 
      variant: selectedVariant, 
      qty 
    }));
    toast.success(`${product.name} (${selectedVariant.weight}) added to cart! 🛒`);
  };

  const handleGoToCart = () => {
    toast.info("Redirecting to your cart...");
    setTimeout(() => navigate("/cart"), 500);
  };

  if (loading) return <div className="p-6 text-center">Loading product...</div>;
  if (!product) return <div className="p-6 text-center">Product not found.</div>;

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-96 object-cover rounded shadow-md"
        />

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-3 text-gray-800">
            {product.name}
          </h1>

          {/* ✅ Variant Selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-4">
              <label className="font-semibold text-gray-700 block mb-1">
                Choose Weight:
              </label>
              <select
                onChange={handleVariantChange}
                className="border p-2 rounded w-full max-w-xs"
                value={product.variants.findIndex(v => v === selectedVariant)}
              >
                {product.variants.map((v, index) => (
                  <option key={index} value={index}>
                    {v.weight} - ₹{v.price}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* ✅ Price Display */}
          {selectedVariant && (
            <p className="text-gray-800 font-semibold mb-4 text-lg">
              ₹{selectedVariant.price} • {selectedVariant.weight}
            </p>
          )}

          <p className="mb-4 text-gray-700 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-4">
            <h4 className="font-semibold text-gray-800">Ingredients</h4>
            <p className="text-sm text-gray-600">{product.ingredients}</p>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-800">Benefits</h4>
            <p className="text-sm text-gray-600">{product.benefits}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <QuantitySelector qty={qty} setQty={setQty} />

            <button
              onClick={handleAddToCart}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Add to Cart
            </button>

            <button
              onClick={handleGoToCart}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
