import { Services } from "@/constants";
import { Card } from "../layout/Card";

export function OurServices(){
    return (
        <section className="">
            {/* Changed p-18 -> py-10 px-4 md:p-18 */}
            <div className="py-10 px-4 md:p-18 md:pb-25">
                {/* Changed text-6xl -> text-4xl md:text-6xl */}
                <h1 className="text-4xl md:text-6xl text-center text-primary font-bold"> Our Services</h1>
            </div>

            {/* Changed px-18 -> px-4 md:px-18, gap-x-14 -> gap-6 md:gap-x-14 */}
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-x-14 md:gap-y-5 px-4 md:px-18">
                {
                    Services && Services.map((service, index) => (
                        <div key={index} className="w-full md:w-auto flex justify-center"> 
                        <Card
                            variant="service"
                            image={service.image}
                            title={service.title}
                            description={service.description}
                            href={service.href}
                        />
                        </div>

                    ))
                }

            </div>

        
        </section>
    )
}