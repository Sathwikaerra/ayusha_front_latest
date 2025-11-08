// src/components/Orders.jsx
import React, { useEffect, useState } from "react";
import API from "../api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/admin/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch orders. Try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="min-h-[80vh] py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-playfair font-extrabold text-gray-800 mb-8 text-center tracking-tight">
          Your Orders
        </h2>

        {loading ? (
          <p className="text-center text-gray-500 text-lg">Loading orders...</p>
        ) : error ? (
          <p className="text-center text-red-600 text-lg">{error}</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">You have no orders yet.</p>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                  <p className="font-semibold text-gray-800 text-lg">
                    Order ID: <span className="text-green-700">{order.orderId}</span>
                  </p>
                  <p className="text-gray-600 text-sm sm:text-base mt-2 sm:mt-0">
                    Total: <span className="font-medium text-gray-800">₹{order.total.toFixed(2)}</span>
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm sm:text-base">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        <span className="font-medium text-gray-800">{item.name}</span>{" "}
                        {item.variant && <span className="text-gray-500">({item.variant})</span>} ×{" "}
                        <span className="font-semibold text-gray-800">{item.qty}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
