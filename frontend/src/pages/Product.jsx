import { useParams } from "react-router-dom";
import { useContext } from "react";
import products from "../data/products";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

const Product = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center h-screen">
          <h1 className="text-4xl font-bold">
            Product Not Found
          </h1>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-2 gap-12">

          {/* Product Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[700px] object-cover rounded-3xl shadow-lg"
            />
          </div>

          {/* Product Details */}
          <div>

            <h1 className="text-5xl font-bold mb-4">
              {product.name}
            </h1>

            <p className="text-3xl font-semibold mb-4">
              ₹{product.price}
            </p>

            <p className="text-xl text-amber-500 mb-6">
              ⭐ {product.rating}
            </p>

            <div className="space-y-3 mb-8">

              <p className="text-gray-600">
                {product.description}
              </p>

              <p className="text-green-600 font-medium">
                In Stock ({product.stock})
              </p>

              <p>
                <span className="font-semibold">
                  Category:
                </span>{" "}
                {product.category}
              </p>

              <p>
                🚚 Free Delivery in 3–5 Days
              </p>

              <p>
                ↩️ 7-Day Easy Returns
              </p>

            </div>

            <button
              onClick={() => {
                addToCart(product);
                alert("Product added to cart!");
              }}
              className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition"
            >
              Add To Cart
            </button>

            <button
              onClick={() => {
                addToWishlist(product);
                alert("Product added to wishlist!");
              }}
              className="bg-gray-200 text-black px-8 py-4 rounded-full hover:bg-gray-300 transition ml-4"
            >
              Add To Wishlist
            </button>

          </div>

        </div>

      </section>
    </>
  );
};

export default Product;