import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="font-display text-8xl md:text-9xl text-muted-foreground/20 font-bold mb-4">
          404
        </h1>
        <h2 className="font-display text-2xl md:text-3xl mb-3">
          Sahifa topilmadi
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">
          Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki ko&apos;chirilgan.
        </p>
        <Button asChild>
          <Link href="/">Bosh sahifaga qaytish</Link>
        </Button>
      </div>
    </div>
  );
}
