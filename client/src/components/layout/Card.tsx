import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Download, ExternalLink, FileText } from "lucide-react";

type BaseProps = {
  className?: string;
};

// ... Type definitions remain exactly the same ...
type ValueCardProps = BaseProps & {
    variant: "value";
    icon: string | React.ReactNode;
    title: string;
    description: string;
};
type BlogCardProps = BaseProps & {
  variant: "blog";
  image: string;
  title: string;
  description: string;
  href: string;
};
type ServiceCardProps = BaseProps & {
  variant: "service";
  image: string;
  title: string;
  description: string;
  href: string;
};
type TestimonialCardProps = BaseProps & {
  variant: "testimonial";
  image: string;
  title: string;
  subtitle: string;
  featured?: boolean;
};

type ResourceCardProps = BaseProps & {
  variant: "resource";
  type: 'file' | 'link';
  title: string;
  description?: string;
  thumbnail?: string | null;
  href: string; // URL to file or external site
  meta?: string; // e.g., "2.5 MB"
};

type CardProps = ValueCardProps | BlogCardProps | ServiceCardProps | TestimonialCardProps | ResourceCardProps;

export function Card(props: CardProps) {
  const base = "rounded-2xl transition-all duration-300 ";

  /* ---------- VALUE CARD ---------- */
  if (props.variant === "value") {
    return (
      <div
        className={cn(
          base,
          "w-full max-w-76 h-68 bg-[#F9FFAA] border border-accent-darker flex flex-col items-center justify-center text-center px-4 gap-4 ease-in-out hover:-translate-y-3 hover:scale-101  hover:shadow-2xl",
          props.className
        )}
      > 
      <div className="relative w-18 h-18">
      {typeof props.icon === "string" ? (
        <Image src={props.icon} alt={props.title} fill className="object-contain" />
      ) : (
        props.icon
      )}
    </div>

        <p className="font-semibold font-Lora text-3xl">
          {props.title}
        </p>

        <p className="text-foreground/90 font-Inter text-sm">
          {props.description}
        </p>
      </div>
    );
  }

  /* ---------- Service CARD ---------- */
  if (props.variant === "service") {
    return (
      <div
        className={cn(
          base,
          // Changed w-85 -> w-full max-w-[340px]
          "w-full max-w-85 h-auto md:min-h-135 bg-background border border-accent-darker/40 flex p-4 pt-4 flex-col overflow-hidden ease-in-out visuals",
          props.className
        )}
      >
        <div className="relative w-full h-55 rounded-2xl overflow-hidden shrink-0">
          <Image src={props.image} alt={props.title} fill className="object-cover" />
        </div>

        <div className="flex flex-col flex-1 pt-3 gap-2">
          <p className="font-semibold text-3xl text-center leading-relaxed">
            {props.title}
          </p>

          <p className="text-sm text-foreground/60 flex-1">
            {props.description}
          </p>

          <Link href={props.href} className="text-accent-darker ml-auto font-sm hover:underline mt-4 md:mt-0">
            Read more &rarr;
          </Link>
        </div>
      </div>
    );
  }
  
  /* ---------- BLOG CARD ---------- */
  if (props.variant === "blog") {
    return (
      <div
        className={cn(
          base,
          // Changed w-85 -> w-full max-w-[340px]
          "w-full max-w-85 h-auto md:h-130 bg-background border border-accent-darker/80 flex p-4 pt-4 flex-col overflow-hidden",
          props.className
        )}
      >
        <div className="relative w-full h-60 md:h-75 rounded-xl overflow-hidden shrink-0">
          <Image src={props.image} alt={props.title} fill className="object-cover" />
        </div>

        <div className="flex flex-col gap-1 flex-1 pt-5 ">
          <h2 className="font-semibold text-xl  md:text-2xl leading-tight">
            {props.title}
          </h2>

          <h2 className="text-xs text-foreground/80 line-clamp-3">
            {props.description}
          </h2>

          <div className="text-primary ml-auto font-md pt-2  hover:underline mt-auto">
            <Link href={props.href}>
              <h1>Read more</h1>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- TESTIMONIAL CARD ---------- */
  if (props.variant === "testimonial") {
    const isMain = props.featured;

    return (
      <div
        className={cn(
          "transition-all duration-300 flex flex-col items-center text-center gap-4",
          isMain
            ? "bg-primary text-white w-80 max-w-90 px-5 py-4 h-auto md:h-120 rounded-2xl"
            // Changed w-45 -> w-full max-w-[180px]
            : "bg-background border border-accent-darker px-3 py-3 w-45 max-w-45 h-auto md:h-60 rounded-xl",
          props.className
        )}
      >
        <div
          className={cn(
            "relative w-full overflow-hidden shrink-0",
             // Specific height adjustments for responsiveness
             isMain ? "h-64 md:h-5/7 border-8 border-white rounded-xl" : "h-32 md:h-5/7"
          )}
        >
          <Image src={props.image} alt={props.title} fill className="object-cover" />
        </div>

        <h3 className= {cn("font-semibold text-sm", isMain && "font-medium text-xl md:text-3xl")}>
          {props.title}
        </h3>

        <h1
          className={cn(
            "",
            isMain ? "text-white/80 text-sm max-w-40 pb-4 md:pb-0" : "text-[8px] font-semibold text-foreground/60"
          )}
        >
          {props.subtitle}
        </h1>
      </div>
    );
  }

  if (props.variant === "resource") {
    return (
      <div className={cn(
        "group relative bg-white  rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 w-full max-w-sm flex flex-col h-full  hover:ring-2 hover:ring-primary  ",
        props.className
      )}>
        {/* Thumbnail or Fallback Icon */}
        <div className="h-58 bg-gray-100 relative overflow-hidden flex items-center justify-center">
          {props.thumbnail ? (
            <Image src={props.thumbnail} alt={props.title} fill className="object-cover group-hover:scale-108 transition-transform duration-500" />
          ) : (
            <FileText className="w-14 h-14 text-gray-300" />
          )}
          
          {/* Overlay Button */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <a 
              href={props.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-accent-darker text-background mary px-6 py-2 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform"
            >
              {props.type === 'file' ? <Download size={18} /> : <ExternalLink size={18} />}
              {props.type === 'file' ? "Download" : "Visit Link"}
            </a>
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col bg-primary group-hover:bg-accent-darker py-9">
          <div className="flex justify-between items-start mb-2">
            <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${props.type === 'file' ? 'bg-background text-amber-600' : 'bg-background text-purple-700'}`}>
              {props.type === 'file' ? 'Document' : 'External Link'}
            </span>
            {props.meta && <span className="text-xs text-background">{props.meta}</span>}
          </div>
          
          <h3 className="text-lg font-bold text-background leading-relaxed mb-2 line-clamp-2">{props.title}</h3>
          <p className="text-sm text-background/80 line-clamp-3 mb-4 flex-1">{props.description}</p>
        </div>
      </div>
    );
  }

  return null;
}