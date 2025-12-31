import Link from "next/link";
import { Button } from "../ui/button";

export function GetInTouch() {
    return(
        // Changed h-135 -> min-h-[500px] md:h-135
        <section className="relative flex flex-col items-center justify-center gap-6 md:gap-3 min-h-125 md:h-135 md:mb-32 px-4 overflow-hidden">
            
            {/* Added object-cover to prevent image distortion */}
            <img src="/images/getintouch.png" alt="background" className="absolute w-full h-full z-0 object-cover " />
            <div className="absolute bg-background opacity-45 z-20 w-full h-full" />

            {/* Heading 1: text-5xl -> text-3xl md:text-5xl */}
            <h1 className="text-3xl md:text-5xl text-primary max-w-4xl text-center font-semibold leading-snug z-50">
                Interested in strengthening your organizations capacity and systems?
            </h1>

            {/* Heading 2: text-4xl -> text-xl md:text-4xl */}
            <h2 className="text-xl md:text-4xl max-w-3xl text-background text-center font-medium z-50 mt-2">
                Lets explore tailored solutions together
            </h2>

            <Link href='/contact' className="z-50 mt-6 md:mt-0">
                <Button className="bg-primary text-lg md:text-xl rounded-xl border-none ring-3 ring-primary/90 hover:ring-background  hover:scale-y-97 hover:scale-x-110  px-10 md:px-15 py-6 md:py-7  transition-all duration-300 linear ">
                    <p>Get In Touch</p>
                </Button>
            </Link>
        </section>
    )
}