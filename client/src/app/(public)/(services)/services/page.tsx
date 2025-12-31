import Link from "next/link";
import { Services } from "@/constants";
import Image from "next/image";

export default function ServicesPage() {
 

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Our Services</h1>
        <p className="mt-4 text-lg text-slate-600">Comprehensive solutions tailored to your business needs.</p>
      </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Services.map((service) => (
            <Link key={service.title} href={service.href} >
            <div  className="group overflow-hidden relative bg-background rounded-2xl shadow-sm border hover:shadow-xl transition-shadow hover:ring-2 hover:ring-primary-light">
              <div className=" absolute inset-0 w-full h-full overflow-hidden  group-hover:scale-120 transition-all duration-200 ease-in-out  z-0">
                  <Image src={service.image} alt={service.title} fill />
              </div>

              <div className="absolute inset-0 bg-primary opacity-30 blur-md hover:ring-2 hover:ring-primary-light" />

              <div className="relative z-20 ">
              <div className="h-12 w-12 bg-accent text-white rounded-lg flex group-hover:bg-primary items-center m-4  justify-center mb-4">
                <span className="font-bold text-3xl">{service.title[0]}</span>
              </div>
              <h3 className="text-xl font-semibold text-background/90 p-2   group-hover:bg-primary transition-colors bg-accent-darker/80">
                <Link href={service.href}>
                  <span className="absolute inset-0" />
                  {service.title}
                </Link>
              </h3>
              <p className=" text-background/80 bg-foreground/40 p-3 text-md line-clamp-3">{service.description}</p>
              </div>

            </div>
            </Link>
          ))}
        </div>
      
    </div>
  );
}