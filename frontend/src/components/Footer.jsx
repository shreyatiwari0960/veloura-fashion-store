const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold mb-4 tracking-[0.2em]">
              VELOURA
            </h2>

            <p className="text-gray-400">
              Luxury fashion crafted for confidence,
              elegance, and modern sophistication.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Shop
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Dresses</li>
              <li>Luxury</li>
              <li>Casual</li>
              <li>Outerwear</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Company
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>About Us</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Stay Updated
            </h3>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg text-black mb-3"
            />

            <button className="bg-white text-black px-5 py-2 rounded-lg font-medium">
              Subscribe
            </button>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500">
          © 2026 Veloura. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;