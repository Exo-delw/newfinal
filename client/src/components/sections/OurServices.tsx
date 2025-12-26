import { Services } from "@/constants";
import { Card } from "../layout/Card";
export function OurServices(){
    return (
        <section className="">
            <div className=" p-18 pb-25">
                <h1 className="text-6xl text-center  text-primary font-bold"> Our Services</h1>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-x-14 gap-y-5 px-18">
                {
                    Services.map((service, index) => (
                        <div key={index}> 
                        <Card
                            variant="blog"
                            image={service.icon}
                            title={service.title}
                            description={service.description}
                            href="#"
                        />
                        </div>

                    ))
                }

            </div>

        
        </section>
    )
}