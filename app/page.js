"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-6">
      <h1 className="text-3xl font-bold">Welcome to Signin Login</h1>
      <p className="text-gray-600">Choose an option to continue:</p>

      <div className="flex gap-4">
        <Link
          href="/signup"
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          Signup
        </Link>
        <Link
          href="/login"
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
