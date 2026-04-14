"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { drinks } from "@/data/drinks";

export default function OrderForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselected = searchParams.get("drink") || "";

  const [name, setName] = useState("");
  const [drinkId, setDrinkId] = useState(preselected);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const drink = drinks.find((d) => d.id === drinkId);
    if (!drink) return;

    const params = new URLSearchParams({
      name,
      drink: drink.name,
      price: drink.price.toFixed(2),
    });
    router.push(`/confirmation?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Your Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="drink"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Select Drink
        </label>
        <select
          id="drink"
          value={drinkId}
          onChange={(e) => setDrinkId(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
        >
          <option value="">Choose a drink...</option>
          {drinks.map((d) => (
            <option key={d.id} value={d.id}>
              {d.emoji} {d.name} — ${d.price.toFixed(2)}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={!drinkId}
        className="w-full rounded-lg bg-amber-800 py-3 text-white font-semibold hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Place Order
      </button>
    </form>
  );
}
