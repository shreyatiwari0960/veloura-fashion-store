import { useState } from "react";
import Navbar from "../components/Navbar";
import products from "../data/products";

const AIAssistant = () => {
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState("");

  const [recommendation, setRecommendation] =
    useState("");

  const getRecommendation = () => {
    const budgetValue = Number(budget);

    let matchedProducts = products.filter(
      (product) => product.price <= budgetValue
    );

    if (
      style.toLowerCase().includes("luxury")
    ) {
      matchedProducts = matchedProducts.filter(
        (product) =>
          product.category === "Luxury" ||
          product.name
            .toLowerCase()
            .includes("gown")
      );
    }

    if (
      style.toLowerCase().includes("casual")
    ) {
      matchedProducts = matchedProducts.filter(
        (product) =>
          product.category === "Casual"
      );
    }

    if (
      style.toLowerCase().includes("modern")
    ) {
      matchedProducts = matchedProducts.filter(
        (product) =>
          product.category === "Outerwear" ||
          product.category === "Dresses"
      );
    }

    if (matchedProducts.length === 0) {
      setRecommendation(
        "No matching products found. Try increasing your budget or changing style preferences."
      );
      return;
    }

    let result = `✨ Veloura AI Recommendation\n\n`;

    result += `Occasion: ${occasion}\n`;
    result += `Budget: ₹${budget}\n`;
    result += `Style: ${style}\n\n`;

    result += `Recommended Products:\n\n`;

    matchedProducts.forEach((item) => {
      result += `• ${item.name} - ₹${item.price}\n`;
    });

    result +=
      "\nWhy these products?\n";

    result +=
      "These selections match your preferred style, occasion, and budget while maintaining Veloura's luxury fashion standards.";

    setRecommendation(result);
  };

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12">

        <h1 className="text-5xl font-bold mb-8">
          AI Fashion Stylist
        </h1>

        <div className="bg-white shadow-lg rounded-2xl p-6 space-y-4">

          <input
            type="text"
            placeholder="Occasion (Wedding, Party, Office...)"
            value={occasion}
            onChange={(e) =>
              setOccasion(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="number"
            placeholder="Budget"
            value={budget}
            onChange={(e) =>
              setBudget(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Style (Luxury, Casual, Modern...)"
            value={style}
            onChange={(e) =>
              setStyle(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <button
            onClick={getRecommendation}
            className="bg-black text-white px-8 py-4 rounded-xl"
          >
            Get AI Recommendation
          </button>

        </div>

        {recommendation && (
          <div className="mt-8 bg-white shadow-lg rounded-2xl p-6 whitespace-pre-wrap">
            {recommendation}
          </div>
        )}

      </div>
    </>
  );
};

export default AIAssistant;