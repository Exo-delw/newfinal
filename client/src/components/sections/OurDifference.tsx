const data =[
    "Integrated End-to-End Solutions",
    "International Standards, Local Expertise",
    "Client-Focused Delivery Model",
    "Confidential & Accountable Operations",
    "Scalable & Sustainable Approach",
    "Partnership Driven Mindset"
]


export function OurDifference(){
    return(
        <section className="px-4 py-10 md:py-16 max-w-8xl sm:px-6 lg:px-8 ml-5 md:ml-14">
        
        {/* Heading: text-5xl -> text-3xl md:text-5xl, pl-5 -> pl-0 md:pl-5 */}
        <div className="text-3xl md:text-5xl mb-8 md:mb-14 pl-0 md:pl-5 text-primary font-medium text-center md:text-left">
            <h1> What Makes Us Different</h1>
        </div>

        {/* List Container: pl-25 -> pl-0 md:pl-25, gap-10 -> gap-6 md:gap-10 */}
        <div className="flex flex-col items-start pl-0 md:pl-25 justify-center gap-6 md:gap-10">
                {
                    data.map((item, index) => (
                        // List Item: text-3xl -> text-lg md:text-3xl
                        // Added items-start for mobile multiline support
                        <div key={index} className="text-lg md:text-3xl w-full text-primary flex items-start md:items-center gap-3 md:gap-5 font-normal">

                            {/* Number: text-5xl -> text-3xl md:text-5xl, w-18 -> w-10 md:w-18 */}
                            <div className="w-10 md:w-18 mr-2 font-medium text-3xl md:text-5xl text-accent-darker shrink-0 mt-1 md:mt-0"> 
                                <span>0{index + 1}</span>
                            </div>
                            
                            {/* Pipe: text-6xl -> text-4xl md:text-6xl */}
                            <div className="text-4xl md:text-6xl text-primary/40 md:text-primary leading-none">|</div>
                            
                            {/* Text */}
                            <p className="pt-1 md:pt-0"> {item}</p>

                        </div>
                    ))
                }
        

        </div>
        </section>
    )
}