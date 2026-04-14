import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-amber-900 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          ☕ Token Cafe
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-amber-200 transition-colors">
            Menu
          </Link>
          <Link
            href="/order"
            className="hover:text-amber-200 transition-colors"
          >
            Order
          </Link>
        </div>
      </div>
    </nav>
  );
}
