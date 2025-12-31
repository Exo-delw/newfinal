export function WhoWeAre() {
  return (
    // Changed px-20 to px-6 md:px-20
    <section className="relative flex flex-col items-start justify-center py-12 md:py-4 px-6 md:px-20 bg-background">
      
      <div className="mb-4 max-w-3xl text-3xl md:text-5xl font-semibold leading-snug">
        <h1>
          A{" "}
          <span className="bg-linear-to-r from-[#AE8631] to-[#28705A] bg-clip-text text-transparent">
            Dynamic
          </span>{" "}
          and Forward Thinking Company
        </h1>
      </div>

      {/* Changed text-4xl to text-xl md:text-4xl */}
      <div className="text-xl md:text-4xl max-w-5xl text-foreground/80 leading-relaxed">
        <p>
          We support organizations operating in Ethiopia and across Africa with
          end-to-end business support services designed to drive efficiency,
          scalability, and sustainable growth.
        </p>
      </div>

    </section>
  );
}