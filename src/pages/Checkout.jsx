import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import API from "../api";

function generateOrderId() {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.floor(1000 + Math.random() * 9000);
  return `AYU-${t}-${r}`;
}

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState(""); // ✅ For popup

  const subtotal = cart.reduce(
    (s, i) =>
      s +
      (i.selectedVariant?.priceNumber || i.priceNumber || Number(i.price) || 0) *
        i.qty,
    0
  );

  function loadRazorpayScript() {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async function placeOrder(e) {
    e.preventDefault();
    setError("");

    if (!name || !phone || !address) {
      setError("Please fill all required details.");
      return;
    }

    if (phone.length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    setLoading(true);
    const orderId = generateOrderId();

    try {
      const { data } = await API.post("/payment/create-order", {
        amount: subtotal,
      });

      const res = await loadRazorpayScript();
      if (!res) {
        setError("Razorpay SDK failed to load. Check your internet connection.");
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: "Ayur Store",
        description: "Secure Payment",
        order_id: data.id,
        handler: async function (response) {
          const payload = {
            orderId,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpayOrderId: response.razorpay_order_id,
            razorpaySignature: response.razorpay_signature,
            customer: { name, phone, address },
            items: cart.map((i) => ({
              id: i._id,
              name: i.name,
              variant: i.selectedVariant?.weight || i.weight || "",
              qty: i.qty,
              priceNumber:
                i.selectedVariant?.priceNumber || i.priceNumber || Number(i.price),
            })),
            total: subtotal,
          };

          await API.post("/orders", payload);
          clearCart();

          // ✅ Show success popup instead of alert
          setSuccessMsg(`✅ Payment Successful! Order ID: ${orderId}`);

          // Hide popup after 5s and redirect
          setTimeout(() => {
            setSuccessMsg("");
            window.location.href = "/";
          }, 5000);
        },
        prefill: { name, contact: phone },
        theme: { color: "#4E944F" },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error(err);
      setError("❌ Failed to initiate payment. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-[#FAFAF8] min-h-[90vh] py-12 relative">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 sm:p-10">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center text-gray-800 tracking-wide">
          Checkout
        </h2>

        {cart.length === 0 ? (
          <div className="text-center text-gray-500 py-16 text-lg">
            Your cart is empty 🛒
          </div>
        ) : (
          <form onSubmit={placeOrder} className="space-y-6">
            <div className="grid gap-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-700 text-base focus:ring-2 focus:ring-green-400 focus:border-green-400 shadow-sm placeholder-gray-400 transition"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-700 text-base focus:ring-2 focus:ring-green-400 focus:border-green-400 shadow-sm placeholder-gray-400 transition"
              />
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Full Address"
                rows="4"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-700 text-base focus:ring-2 focus:ring-green-400 focus:border-green-400 shadow-sm placeholder-gray-400 transition resize-none"
              />
            </div>

            <div className="bg-[#F9FAFB] p-5 rounded-xl border border-gray-200 mt-6">
              <h3 className="font-semibold text-gray-800 mb-4 text-lg">
                Order Summary
              </h3>
              <div className="space-y-2 text-gray-700">
                {cart.map((item) => (
                  <div
                    key={`${item._id}-${item.selectedVariant?.weight}`}
                    className="flex justify-between text-sm sm:text-base"
                  >
                    <span>
                      {item.name}{" "}
                      {item.selectedVariant?.weight && (
                        <span className="text-gray-500">
                          ({item.selectedVariant.weight})
                        </span>
                      )}{" "}
                      × {item.qty}
                    </span>
                    <span>
                      ₹
                      {(
                        (item.selectedVariant?.priceNumber ||
                          item.priceNumber ||
                          Number(item.price)) * item.qty
                      ).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t mt-4 pt-3 text-right font-semibold text-gray-800 text-lg">
                Total: ₹{subtotal.toFixed(2)}
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm font-medium">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl text-white font-semibold text-lg sm:text-xl transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-700 hover:bg-green-600"
              }`}
            >
              {loading ? "Processing Payment..." : "Pay Now"}
            </button>
          </form>
        )}
      </div>

      {/* ✅ Popup message */}
      {successMsg && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg text-center z-50 animate-fadeInOut">
          {successMsg}
        </div>
      )}

      {/* Optional Tailwind animation */}
      <style>
        {`
          @keyframes fadeInOut {
            0%, 100% { opacity: 0; transform: translateY(-10px); }
            10%, 90% { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeInOut {
            animation: fadeInOut 5s ease forwards;
          }
        `}
      </style>
    </section>
  );
}
