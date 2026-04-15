"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { drinks } from "@/data/drinks";

const SIZE_OPTIONS = [
  { value: "S", label: "Small", surcharge: 0 },
  { value: "M", label: "Medium", surcharge: 1 },
  { value: "L", label: "Large", surcharge: 1.5 },
] as const;

const MILK_OPTIONS = ["Full cream", "Oat", "Almond", "Soy"] as const;

type SizeValue = (typeof SIZE_OPTIONS)[number]["value"];
type MilkValue = (typeof MILK_OPTIONS)[number];

export default function OrderForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselected = searchParams.get("drink") || "";

  const [name, setName] = useState("");
  const [drinkId, setDrinkId] = useState(preselected);
  const [size, setSize] = useState<SizeValue>("M");
  const [milk, setMilk] = useState<MilkValue>("Full cream");

  const drink = drinks.find((d) => d.id === drinkId);
  const sizeOption = SIZE_OPTIONS.find((s) => s.value === size)!;
  const totalPrice = drink ? drink.price + sizeOption.surcharge : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drink) return;

    const params = new URLSearchParams({
      name,
      drink: drink.name,
      size: sizeOption.label,
      milk,
      price: totalPrice.toFixed(2),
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

      <div>
        <span className="block text-sm font-medium text-gray-700 mb-1">
          Size
        </span>
        <div className="grid grid-cols-3 gap-2">
          {SIZE_OPTIONS.map((opt) => {
            const active = size === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSize(opt.value)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-amber-800 bg-amber-800 text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:border-amber-500"
                }`}
              >
                {opt.label}
                {opt.surcharge > 0 && (
                  <span className={`ml-1 text-xs ${active ? "text-amber-100" : "text-gray-500"}`}>
                    +${opt.surcharge.toFixed(2)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="milk"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Milk
        </label>
        <select
          id="milk"
          value={milk}
          onChange={(e) => setMilk(e.target.value as MilkValue)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
        >
          {MILK_OPTIONS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {drink && (
        <div className="flex items-center justify-between rounded-lg bg-amber-50 px-4 py-3">
          <span className="text-sm text-gray-600">Total</span>
          <span className="text-lg font-bold text-amber-900">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      )}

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
