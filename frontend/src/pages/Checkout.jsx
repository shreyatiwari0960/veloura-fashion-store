import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";

const Checkout = () => {
  const navigate = useNavigate();

  const { cartItems, clearCart } =
    useContext(CartContext);

  const { placeOrder } =
    useContext(OrderContext);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const handleOrder = (e) => {
    e.preventDefault();

    const order = {
      orderId:
        "VLR" +
        Math.floor(Math.random() * 100000),
      customer: name,
      address,
      total,
      date: new Date().toLocaleDateString(),
    };

    placeOrder(order);

    clearCart();

    navigate("/order-success");
  };

  return (
    <>
      <Navbar />

      <section className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">
          Checkout
        </h1>

        <form
          onSubmit={handleOrder}
          className="space-y-5"
        >
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          <textarea
            rows="5"
            placeholder="Shipping Address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          <div className="bg-gray-100 p-4 rounded-xl">
            <h2 className="font-bold text-xl">
              Total: ₹{total}
            </h2>
          </div>

          <button
            type="submit"
            className="bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-800 transition"
          >
            Place Order
          </button>
        </form>
      </section>
    </>
  );
};

export default Checkout;