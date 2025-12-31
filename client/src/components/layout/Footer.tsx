"use client"; 

import Link from "next/link";
import { Button } from "../ui/button";
import { Services, SOCIALS } from "@/constants";
import { contactService } from "@/services/contactService";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import styles from "./Footer.module.css";

import {  
  Send, 
  Link as LinkIcon
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export function Footer() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullname: "",
    phone_number: "",
    email: "",
    subject: "", 
    message: "",
  });

  

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Stop page reload
    setLoading(true);

    try {
      await contactService.sendMessage(formData);
      toast({ 
        title: "Message Sent", 
        description: "We'll get back to you shortly!", 
        className: "bg-green-600 text-white border-none" 
      });
      // Reset form
      setFormData({ fullname: "", phone_number: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      const msg = error.response?.data?.message || "Failed to send message.";
      toast({ title: "Error", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  function getIcon(platform: string) {
    switch (platform.toLowerCase()) {
        case "facebook": return <FaFacebookF className="w-4 h-4" />;
        case "instagram": return <FaInstagram className="w-4 h-4" />;
        case "twitter": return <FaTwitter className="w-4 h-4" />;
        case "linkedin": return <FaLinkedin className="w-4 h-4" />;
        case "youtube": return <FaYoutube className="w-4 h-4" />;
        case "telegram": return <Send className="w-4 h-4" />;
        default: return <LinkIcon className="w-4 h-4" />;
    }
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

       
        <div className={styles.formBox}>
          <p className={styles.feedback}>FEEDBACK</p>
          <h2>
            Have any questions?<br />Contact us
          </h2>

          <form  onSubmit={handleSubmit}>
            <input name="fullname" value={formData.fullname} onChange={handleChange} required type="text" placeholder="FULL NAME" />
            <input name="phone_number" value={formData.phone_number} onChange={handleChange} required type="text" placeholder="PHONE NUMBER" />
            <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="YOUR EMAIL" />
            <input name="subject" type="text" value={formData.subject} onChange={handleChange} required
      placeholder="Subject"  /> 
            <textarea name="message" value={formData.message} onChange={handleChange} required />
            <Button disabled={loading} type="submit" className="bg-accent w-full md:w-3/5 mx-auto hover:bg-accent/80 hover:scale-102 font-medium transition-all duration-200 ease-in-out px-10 py-6 text-md text-background rounded-xl mt-2">
      <p>{loading ? "Sending..." : "Send Message"}</p>
    </Button>
          </form>

          <p className={styles.privacy}>Privacy</p>
        </div>

        
        <div className={styles.rightGroup}>
          <div className={styles.middleColumn}>
            <div className={styles.services}>
              <h4>SERVICES</h4>
              <ul>
              {Services && Services.map((s, index) => (
                <Link href={s.href} key={index}>
                    <div >
                      <li>{s.title}</li>
                    </div>
                </Link>
        ))}
               
              </ul>
            </div>

            <div className={styles.info}>
              <h4>CONTACT US</h4>
              <p>+251-979-103-145 / +251-937-625-078</p>
              <p>info@stenartrading.com</p>
              <p>Addis Ababa, Ethiopia</p>

              <div className={styles.socials}>
              {SOCIALS && SOCIALS.map((social, index) => (
        <Link 
          key={index} 
          href={social.href} 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label={social.platform}
        >
          {getIcon(social.platform)}
        </Link>
      ))}

</div>

            </div>
          </div>

          <div className={styles.logoBox}>
            <div className={styles.logo}>
              <Image
                src="/logos/whitelogo.png"
                alt="Stenar Trading Logo"
                width={140}
                height={140}
              />
            </div>
          </div>
        </div>

      </div>

      <div className={styles.copyright}>
        Copyright © 2025 Stenar Trading. All rights reserved.
      </div>
    </footer>
  );
}