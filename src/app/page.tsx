import DrinkCard from "@/components/DrinkCard";
import { drinks } from "@/data/drinks";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-amber-900">Our Menu</h1>
        <p className="text-gray-600 mt-2">
          Handcrafted drinks made with love and the finest beans
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {drinks.map((drink) => (
          <DrinkCard key={drink.id} drink={drink} />
        ))}
      </div>
    </div>
  );
}
