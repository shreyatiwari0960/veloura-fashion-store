import Navbar from "../components/Navbar";

const AIAssistant = () => {
  return (
    <>
      <Navbar />

      <section className="max-w-4xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-6">
          AI Fashion Assistant
        </h1>

        <div className="bg-white shadow rounded-2xl p-6">

          <p className="text-gray-600 mb-4">
            Coming Soon: Personalized fashion recommendations powered by AI.
          </p>

        </div>

      </section>
    </>
  );
};

export default AIAssistant;