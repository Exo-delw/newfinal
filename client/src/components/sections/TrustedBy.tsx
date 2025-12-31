import Image from "next/image";

const logos = [
  "/logos/company_logo_1.png",
  "/logos/company_logo_2.png",
  "/logos/company_logo_3.png",
  "/logos/company_logo_4.png",
  "/logos/company_logo_5.png",
  "/logos/company_logo_6.png",
  "/logos/company_logo_7.png",
  "/logos/company_logo_8.png",
];

export function TrustedBy() {
  return (
    <section className="py-8 md:py-12 overflow-hidden bg-muted">
      {/* Title */}
      <div className="text-center mb-6 md:mb-10">
        {/* Changed text-6xl -> text-4xl md:text-6xl */}
        <h2 className="text-4xl md:text-6xl font-semibold text-primary">
          Trusted By
        </h2>
      </div>

      {/* Marquee wrapper */}
      <div className="relative w-full overflow-hidden">
        {/* Track */}
        {/* Changed gap-22 -> gap-10 md:gap-22 */}
        <div className="flex w-max animate-marquee gap-10 md:gap-22">

          {/* First set */}
          {logos.map((logo, i) => (
            <LogoItem key={`logo-1-${i}`} src={logo} />
          ))}

          {/* Duplicate set */}
          {logos.map((logo, i) => (
            <LogoItem key={`logo-2-${i}`} src={logo} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Logo item ---------- */
function LogoItem({ src }: { src: string }) {
  return (
    // Changed h-35 w-40 -> h-20 w-24 md:h-35 md:w-40
    <div className="relative h-20 w-24 md:h-35 md:w-40 shrink-0 opacity-100 grayscale hover:grayscale-0 hover:opacity-90 transition">
      <Image
        src={src}
        alt="Company logo"
        fill
        className="object-contain"
      />
    </div>
  );
}