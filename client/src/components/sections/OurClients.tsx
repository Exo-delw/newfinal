"use client";
import { useEffect, useState } from "react";
import { Card } from "../layout/Card";
import { Testimonials } from "@/constants";
import { testimonialService } from "@/services/testimonialService";
import { Testimonial } from "@/types";

export function OurClients() {
  const [featuredTestimonials, setFeaturedTestimonial] = useState(Testimonials[0]);

  const [list, setList] = useState<Testimonial[]>([]);
  const [featured, setFeatured] = useState<Testimonial | null>(null);

  useEffect(() => {
    testimonialService.getAll().then((data) => {
      setList(data);
      // Default to the one marked 'is_featured', or just the first one
      const main = data.find(t => t.is_featured) || data[0];
      setFeatured(main);
    });
  }, []);

  if (!featured) return null; 

  const miniTestimonials = list.filter(t => t.id !== featured.id);


  return (
    
    <section className="relative p-4 pt-10 pb-10 md:p-10 md:ml-10 md:pt-40 flex flex-col md:flex-row gap-8 md:gap-8 items-center md:items-stretch">

      {/* Heading: text-4xl -> text-3xl md:text-4xl, text-center md:text-end */}
      {/* Removed absolute positioning on mobile for natural flow */}
      <h1 className="relative md:absolute z-50 md:top-0 md:right-35 text-3xl md:text-5xl font-bold text-primary text-center md:text-end mb-4 md:mb-0"> 
        What Our Clients Say
      </h1>

      {/* Quote Bubble */}
      {/* Mobile: Relative position, auto width. Desktop: Absolute, fixed width */}
      <div className="relative md:absolute w-full md:w-xl text-sm rounded-2xl h-auto md:h-4xl p-4 md:p-7 md:pr-18 border-2 border-accent-darker/60 z-20 bg-white/90 md:bg-transparent backdrop-blur-sm order-2 md:order-0 md:top-2/17 md:left-83 mt-4 md:mt-0 shadow-sm md:shadow-none">
      <p className="max-w-lg text-center md:text-left text-foreground md:text-md">
          "{featured.content}"
        </p>
      </div>

      <div className="absolute bottom-50 w-3/4 -z-10  ml-35 h-1 bg-primary">  </div>

      {/* Main Featured Card */}
      <div className="flex items-center justify-center p-0 md:p-5 order-1 md:order-0 z-10">
        <Card
          variant="testimonial"
          image={featured.image || "/images/placeholder_user.jpg"}
          title={featured.title}
          featured
          subtitle={featured.subtitle}
        />
      </div>

      {/* Mini Cards (Selector) */}
      {/* Mobile: Horizontal Scroll (snap). Desktop: Flex Row */}
      <div className="flex md:items-end justify-start md:justify-center gap-4 md:gap-10 ml-0  order-3 md:order-0 w-full overflow-x-auto md:overflow-visible pb-4 md:pb-8 snap-x">
        {
          miniTestimonials.map((testimonial, index) => (
            <button 
              key={index} 
              onClick={() => setFeatured(testimonial)}
              className="snap-center shrink-0 hover:scale-105 transition-transform"
            >
              <Card
                variant="testimonial"
                image={testimonial.image || "/images/placeholder_user.jpg"}
                title={testimonial.title}
                subtitle={testimonial.subtitle}
              />
            </button>
          ))
        }
      </div>
    </section>
  );
}