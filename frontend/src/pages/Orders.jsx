import { useContext } from "react";
import Navbar from "../components/Navbar";
import { OrderContext } from "../context/OrderContext";

const Orders = () => {
  const { orders } = useContext(OrderContext);

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <h2>No Orders Yet.</h2>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order.orderId}
                className="bg-white shadow rounded-2xl p-6"
              >
                <h2 className="font-bold">
                  Order ID: {order.orderId}
                </h2>

                <p>
                  Total: ₹{order.total}
                </p>

                <p className="text-green-600">
                  Status: Confirmed
                </p>
              </div>
            ))}

          </div>
        )}

      </section>
    </>
  );
};

export default Orders;