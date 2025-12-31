"use client";

import { useState } from "react";
import { contactService } from "@/services/contactService";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone_number: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await contactService.sendMessage(formData);
      toast({ 
        title: "Inquiry Received", 
        description: "Thank you for contacting Stenar. We will respond shortly.", 
        className: "bg-green-600 text-white border-none" 
      });
      setFormData({ fullname: "", email: "", phone_number: "", subject: "", message: "" });
    } catch (error: any) {
      console.error(error);
      const msg = error.response?.data?.message || "Error sending message";
      toast({ title: "Submission Failed", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Get in Touch</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Whether you have a question about our services, pricing, or need expert consultation, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 max-w-6xl mx-auto">
        
        {/* Left Column: Contact Info */}
        <div className="w-full lg:w-1/3 flex flex-col gap-8">
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
            <h3 className="text-2xl font-semibold text-primary mb-6">Contact Information</h3>
            
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-accent-darker">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Call Us</p>
                  <p className="text-primary font-semibold text-lg">+251-979-103-145</p>
                  <p className="text-primary font-semibold text-lg">+251-937-625-078</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-accent-darker">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email Us</p>
                  <p className="text-primary font-semibold text-lg">info@stenartrading.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-accent-darker">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Visit Us</p>
                  <p className="text-primary font-semibold text-lg">Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="w-full lg:w-2/3">
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <input 
                    name="fullname" placeholder="John Doe" value={formData.fullname} onChange={handleChange} required 
                    className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input 
                    name="phone_number" placeholder="+251..." value={formData.phone_number} onChange={handleChange} required 
                    className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required 
                  className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">Subject</label>
                <input 
                  name="subject" placeholder="Project Inquiry" value={formData.subject} onChange={handleChange} required 
                  className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea 
                  name="message" placeholder="Tell us about your project..." value={formData.message} onChange={handleChange} required rows={5}
                  className="border border-gray-300 rounded-lg p-3 w-full resize-none focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition"
                />
              </div>

              <button 
                disabled={loading} 
                className="bg-accent hover:bg-primary text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    Submit Inquiry <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}