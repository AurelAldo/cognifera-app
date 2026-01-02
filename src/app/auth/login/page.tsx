"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (email.includes("admin")) {
      router.push("/dashboard/admin");
    } else {
      router.push("/dashboard/member");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white border rounded-lg p-8 w-80 shadow-sm relative">

        {/* Back Button */}
        <button
          onClick={() => router.push("/")}
          className="absolute top-4 left-4 text-sm text-gray-600 hover:text-black"
        >
          ← Back
        </button>

        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-2">
          Login Cognifera
        </h1>
        <p className="text-sm text-gray-600 text-center mb-6">
          Access the publishing system
        </p>

        {/* Input */}
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
        >
          Login
        </button>

        {/* Helper Text */}
        <p className="text-xs text-gray-500 text-center mt-4">
          Use an email containing <b>admin</b> or <b>member</b> to simulate role access
        </p>

      </div>
    </div>
  );
}
