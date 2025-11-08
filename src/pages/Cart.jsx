import React from "react";
import { useCart } from "../contexts/CartContext";
import { Link } from "react-router-dom";

export default function CartPage() {
  const { cart, updateQty, removeFromCart } = useCart();

  const subtotal = cart.reduce(
    (s, i) =>
      s +
      (i.selectedVariant?.priceNumber ||
        i.priceNumber ||
        Number(i.price) ||
        0) *
        i.qty,
    0
  );

  return (
    <section className="py-10 bg-[#FAFAF8] min-h-[80vh]">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center text-gray-800">
          Your Cart
        </h2>

        {cart.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            Your cart is empty 🛒
          </div>
        ) : (
          <>
            {/* ✅ Scrollable container for mobile */}
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300">
              {cart.map((c) => {
                const price =
                  c.selectedVariant?.priceNumber ||
                  c.priceNumber ||
                  Number(c.price) ||
                  0;
                const weight =
                  c.selectedVariant?.weight || c.weight || "—";

                return (
                  <div
                    key={`${c._id}-${weight}`}
                    className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border rounded-lg p-3 sm:p-4 shadow-sm"
                  >
                    {/* Product Image */}
                    <img
                      src={c.image || "/images/placeholder.png"}
                      alt={c.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-md"
                    />

                    {/* Product Details */}
                    <div className="flex-1 text-center sm:text-left">
                      <div className="font-semibold text-gray-800 text-sm sm:text-base">
                        {c.name}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500">
                        Variant: {weight}
                      </div>
                      <div className="text-[#9FC98D] font-bold mt-1 text-sm sm:text-base">
                        ₹{price * c.qty}
                      </div>
                    </div>

                    {/* Quantity Controls + Remove */}
                    <div className="flex flex-col items-center sm:items-end">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQty(
                              c._id,
                              c.selectedVariant?.weight,
                              Math.max(1, c.qty - 1)
                            )
                          }
                          className="px-2 sm:px-3 py-1 border rounded text-sm"
                        >
                          -
                        </button>
                        <div className="px-2 text-sm sm:text-base">{c.qty}</div>
                        <button
                          onClick={() =>
                            updateQty(
                              c._id,
                              c.selectedVariant?.weight,
                              c.qty + 1
                            )
                          }
                          className="px-2 sm:px-3 py-1 border rounded text-sm"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(c._id, c.selectedVariant?.weight)
                        }
                        className="text-red-600 text-xs sm:text-sm mt-2 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ✅ Subtotal + Checkout */}
            <div className="mt-6 text-center sm:text-right border-t pt-4">
              <div className="text-base sm:text-lg font-semibold text-gray-800">
                Subtotal: ₹{subtotal.toFixed(2)}
              </div>
              <Link
                to="/checkout"
                className="mt-4 inline-block px-5 sm:px-6 py-2 bg-green-800 text-white rounded-md hover:bg-[#8AB879] transition text-sm sm:text-base"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
