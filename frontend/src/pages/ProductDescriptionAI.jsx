import { useState } from "react";
import Navbar from "../components/Navbar";

const ProductDescriptionAI = () => {
  const [productName, setProductName] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [audience, setAudience] =
    useState("");

  const [description, setDescription] =
    useState("");

  const generateDescription = () => {
    const generated = `
✨ ${productName}

Introducing the ${productName}, a premium addition to Veloura's ${category} collection.

Designed for ${audience}, this piece combines elegance, comfort, and modern sophistication.

Crafted with attention to detail and timeless styling, the ${productName} delivers a luxurious fashion experience suitable for both everyday wear and special occasions.

Upgrade your wardrobe with confidence and experience fashion redefined by Veloura.
`;

    setDescription(generated);
  };

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12">

        <h1 className="text-5xl font-bold mb-8">
          AI Product Description Generator
        </h1>

        <div className="bg-white shadow-lg rounded-2xl p-6 space-y-4">

          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) =>
              setProductName(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Target Audience"
            value={audience}
            onChange={(e) =>
              setAudience(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <button
            onClick={generateDescription}
            className="bg-black text-white px-8 py-4 rounded-xl"
          >
            Generate Description
          </button>

        </div>

        {description && (
          <div className="mt-8 bg-white shadow-lg rounded-2xl p-6 whitespace-pre-wrap">
            {description}
          </div>
        )}

      </div>
    </>
  );
};

export default ProductDescriptionAI;