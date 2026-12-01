import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-zinc-900 transition-all">
      <div className="bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-xl text-center">
        {/* Animated Green Tick */}
        <div className="animate-bounce mb-6">
          <CheckCircle2 className="w-20 h-20 text-green-500" />
        </div>

        <h1 className="text-3xl font-bold text-zinc-800 dark:text-white mb-2">Payment Successful</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Thank you for your purchase. Your payment has been processed successfully.
        </p>

        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600 transition-all"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Success;
