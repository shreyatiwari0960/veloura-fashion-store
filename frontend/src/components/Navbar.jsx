import { Link } from "react-router-dom";
import {
  FaSearch,
  FaHeart,
  FaShoppingBag,
} from "react-icons/fa";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { WishlistContext } from "../context/WishlistContext";

const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white border-b sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl md:text-3xl font-bold tracking-[0.3em]">
            VELOURA
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase">

          <Link
            to="/"
            className="hover:text-amber-600 transition"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="hover:text-amber-600 transition"
          >
            Shop
          </Link>

          <Link
            to="/wishlist"
            className="hover:text-amber-600 transition"
          >
            Wishlist
          </Link>

          <Link
            to="/orders"
            className="hover:text-amber-600 transition"
          >
            Orders
          </Link>

          <Link
            to="/ai-assistant"
            className="hover:text-amber-600 transition"
          >
            AI Assistant
          </Link>

        </div>

        {/* Icons */}
        <div className="flex items-center gap-5">

          {/* Search */}
          <Link to="/shop">
            <FaSearch className="cursor-pointer text-lg hover:text-amber-600 transition" />
          </Link>

          {/* Wishlist */}
          <div className="relative">

            <Link to="/wishlist">
              <FaHeart className="cursor-pointer text-lg hover:text-red-500 transition" />
            </Link>

            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}

          </div>

          {/* Cart */}
          <div className="relative">

            <Link to="/cart">
              <FaShoppingBag className="cursor-pointer text-lg hover:text-amber-600 transition" />
            </Link>

            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItems.length}
              </span>
            )}

          </div>

          {/* Login / User */}
          {user ? (
            <div className="flex items-center gap-3">

              <span className="font-medium">
                Hi, {user.name}
              </span>

              <button
                onClick={logout}
                className="bg-black text-white px-3 py-1 rounded-lg"
              >
                Logout
              </button>

            </div>
          ) : (
            <Link
              to="/login"
              className="font-medium hover:text-amber-600 transition"
            >
              Login
            </Link>
          )}

        </div>

      </div>

    </nav>
  );
};

export default Navbar;