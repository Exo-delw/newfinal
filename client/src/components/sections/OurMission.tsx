export function OurMission() {
  return (
    // Changed: flex-col for mobile
    // px-16 -> px-6 md:px-16
    <section className="relative flex flex-col md:flex-row gap-6 md:gap-10 items-center md:items-start py-10 md:py-4 px-6 md:px-16 bg-background">

      {/* Heading Container */}
      <div className="w-full md:w-1/4 text-center md:mt-10">
              {/* text-6xl -> text-4xl md:text-6xl */}
              <h1 className="text-4xl md:text-6xl font-bold"> 
                  Our 
                  {" "}<span className="bg-linear-to-r from-[#AE8631] to-[#28705A] bg-clip-text text-transparent">
                      Mission
                      </span>{" "}
              </h1>
      </div>

      {/* Text Container */}
      <div className="w-full md:w-3/4 flex flex-col items-center">
          {/* text-4xl -> text-lg md:text-4xl */}
          <p className="text-lg md:text-4xl font-poppins text-center leading-relaxed max-w-6xl px-4 text-foreground/60">
            To deliver integrated, reliable, and   innovative business solutions that enable organizations, investors, and international partners to operate efficiently, sustainably, and confidently <span className=" flex h-1 " ></span> in Ethiopia and across Africa.
          </p>
      </div>

    </section>
  );
}