import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="font-display text-8xl md:text-9xl text-gray-200 font-bold mb-4">404</h1>
        <h2 className="font-display text-2xl md:text-3xl text-gray-900 mb-3">Sahifa topilmadi</h2>
        <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
          Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki ko&apos;chirilgan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-5 py-2.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors"
        >
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
