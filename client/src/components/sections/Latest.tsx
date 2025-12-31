import { Card } from "../layout/Card";
import { Button } from "../ui/button";
import { blogs } from "@/constants";
import { blogService } from "@/services/blogService";

import Link from "next/link";

export async function Latest() {
    const latestData = blogService.getPopular();
    const [latestPost] = await Promise.all([latestData]);


    return (
        <section className="py-10 md:py-0">
            {/* Heading: text-4xl -> text-3xl md:text-4xl */}
            <div className="text-3xl md:text-4xl font-semibold text-center px-4 p-4 md:p-8 md:pb-12 text-primary">
                <h1> Our Latest Blogs and News</h1>
            </div>

            {/* Changed: flex-wrap to allow wrapping on mobile */}
            <div className="flex flex-wrap gap-6 items-center justify-center px-4">
                {
                    latestPost && latestPost.map((blog,index) => (
                        // Added w-full md:w-auto to center items
                        <div key={index} className="w-full md:w-auto flex justify-center">
                            <Card
                                variant="blog"
                                image={blog.thumbnail || '/images/placeholder.jpg'} 
                                title={blog.title}
                                description={blog.short_description}
                                href={`/blog/${blog.slug}`}
                            />
                        </div>
                    ))
                }
            </div>

            <div className="text-center mt-8 p-4 md:p-10">
                <Link href='/blog'>
                    <Button className="bg-accent text-lg md:text-xl rounded-xl w-full md:w-auto px-10 md:px-20 py-6 hover:scale-102">
                        <p> Read all </p>
                    </Button>
                </Link>
            </div>
        </section>
    )
}