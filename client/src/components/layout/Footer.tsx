import Link from "next/link";
import { SITE_CONFIG, FOOTER_LINKS } from "@/constants";

export function Footer() {
  return (
    <footer className="border-t bg-slate-50 border border-pink-600">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Brand Column */}
          <div className="md:col-span-2">
            <span className="text-xl font-bold text-slate-900">{SITE_CONFIG.name}</span>
            <p className="mt-4 max-w-xs text-sm text-slate-600">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Links Columns */}
          {FOOTER_LINKS.map((column) => (
            <div key={column.title}>
              <h3 className="font-semibold text-slate-900">{column.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-600 hover:text-slate-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-12 border-t pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}