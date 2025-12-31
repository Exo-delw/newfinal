export function OurVission() {
  return (
    // Changed: flex-col-reverse for mobile (text first usually better, but keeping image top for visual flow)
    // px-16 -> px-6 md:px-16
    <section className="relative flex flex-col md:flex-row gap-8 md:gap-10 items-center md:items-start justify-center py-10 md:py-4 px-6 md:px-16 bg-background">

      {/* Image Container: Full width on mobile, half on desktop */}
      <div className="w-full md:w-1/2 md:p-8  flex justify-center md:justify-start">
         <img 
            alt="stenar_office" 
            src="/images/stenar_offlog.png" 
            className="w-2/3 md:h-125  md:w-full max-w-sm md:max-w-none" // Control size on mobile
         />
      </div>

      {/* Text Container */}
      <div className="flex flex-col items-center md:items-start w-full md:w-1/2 text-center md:text-left md:pt-12">
          
          {/* Heading: text-6xl -> text-4xl md:text-6xl */}
          <h2 className="text-4xl md:text-6xl font-bold font-poppins max-w-5xl text-foreground">
              Our {" "}<span className="bg-linear-to-r from-[#AE8631] to-[#28705A] bg-clip-text text-transparent">
              Vission
              </span>{" "}
          </h2>

          {/* Paragraph: text-4xl -> text-lg md:text-4xl */}
          <p className="text-lg md:text-3xl font-medium p-0 pt-4 md:p-4 md:pt-8 text-foreground/60 leading-relaxed">
              To be a leading integrated business solutions partner in Ethiopia and Africa, enabling organizations, investors, and international partners to achieve sustainable growth through innovative, reliable, and internationally aligned services by 2035.
          </p>

      </div>

    </section>
  );
}