import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Categories from "./components/Categories.jsx";
import Listings from "./components/Listings.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      {/* Pass state setter to Categories */}
      <Categories onSelect={setSelectedCategory} />
      {/* Pass current category to Listings */}
      <Listings selectedCategory={selectedCategory} />
      <CTA />
      <Footer />
    </div>
  );
}
