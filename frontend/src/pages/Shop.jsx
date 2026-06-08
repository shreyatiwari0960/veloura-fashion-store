import { useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

const Shop = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <section className="bg-[#F8F5F0] min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-8">

          <h1 className="text-5xl font-bold mb-10">
            Shop Collection
          </h1>

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-4 rounded-xl border mb-8"
          />

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-4 mb-10">
            {[
              "All",
              "Dresses",
              "Luxury",
              "Casual",
              "Outerwear",
              "Accessories",
              "Footwear",
            ].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full border transition ${
                  selectedCategory === category
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products */}
          <div className="grid md:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default Shop;