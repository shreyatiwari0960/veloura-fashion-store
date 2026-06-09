import { useState } from "react";
import Navbar from "../components/Navbar";

const SupportAI = () => {
  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const getResponse = () => {
    const q = question.toLowerCase();

    if (
      q.includes("delivery") ||
      q.includes("shipping")
    ) {
      setAnswer(
        "🚚 Veloura deliveries typically arrive within 3–5 business days. You will receive tracking information once your order is dispatched."
      );
    }

    else if (
      q.includes("return")
    ) {
      setAnswer(
        "↩️ Veloura offers a 7-day return policy. Products must be unused and in original condition."
      );
    }

    else if (
      q.includes("refund")
    ) {
      setAnswer(
        "💰 Refunds are processed within 5–7 business days after successful return verification."
      );
    }

    else if (
      q.includes("order")
    ) {
      setAnswer(
        "📦 Your order status can be checked from the Orders section. If your order is delayed, please contact support."
      );
    }

    else {
      setAnswer(
        "🤖 I couldn't understand your question. Try asking about delivery, returns, refunds, or orders."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-12">

        <h1 className="text-5xl font-bold mb-8">
          AI Customer Support
        </h1>

        <div className="bg-white shadow-lg rounded-2xl p-6 space-y-4">

          <input
            type="text"
            placeholder="Ask a question..."
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <button
            onClick={getResponse}
            className="bg-black text-white px-8 py-4 rounded-xl"
          >
            Ask AI
          </button>

        </div>

        {answer && (
          <div className="mt-8 bg-white shadow-lg rounded-2xl p-6">
            {answer}
          </div>
        )}

      </div>
    </>
  );
};

export default SupportAI;