import React from "react";

export default function Categories({ onSelect }) {
  const categories = [
    { name: "All", icon: "🌐" },
    { name: "Apartments", icon: "🏠" },
    { name: "Sublets", icon: "🛏️" },
    { name: "Offices", icon: "🏢" },
    { name: "Shops", icon: "🛒" },
  ];

  return (
    <section className="py-10 text-center">
      <h2 className="text-3xl font-bold mb-6">Browse by Category</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => onSelect(cat.name)}
            className="btn btn-outline btn-lg flex items-center gap-2"
          >
            <span>{cat.icon}</span> {cat.name}
          </button>
        ))}
      </div>
    </section>
  );
}
