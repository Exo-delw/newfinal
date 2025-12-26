"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { serviceService } from "@/services/serviceService";
import { ServiceItem } from "@/types";

export default function ServiceDetailPage() {
  const { service: slug } = useParams(); // Get slug from URL
  const [data, setData] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      serviceService.getBySlug(slug as string)
        .then((res) => setData(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [slug]);

  if (loading) return <div className="p-10">Loading...</div>;
  if (!data) return <div className="p-10">Service not found.</div>;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-4">{data.title}</h1>
      
      {/* 1. Main Icon Check */}
      {data.icon && (
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-1">Main Icon:</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.icon} alt="Icon" className="w-20 h-20 object-cover rounded bg-gray-100 border" />
        </div>
      )}

      {/* 2. Content Check */}
      <div className="prose max-w-none mb-10" dangerouslySetInnerHTML={{ __html: data.content || "" }} />

      {/* 3. Gallery Check (The big test) */}
      <h3 className="text-2xl font-bold mb-4">Gallery (Action Shots)</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.gallery && data.gallery.length > 0 ? (
          data.gallery.map((imgUrl, index) => (
            <div key={index} className="border rounded overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgUrl} alt={`Gallery ${index}`} className="w-full h-40 object-cover hover:scale-105 transition" />
            </div>
          ))
        ) : (
          <p>No gallery images uploaded.</p>
        )}
      </div>
    </div>
  );
}