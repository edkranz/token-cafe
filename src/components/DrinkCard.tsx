import { Drink } from "@/data/drinks";
import Link from "next/link";

export default function DrinkCard({ drink }: { drink: Drink }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="text-4xl mb-3">{drink.emoji}</div>
      <h3 className="text-lg font-semibold text-amber-900">{drink.name}</h3>
      <p className="text-sm text-gray-600 mt-1">{drink.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-lg font-bold text-amber-800">
          ${drink.price.toFixed(2)}
        </span>
        <Link
          href={`/order?drink=${drink.id}`}
          className="rounded-full bg-amber-800 px-4 py-1.5 text-sm font-medium text-white hover:bg-amber-700 transition-colors"
        >
          Order
        </Link>
      </div>
    </div>
  );
}
