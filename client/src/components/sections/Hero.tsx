import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Global Trading <br className="hidden sm:inline" />
          <span className="text-blue-600">Solutions for Tomorrow</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Stenar Trading PLC connects businesses with global markets. We provide 
          reliable import/export services, logistics, and supply chain management.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/contact">Partner With Us</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}