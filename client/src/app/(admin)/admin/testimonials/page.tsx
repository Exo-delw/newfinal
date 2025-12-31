"use client";

import { useEffect, useState } from "react";
import { testimonialService } from "@/services/testimonialService";
import { Testimonial } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Pencil, Star, Upload } from "lucide-react";
import { Label } from "@/components/ui/label";

export default function AdminTestimonialsPage() {
  const { toast } = useToast();
  const [list, setList] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [content, setContent] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  // Load Data
  const loadData = async () => {
    setLoading(true);
    try {
      const data = await testimonialService.getAll();
      setList(data);
    } catch (e) {
      toast({ title: "Error", description: "Failed to load", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  // Handle Edit Click
  const handleEdit = (item: Testimonial) => {
    setEditingId(item.id);
    setTitle(item.title);
    setSubtitle(item.subtitle);
    setContent(item.content);
    setIsFeatured(item.is_featured);
    setFile(null); // Reset file input
  };

  // Handle Reset Form
  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSubtitle("");
    setContent("");
    setIsFeatured(false);
    setFile(null);
  };

  // Submit Logic
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("subtitle", subtitle);
      formData.append("content", content);
      formData.append("is_featured", isFeatured ? "1" : "0");
      if (file) formData.append("image", file);

      if (editingId) {
        await testimonialService.update(editingId, formData);
        toast({ title: "Updated", description: "Testimonial updated." });
      } else {
        await testimonialService.create(formData);
        toast({ title: "Created", description: "Testimonial added." });
      }
      
      resetForm();
      loadData();
    } catch (error) {
      toast({ title: "Error", description: "Failed to save.", variant: "destructive" });
    }
  };

  // Delete Logic
  const handleDelete = async (id: number) => {
    if(!confirm("Delete this testimonial?")) return;
    await testimonialService.delete(id);
    loadData();
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-100px)]">
      
      {/* --- LIST SECTION (Left) --- */}
      <div className="flex-1 bg-white rounded-xl shadow border overflow-hidden flex flex-col">
        <div className="p-4 border-b bg-gray-50 font-bold text-gray-700">Client Testimonials</div>
        <div className="overflow-y-auto p-4 space-y-4 flex-1">
          {loading ? <p>Loading...</p> : list.map((item) => (
            <div key={item.id} className={`flex items-start gap-4 p-4 rounded-lg border ${item.is_featured ? 'bg-yellow-50 border-yellow-200' : 'bg-white border-gray-100'}`}>
              <img src={item.image || "/images/placeholder.jpg"} className="w-12 h-12 rounded-full object-cover bg-gray-200" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  {item.is_featured && <Star size={16} className="text-yellow-500 fill-yellow-500" />}
                </div>
                <p className="text-xs text-gray-500">{item.subtitle}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">"{item.content}"</p>
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => handleEdit(item)} className="text-blue-500 hover:text-blue-700"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- FORM SECTION (Right) --- */}
      <div className="w-full lg:w-1/3 bg-white rounded-xl shadow border p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">{editingId ? "Edit Testimonial" : "Add New Client"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <Label> Title </Label>
          <Input placeholder="Client Name"  value={title} onChange={e => setTitle(e.target.value)} required />
          <Label> Role / Company </Label>
          <Input placeholder="Role / Company" value={subtitle} onChange={e => setSubtitle(e.target.value)} required />
          <Label> Quote...</Label>
          <textarea 
            className="w-full border rounded-md p-2 text-sm min-h-[100px]" 
            placeholder="Quote..." 
            value={content} 
            onChange={e => setContent(e.target.value)} 
            required 
          />

          <div className="border-2 border-dashed p-4 rounded-lg text-center">
            <label className="cursor-pointer flex flex-col items-center gap-2">
              <Upload size={20} className="text-gray-400" />
              <span className="text-xs text-gray-500">{file ? file.name : "Upload Photo"}</span>
              <input type="file" className="hidden" onChange={e => setFile(e.target.files?.[0] || null)} />
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="feat" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} />
            <label htmlFor="feat" className="text-sm">Set as Featured (Main Card)</label>
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">{editingId ? "Update" : "Save"}</Button>
            {editingId && <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>}
          </div>

        </form>
      </div>

    </div>
  );
}