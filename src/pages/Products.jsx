import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import CategoryTabs from "../components/CategoryTabs";
import { fetchProducts } from "../store/productsSlice";
import { addToCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector(s => s.products);
  const [active, setActive] = useState("Foods");

  useEffect(() => { dispatch(fetchProducts()); }, [dispatch]);

  const categories = ["Foods", "Naturals"];
  const filtered = items.filter(p => p.category === active);

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <CategoryTabs categories={categories} active={active} setActive={setActive} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => (
          <ProductCard
            key={p.id}
            product={p}
            onView={() => navigate(`/products/${p._id}`)}
            onAdd={(prod) => dispatch(addToCart({ product: prod, qty: 1 }))}
          />
        ))}
      </div>
    </div>
  );
}
