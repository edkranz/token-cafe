import { Suspense } from "react";
import OrderForm from "@/components/OrderForm";

export default function OrderPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-amber-900 mb-8 text-center">
        Place Your Order
      </h1>
      <div className="bg-white rounded-xl p-8 shadow-sm border border-amber-200">
        <Suspense fallback={<div>Loading...</div>}>
          <OrderForm />
        </Suspense>
      </div>
    </div>
  );
}
