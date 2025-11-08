import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';
import AddToCartButton from './AddToCartButton';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
      if (res.data.variants?.length) setSelected(res.data.variants[0]);
    });
  }, [id]);

  if (!product) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex flex-col md:flex-row items-start gap-8">
        {/* ✅ Responsive image container */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={product.image || '/images/placeholder.png'}
            alt={product.name}
            className="
              w-full
              max-w-sm
              md:max-w-md
              aspect-[4/3]
              object-cover
              rounded-lg
              shadow-sm
              border
              border-gray-100
            "
          />
        </div>

        {/* ✅ Product info section */}
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            {product.name}
          </h1>

          {product.description && (
            <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
              {product.description}
            </p>
          )}

          {product.ingredients && (
            <p className="mt-2 text-gray-500 text-sm italic">
              Ingredients: {product.ingredients}
            </p>
          )}

          {/* ✅ Variant Selector */}
          {product.variants?.length > 0 && (
            <div className="mt-5">
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Choose Weight
              </label>
              <select
                value={selected?.weight}
                onChange={(e) =>
                  setSelected(
                    product.variants.find((v) => v.weight === e.target.value)
                  )
                }
                className="border rounded-md px-3 py-2 text-sm w-full focus:ring-2 focus:ring-green-200"
              >
                {product.variants.map((v, i) => (
                  <option key={i} value={v.weight}>
                    {v.weight} - ₹{v.priceNumber}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* ✅ Price + Add to Cart */}
          <div className="mt-6 flex items-center gap-4">
            <div className="text-green-900 text-2xl font-bold">
              ₹{selected?.priceNumber || product.priceNumber}
            </div>
            <AddToCartButton
              item={{
                ...product,
                selectedVariant: selected,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
