import { useContext } from "react";
import Navbar from "../components/Navbar";
import { WishlistContext } from "../context/WishlistContext";

const Wishlist = () => {
  const {
    wishlistItems,
    removeFromWishlist,
  } = useContext(WishlistContext);

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-8">
          My Wishlist
        </h1>

        {wishlistItems.length === 0 ? (
          <h2 className="text-xl text-gray-500">
            Your wishlist is empty.
          </h2>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">

            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white shadow rounded-2xl overflow-hidden"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-4">

                  <h2 className="font-semibold text-lg">
                    {item.name}
                  </h2>

                  <p className="text-gray-600">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() =>
                      removeFromWishlist(item.id)
                    }
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>
    </>
  );
};

export default Wishlist;