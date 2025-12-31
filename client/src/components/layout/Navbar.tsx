"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ChevronDown } from "lucide-react"; // Added ChevronDown
import { NAV_LINKS, Services } from "@/constants"; // Import Services
import { Button } from "@/components/ui/button";
import { MobileMenu } from "./Mobilemenu";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="relative top-0 z-50 w-full bg-primary backdrop-blur supports-backdrop-filter:bg-primary  transition-all duration-300">
      <div className="container mx-auto flex h-16 md:h-24 items-center justify-between px-4">
        
        {/* Logo */}
        <Link href="/">
          <img
            className="relative w-16 h-12 md:w-20 md:h-16 object-cover cursor-pointer"
            alt="Stenar Logo"
            src="/logos/whitelogo.png"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-12 items-center">
          {NAV_LINKS.map((link) => {
            
            // --- LOGIC: Check if the link is "Services" ---
            if (link.label === "Service") {
              return (
                <div key={link.href} className="relative group h-full flex items-center">
                  
                  {/* The Trigger (Unclickable) */}
                  <div className="flex items-center gap-1 cursor-default text-xl font-extralight text-background transition-colors group-hover:text-accent">
                    {link.label}
                    <ChevronDown className="w-4 h-3 transition-transform duration-200 group-hover:rotate-180" />
                  </div>

                  {/* The Dropdown Menu */}
                  {/* Invisible by default, Visible on group-hover. Uses opacity for smooth fade. */}
                  <div className="absolute top-full left-1/2 mr-5  invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out shadow-2xl  ">
                    <div className="w-100 bg-white rounded-xl px-1 shadow-4xl border border-gray-100 overflow-hidden ">
                      <div className="flex flex-col">
                        {Services && Services.map((service, index) => (
                          <Link
                            key={index}
                            href={service.href} // Assuming you have slugs, or use service.href
                            className="block px-3 py-2 text-md border-b-2 border-accent/10 text-gray-700 hover:bg-primary-light/10 hover:border-b hover:border-accent hover:text-accent rounded-sm transition-colors text-left font-medium"
                          >
                            {service.title}
                          </Link>
                        ))}
                        
                        {/* 'View All' link at bottom */}
                        <div className="border-t mt-2  bg-primary hover:bg-primary/90">
                          <Link 
                            href="/services"
                            className="block px-4 py-4 text-lg font-bold border border-primary text-background hover:text-xl uppercase tracking-wider hover:bg-accent-darker text-center"
                          >
                            View All Services
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                </div>
              );
            }

            // --- Normal Links ---
            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-xl font-extralight text-background transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden md:block">
            <Button variant={"default"} className="px-8 py-6 bg-accent-darker hover:bg-accent/80 rounded-xl font-semibold text-background text-lg shadow-lg hover:shadow-accent/20 transition-all">
              Contact Us
            </Button>
          </Link>
          
          <button
            className="md:hidden p-2 text-background"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu className="h-8 w-8" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Component */}
      {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
    </header>
  );
}