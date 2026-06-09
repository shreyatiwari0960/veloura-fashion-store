import { Link } from "react-router-dom";

const AIFeatures = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <h2 className="text-5xl font-bold text-center mb-12">
        🤖 AI Powered Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {/* AI Stylist */}
        <div className="bg-white shadow-lg rounded-2xl p-6">

          <h3 className="text-2xl font-bold mb-4">
            AI Fashion Stylist
          </h3>

          <p className="text-gray-600 mb-6">
            Get personalized fashion recommendations based on your occasion, budget, and style preferences.
          </p>

          <Link
            to="/ai-assistant"
            className="inline-block bg-black text-white px-6 py-3 rounded-xl"
          >
            Try Now
          </Link>

        </div>

        {/* AI Writer */}
        <div className="bg-white shadow-lg rounded-2xl p-6">

          <h3 className="text-2xl font-bold mb-4">
            AI Product Writer
          </h3>

          <p className="text-gray-600 mb-6">
            Generate professional fashion product descriptions instantly.
          </p>

          <Link
            to="/product-description-ai"
            className="inline-block bg-black text-white px-6 py-3 rounded-xl"
          >
            Try Now
          </Link>

        </div>

        {/* AI Support */}
        <div className="bg-white shadow-lg rounded-2xl p-6">

          <h3 className="text-2xl font-bold mb-4">
            AI Customer Support
          </h3>

          <p className="text-gray-600 mb-6">
            Get instant answers regarding delivery, returns, refunds, and orders.
          </p>

          <Link
            to="/support-ai"
            className="inline-block bg-black text-white px-6 py-3 rounded-xl"
          >
            Try Now
          </Link>

        </div>

      </div>

    </section>
  );
};

export default AIFeatures;