import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="min-h-screen bg-[#F8F5F0]">
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-2 items-center gap-12">

        {/* Left Side */}
        <div>
          <p className="uppercase tracking-[0.4em] mb-4 text-sm">
            Veloura 2026 Collection
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Luxury In
            <br />
            Every Thread
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            Discover timeless fashion crafted for elegance,
            confidence, and modern sophistication.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-black text-white px-8 py-4 rounded-full hover:scale-105 transition"
          >
            Shop Collection
          </Link>
        </div>

        {/* Right Side */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c"
            alt="Fashion Model"
            className="w-full h-[700px] object-cover rounded-3xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;