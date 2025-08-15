"use client";
import Header from "@/components/Header";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Company</h1>
      <p className="mb-6 text-gray-700">
        We create solutions that make your life easier.
      </p>
      <button
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => router.push("/signUp")}
      >
        Login
      </button>
    </div>
  );
}
