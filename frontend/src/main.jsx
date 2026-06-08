import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import CartProvider from "./context/CartContext";
import AuthProvider from "./context/AuthContext";
import WishlistProvider from "./context/WishlistContext";
import OrderProvider from "./context/OrderContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <WishlistProvider>
        <OrderProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </OrderProvider>
      </WishlistProvider>
    </AuthProvider>
  </React.StrictMode>
);