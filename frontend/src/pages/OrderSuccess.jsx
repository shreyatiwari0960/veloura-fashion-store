import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const OrderSuccess = () => {
  return (
    <>
      <Navbar />

      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">

        <h1 className="text-5xl font-bold text-green-600 mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 mb-8">
          Thank you for shopping with Veloura.
        </p>

        <Link
          to="/orders"
          className="bg-black text-white px-8 py-4 rounded-xl"
        >
          View Orders
        </Link>

      </section>
    </>
  );
};

export default OrderSuccess;

