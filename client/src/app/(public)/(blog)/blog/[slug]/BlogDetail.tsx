"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/layout/Card";
import { BlogPost } from "@/types";

interface BlogDetailProps {
  blog: BlogPost;
  popularPosts: BlogPost[];
}

export function BlogDetail({ blog, popularPosts }: BlogDetailProps) {
  return (
    <article className="min-h-screen bg-background pb-20 pt-18 pl-4 md:pl-50 pr-4 md:pr-0">

        {/* --- HEADER --- */}
        <div className="flex flex-col gap-6 md:gap-10 max-w-2xl">
            <h1 className="text-sm text-primary font-medium uppercase tracking-widest">
               {blog.human_date} • By {blog.author} 
            </h1>
            <h2 className="text-3xl md:text-5xl font-medium leading-tight">
               {blog.title}
            </h2>
            <h2 className="text-base md:text-lg font-medium leading-relaxed text-primary/80 border-l-4 border-accent pl-4">
               {blog.short_description}
            </h2>
        </div> 
      
        {/* --- MAIN IMAGE --- */}
        <div className="w-full md:w-5/6 pt-12">
            <img 
              src={blog.thumbnail || '/images/placeholder.jpg'} 
              alt={blog.title} 
              className="w-full h-auto rounded-xl object-cover shadow-lg"
            />
        </div>

        <div className="flex flex-col lg:flex-row w-full mt-12 gap-10">
            
            {/* LEFT */}

            {/* --- MAIN CONTENT (HTML) --- */}
            <div className="w-full lg:w-3/5 flex flex-col gap-6 leading-relaxed min-w-0">
                {/* 
                   We use dangerouslySetInnerHTML because Laravel sends HTML from Rich Text Editor.
                   Ensure backend sanitizes this! (We did that using the Trait).
                */}
                {/* <div 
                  className="prose prose-lg md:max-w-xl text-gray-700 font-normal border-2 border-b-fuchsia-500"
                  dangerouslySetInnerHTML={{ __html: blog.content }} 
                /> */}
                <div
                    className="prose prose-lg max-w-none text-gray-700 font-normal  whitespace-normal break-all border-r-2 border-accent"
                    dangerouslySetInnerHTML={{ __html: blog.content }}
                  />


                {/* --- GALLERY (If Exists) --- */}
                {blog.gallery && blog.gallery.length > 0 && (
                  <div className="mt-10">
                    <h3 className="text-2xl font-bold mb-4">Gallery</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {blog.gallery.map((img, idx) => (
                        <img key={idx} src={img} alt="Gallery" className="rounded-lg shadow hover:scale-105 transition" />
                      ))}
                    </div>
                  </div>
                )}
            </div>

            {/* --- SIDEBAR (Popular Posts) --- */}
            <div className="w-full lg:w-2/5 lg:pr-20 shrink-0">
                <h1 className="text-2xl font-medium pl-4 pt-8 lg:pt-0 border-b pb-4 mb-6"> Popular Posts </h1>
                <div className="flex flex-col pl-0 md:pl-5 gap-6">
                    {popularPosts.length > 0 ? (
                      popularPosts.map((post) => (
                        <div key={post.id} className="scale-95 hover:scale-100 transition-transform origin-left">
                          <Card
                              variant="blog"
                              image={post.thumbnail || '/images/placeholder.jpg'}
                              title={post.title}
                              description={post.short_description}
                              href={`/blog/${post.slug}`}
                              className="w-full"
                          />
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 italic pl-4">No other posts available.</p>
                    )}
                </div>
            </div>

        </div>

        {/* --- AUTHOR FOOTER --- */}
        <div className="flex items-center mt-16 gap-4 border-t pt-8 w-full md:w-3/5">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
               {blog.author.charAt(0)}
            </div>
            <div className="flex flex-col items-start my-auto gap-1">
               <h2 className="text-lg font-bold"> {blog.author} </h2>
               <h2 className="text-sm text-primary uppercase">Author</h2>
            </div>
        </div>

        {/* --- NAVIGATION BUTTONS --- */}
        <div className="flex justify-between w-full md:w-4/7 items-center mt-20 mb-40">
            <Link href="/blog">
               <Button variant="outline" className="w-40 md:w-52 py-6 rounded-xl text-lg md:text-xl"> Back to News</Button>
            </Link>
            {/* Logic for Next/Prev could be added here if backend supports it */}
        </div>
     
    </article>
  );
}