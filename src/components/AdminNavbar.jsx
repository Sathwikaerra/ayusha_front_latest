import React from "react";
import { Link } from "react-router-dom";

const AdminNavbar = ({ activeTab, setActiveTab, productsCount = 0, ordersCount = 0 }) => {
  const tabs = [
    { name: "Add Product" },
    { name: "Products", count: productsCount },
    { name: "Orders", count: ordersCount },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#4E944F] p-4 text-white flex flex-wrap justify-between items-center shadow-md">
      <h1 className="font-bold text-xl">Admin Panel</h1>
      <div className="flex gap-4 flex-wrap items-center">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`px-4 py-2 rounded font-semibold flex items-center gap-2 transition-colors duration-200 ${
              activeTab === tab.name
                ? "bg-white text-[#4E944F]"
                : "bg-[#3D7A3D] hover:bg-[#2F6032]"
            }`}
          >
            {tab.name}
            {tab.count !== undefined && (
              <span className="bg-red-600 text-white px-2 py-0.5 rounded-full text-sm font-bold">
                {tab.count}
              </span>
            )}
          </button>
        ))}
        <Link
          to="/"
          className="px-4 py-2 bg-green-900 text-white rounded font-semibold hover:bg-gray-100"
        >
          Go to Store
        </Link>
      </div>
    </nav>
  );
};

export default AdminNavbar;
