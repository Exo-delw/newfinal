import Image from "next/image";
import Link from "next/link";

interface CTASectionProps {
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  overlay?: boolean;
  overlayOpacity?: number; // 0 → 1
}

export default function CTASection({
  title,
  description,
  buttonText,
  imageSrc,
  overlay = true,
  overlayOpacity = 0.7,
}: CTASectionProps) {
  return (
    <section className="relative  py-32 text-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 blur-[1px] overflow-hidden">
  <Image
    src="/images/getintouch.png"
    alt="CTA background"
    fill
    priority
    className="object-cover "
  />
  {overlay && (
    <div
      className="absolute inset-0 bg-background/85 blur-md"
      style={{ opacity: overlayOpacity }}
    />
  )}
</div>


      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#064028]">
          {title}
        </h2>

        <p className="mb-8 whitespace-pre-wrap text-foregorund/70 text-lg md:text-xl md:max-w-130 text-center leading-7   mx-auto">
          {description}
        </p>

<Link href="/contact" >
        <button
          className="bg-[#064028] text-white font-bold rounded-[12px] shadow-lg hover:bg-[#9d7000] transition-colors w-61 h-12"
        >
          {buttonText}
        </button>
        </Link>
      </div>
    </section>
  );
}
