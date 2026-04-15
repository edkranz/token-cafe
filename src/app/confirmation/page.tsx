"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "Friend";
  const drink = searchParams.get("drink") || "your drink";
  const size = searchParams.get("size");
  const milk = searchParams.get("milk");
  const price = searchParams.get("price") || "0.00";

  return (
    <div className="max-w-md mx-auto px-4 py-12 text-center">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-amber-200">
        <div className="text-5xl mb-4">🎉</div>
        <h1 className="text-2xl font-bold text-amber-900 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-gray-600 mb-2">
          Thanks, <span className="font-semibold">{name}</span>! Your{" "}
          <span className="font-semibold">{drink}</span> is being prepared.
        </p>
        {(size || milk) && (
          <p className="text-sm text-gray-500 mb-6">
            {size && <span>Size {size}</span>}
            {size && milk && <span> · </span>}
            {milk && <span>{milk} milk</span>}
          </p>
        )}
        <div className="bg-amber-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-500">Total</p>
          <p className="text-2xl font-bold text-amber-800">${price}</p>
        </div>
        <Link
          href="/"
          className="inline-block rounded-full bg-amber-800 px-6 py-2 text-white font-medium hover:bg-amber-700 transition-colors"
        >
          Back to Menu
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
