import { useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <h2 className="text-xl text-gray-500">
            Your cart is empty.
          </h2>
        ) : (
          <>
            <div className="space-y-6">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white shadow rounded-2xl p-5"
                >

                  <div className="flex justify-between items-center">

                    <div>
                      <h2 className="text-xl font-semibold">
                        {item.name}
                      </h2>

                      <p className="text-gray-600">
                        ₹{item.price}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded"
                    >
                      Remove
                    </button>

                  </div>

                  <div className="flex items-center gap-4 mt-4">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="bg-gray-200 px-4 py-2 rounded"
                    >
                      -
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      className="bg-gray-200 px-4 py-2 rounded"
                    >
                      +
                    </button>

                  </div>

                </div>
              ))}

            </div>

            <div className="mt-10 bg-white shadow rounded-2xl p-6">

              <h2 className="text-3xl font-bold">
                Total: ₹{total}
              </h2>

              <div className="mt-6">
                <Link
                    to="/checkout"
                    className="bg-black text-white px-6 py-3 rounded-xl"
                >
                    Proceed To Checkout
                </Link>
              </div>

            </div>
          </>
        )}

      </section>
    </>
  );
};

export default Cart;