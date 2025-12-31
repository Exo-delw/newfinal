import Link from "next/link";
import { ArrowBigRight } from "lucide-react";
import { resourceService } from "@/services/resourceService";
import { Card } from "@/components/layout/Card";
import { blogService } from "@/services/blogService";
import { Button } from "@/components/ui/button";

// Server Component (No 'use client')
export default async function BlogPage() {
  const { data: resources } = await resourceService.getAll();


  // 1. Fetch Data in Parallel for performance
  const featuredData = blogService.getFeatured();
  const allPostsData = blogService.getAll();

  const [featuredPost, allPosts] = await Promise.all([featuredData, allPostsData]);
  const blogList = allPosts.data;

  return (
    <>
      {/* --- HERO SECTION (Featured Post) --- */}
      <div className="flex flex-col gap-18">
        <h1 className="p-10 pt-25 text-center text-primary font-semibold text-4xl"> Blogs and News </h1>
        
        {featuredPost ? (
          <div className="relative text-center flex items-center justify-center m-3 p-5 group cursor-pointer">
            {/* Background Image */}
            <div className="w-11/13 h-125 overflow-hidden rounded-3xl relative">
               <img 
                 src={featuredPost.thumbnail || '/images/placeholder.jpg'} 
                 alt={featuredPost.title} 
                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
               />
               {/* Dark Overlay for readability */}
               <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
            </div>

            <div className="absolute flex flex-col gap-5 bottom-10 left-10 md:left-35 p-8 text-start max-w-4xl z-20">
              <span className="text-accent text-sm font-bold uppercase tracking-wider bg-black/50 w-fit px-3 py-1 rounded-full">
                {featuredPost.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-medium text-white"> 
                {featuredPost.title}
              </h1>
              <h2 className="text-sm md:text-lg font-medium text-white/90 leading-relaxed line-clamp-2">
                {featuredPost.short_description}
              </h2>
              <Link href={`/blog/${featuredPost.slug}`} className="text-accent hover:underline mt-2">
                Read Full Story
              </Link>
            </div>

            <div className="absolute hidden md:flex flex-col gap-5 bottom-10 right-35 p-8 -rotate-45 z-20">
              <Link href={`/blog/${featuredPost.slug}`}>
                 <ArrowBigRight size={100} className="text-white hover:text-accent transition-colors" />
              </Link>
            </div>
          </div>
        ) : (
          // Fallback if no featured post exists
          <div className="text-center py-20 bg-gray-100 m-10 rounded-2xl">
            <h2 className="text-2xl text-gray-500">No featured news available.</h2>
          </div>
        )}
      </div>

      {/* --- LIST SECTION (All Blogs) --- */}
      <div className="flex flex-col gap-18">
        <h1 className="p-10 pt-25 text-center text-primary font-semibold text-5xl"> Trending News </h1>

        <div className="flex flex-wrap gap-6 items-center justify-center px-4 mb-16">
          {blogList && blogList.length > 0 ? (
            blogList.map((blog, index) => (
              <div key={index} className="w-full md:w-auto flex justify-center">
                <Card
                  variant="blog"
                  image={blog.thumbnail || '/images/placeholder.jpg'} // Handle null images
                  title={blog.title}
                  description={blog.short_description} // Use new key
                  href={`/blog/${blog.slug}`}
                />
              </div>
            ))
          ) : (
            <p className="text-gray-500">No blogs found.</p>
          )}
        </div>
      </div>

      {/*  --- Resorce section --- */}
      <div className="flex flex-col gap-1 items-center">
        <Link href='/resources'> <h1 className="p-5 pt-5 text-center text-primary font-semibold text-5xl"> Resources </h1></Link>
      
<div className="flex  flex-wrap gap-2  items-center  mx-auto my-6">

{resources.length > 0 ? (


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.slice(0, 3).map((res) => (
            <Card
              key={res.id}
              variant="resource"
              type={res.type}
              title={res.title}
              description={res.description}
              thumbnail={res.thumbnail}
              href={res.type === 'file' ? res.file_url! : res.link_url!}
              meta={res.file_size || undefined}
            />
          ))}
        </div>
      
    
    ) : (
        <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">No resources available at the moment.</p>
        </div>
      )}
      
     
      </div>

      <Link href='/resources'> <Button variant="outline" className="   rounded-xl px-10 py-6 hover:scale-x-110 hover:scale-y-97 duration-300 transition-all linear text-xl font-bold mb-10"> Visit All Resources </Button> </Link>

      </div>
    </>
  );
}