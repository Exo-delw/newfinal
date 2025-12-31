import { Card } from "../layout/Card";
import { Values } from "@/constants";

export function OurValue(){
  return (
    // Changed pt-30 pb-30 -> py-16 md:py-30
    <section className="flex flex-col items-center justify-center gap-8 md:gap-12 bg-muted py-16 md:py-30 px-4">
      
      {/* Heading: text-7xl -> text-4xl md:text-7xl */}
      <div className="text-4xl md:text-7xl font-bold mb-4 md:mb-10 text-center">
        <h1>
          {" "}
          What We{" "}
          <span className="text-primary/80">
            Value
          </span>{" "}
        </h1>
      </div>

      {/* Cards Container */}
      {/* Changed gap-18 -> gap-8 md:gap-18 */}
      <div className="flex flex-wrap items-center justify-center mx-auto gap-8 md:gap-18 w-full">
        {
          Values && Values.map((value, index) => (
            <Card
              key={index}
              variant="value"
              icon={value.icon}
              title={value.title}
              description={value.description}
            />
          ))
        }
      </div>
    </section>
  );
}