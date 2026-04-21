import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

export default function EcommerceDropdown() {
  const [open, setOpen] = useState(false);

  const categories = [
    "Electronics",
    "Fashion",
    "Home & Living",
    "Beauty & Personal Care",
    "Sports & Outdoors",
    "Toys & Games",
    "Automotive",
    "Books & Stationery",
    "Groceries",
    "Health",
  ];

  return (
    <div className="relative inline-block"> 
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="bg-white/35 backdrop-blur-md w-auto h-auto p-3 rounded-xl hover:bg-slate-50/20 cursor-pointer transition-all duration-150 hover:translate-y-0.5"
      >
        <SlidersHorizontal size={24} />
      </button>

      {/* Dropdown */}
      <div
        className={`absolute -left-20 mt-3 w-64 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 overflow-hidden transition-all duration-300 ease-out ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Categories
          </h3>

          <ul className="space-y-2">
            {categories.map((cat, index) => (
              <li
                key={index}
                className="px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-300 cursor-pointer transition-all duration-150"
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
