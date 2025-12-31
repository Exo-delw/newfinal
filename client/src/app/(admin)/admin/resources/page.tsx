"use client";

import { useEffect, useState } from "react";
import { resourceService } from "@/services/resourceService";
import { ResourceItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Trash2, FileText, Link as LinkIcon, Upload } from "lucide-react";
import { Label } from "@/components/ui/label";

export default function AdminResourcesPage() {
  const { toast } = useToast();
  const [list, setList] = useState<ResourceItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [type, setType] = useState<'file' | 'link'>('file');
  const [linkUrl, setLinkUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);

  const loadData = async () => {
    try {
      const res = await resourceService.getAdminAll();
      setList(res.data);
    } catch(e) { console.error(e); } 
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', desc);
    formData.append('type', type);
    
    if (type === 'file' && file) formData.append('file_path', file);
    if (type === 'link') formData.append('external_link', linkUrl);
    if (thumbnail) formData.append('thumbnail', thumbnail);

    try {
      await resourceService.create(formData);
      toast({ title: "Success", description: "Resource added successfully!" });
      loadData();
      // Reset
      setTitle(""); setDesc(""); setFile(null); setThumbnail(null); setLinkUrl("");
    } catch(e) {
      toast({ title: "Error", description: "Failed to upload.", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if(!confirm("Delete this resource?")) return;
    await resourceService.delete(id);
    loadData();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* List */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold mb-4">Resource Library</h2>
        {list.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-lg border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-gray-500">
              {item.type === 'file' ? <FileText /> : <LinkIcon />}
            </div>
            <div className="flex-1">
              <h3 className="font-bold">{item.title}</h3>
              <a href={item.type === 'file' ? item.file_url! : item.link_url!} target="_blank" className="text-xs text-blue-600 hover:underline">
                {item.type === 'file' ? `Download (${item.file_size})` : item.link_url}
              </a>
            </div>
            <button onClick={() => handleDelete(item.id)} className="text-red-500 p-2 hover:bg-red-50 rounded">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Create Form */}
      <div className="bg-white p-6 rounded-xl border shadow-sm h-fit">
        <h3 className="text-xl font-bold mb-4">Add Resource</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Label>Title </Label>
          <Input placeholder="Title" value={title}  onChange={e => setTitle(e.target.value)} required />
          <Label>Short Description... </Label>
          <textarea 
            placeholder="Short Description..." 
            className="w-full border rounded-md p-2 text-sm"
            value={desc} onChange={e => setDesc(e.target.value)}
          />

          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={type === 'file'} onChange={() => setType('file')} /> File (PDF)
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={type === 'link'} onChange={() => setType('link')} /> External Link
            </label>
          </div>

          {type === 'file' ? (
            <Input type="file" accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files?.[0] || null)} required />
          ) : (
            <Input placeholder="https://example.com" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} required />
          )}

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Cover Image (Optional)</label>
            <Input type="file" accept="image/*" onChange={e => setThumbnail(e.target.files?.[0] || null)} />
          </div>

          <Button type="submit" className="w-full">Publish Resource</Button>
        </form>
      </div>

    </div>
  );
}