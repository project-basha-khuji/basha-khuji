import React, { useState } from "react";

const allListings = [
  {
    id: 1,
    title: "2 BHK in Dhanmondi",
    rent: "20,000 BDT/month",
    desc: "Spacious flat with 2 bedrooms, near shopping center.",
    img: "/home1.jpg",
    category: "Apartments",
  },
  {
    id: 2,
    title: "1 BHK in Mirpur",
    rent: "12,000 BDT/month",
    desc: "Affordable flat near Metro station.",
    img: "/home2.avif",
    category: "Apartments",
  },
  {
    id: 3,
    title: "3 BHK in Gulshan",
    rent: "45,000 BDT/month",
    desc: "Luxury apartment with modern facilities.",
    img: "/home3.avif",
    category: "Apartments",
  },
  {
    id: 4,
    title: "Sublet in Banani",
    rent: "8,000 BDT/month",
    desc: "Single room sublet for female, utilities included.",
    img: "/home1.jpg",
    category: "Sublets",
  },
  {
    id: 5,
    title: "Office Space in Motijheel",
    rent: "60,000 BDT/month",
    desc: "1200 sq ft office space in prime commercial area.",
    img: "/home1.jpg",
    category: "Offices",
  },
  {
    id: 6,
    title: "Shop in New Market",
    rent: "25,000 BDT/month",
    desc: "300 sq ft shop with high footfall location.",
    img: "/home1.jpg",
    category: "Shops",
  },
];

export default function Listings({ selectedCategory }) {
  const listings =
    selectedCategory && selectedCategory !== "All"
      ? allListings.filter((l) => l.category === selectedCategory)
      : allListings;

  return (
    <section className="py-16 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10 text-blue-300">Featured Listings</h2>
      <div className="flex flex-wrap justify-center gap-10">
        {listings.map((listing) => (
          <div
            key={listing.id}
            className="card w-80 bg-base-100 shadow-xl"
          >
            <figure>
              <img
                src={listing.img}
                alt={listing.title}
                className="h-52 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title">{listing.title}</h3>
              <p className="text-blue-600 font-semibold">{listing.rent}</p>
              <p>{listing.desc}</p>
              <div className="card-actions justify-end">
                <button className="btn btn-primary">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
