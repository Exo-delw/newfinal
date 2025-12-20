"use client"

import type React from "react"
import { subscriberService } from '@/services/subscriberService';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function CountdownPage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast();
  const [dots, setDots] = useState<
    { left: number; top: number; rotate: number; delay: number; duration: number }[]
  >([])

  useEffect(() => {
    const targetDate = new Date("2025-12-29T00:00:00").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const generated = Array.from({ length: 30 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      rotate: Math.random() * 360,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 5,
    }))
    setDots(generated)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    setLoading(true);
    console.log(" [Frontend] Initiating Subscribe Request for:", email);

    try {
      // 1. CALL BACKEND
      const result = await subscriberService.subscribe(email);

      // 2. LOG SUCCESS
      console.log("✅ [Frontend] Success Response:", result);

      // 3. SHOW SUCCESS TOAST
      toast({
        title: "Welcome Aboard! 🎉",
        description: "You have been successfully added to the waiting list.",
        variant: "default", // ensure this style exists in your toaster
        className: "bg-green-600 text-white border-none" // Optional styling
      });

      setEmail(""); // Clear input
    } catch (error: any) {
      
      // 3. LOG ERROR
      console.error(" [Frontend] Error Response:", error.response);

      // 4. EXTRACT SPECIFIC LARAVEL ERROR
      // Laravel 422 structure: { message: "...", errors: { email: ["Specific error"] } }
      const laravelErrors = error.response?.data?.errors;
      const specificMessage = laravelErrors?.email?.[0]; 
      const genericMessage = error.response?.data?.message || "Something went wrong.";

      // Prioritize the specific email error (e.g., "Already subscribed")
      const displayMessage = specificMessage || genericMessage;

      // 5. SHOW ERROR TOAST
      toast({
        title: "Subscription Failed",
        description: displayMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
      console.log("🏁 [Frontend] Request Cycle Finished");
    }
  };

  return (
    <div
  className="min-h-screen relative overflow-hidden"
>

      


      <div className="absolute inset-0 pointer-events-none overflow-hidden">
  {dots.map((dot, i) => (
    <div
      key={i}
      className="absolute animate-float"
      style={{
        left: `${dot.left}%`,
        top: `${dot.top}%`,
        animationDelay: `${dot.delay}s`,
        animationDuration: `${dot.duration}s`,
      }}
    >
      <div
        className="w-2 h-2 bg-linear-to-br from-[#f4d58d] to-[#d4a574] rounded-full opacity-60"
        style={{ transform: `rotate(${dot.rotate}deg)` }}
      />
    </div>
  ))}

  
  <img
  src="/cel.png"
  alt="cel"
  className="absolute -top-22 -left-22 w-50 h-50 md:w-80 md:h-80"
  style={{ transform: "rotate(135deg)" }}
/>


  <img
  src="/cel.png"
  alt="cel"
  className="absolute -top-22 -right-22 w-50 h-50 md:w-80 md:h-80"
  style={{ transform: "rotate(-135deg)" }}
/>

</div>


      

      <main className="flex flex-col items-center justify-center min-h-screen px-4 relative z-10 pb-24 md:pb-32">
  <div className="max-w-5xl w-full text-center space-y-12">
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight text-balance animate-fadeIn">
      Launching Soon
    </h1>

    <div
  className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8 animate-fadeIn"
  style={{ animationDelay: "0.2s" }}
>
  <div className="flex flex-col items-center gap-3">
    <div className="flex gap-2">
      <TimeUnit value={Math.floor(timeLeft.days / 10)} />
      <TimeUnit value={timeLeft.days % 10} />
    </div>
    <span className="text-white text-xl md:text-2xl font-serif tracking-widest uppercase">
      Days
    </span>
  </div>

  <div className="flex flex-col items-center gap-3">
    <div className="flex gap-2">
      <TimeUnit value={Math.floor(timeLeft.hours / 10)} />
      <TimeUnit value={timeLeft.hours % 10} />
    </div>
    <span className="text-white text-xl md:text-2xl font-serif tracking-widest uppercase">
      Hours
    </span>
  </div>

  <div className="flex flex-col items-center gap-3">
    <div className="flex gap-2">
      <TimeUnit value={Math.floor(timeLeft.minutes / 10)} />
      <TimeUnit value={timeLeft.minutes % 10} />
    </div>
    <span className="text-white text-xl md:text-2xl font-serif tracking-widest uppercase">
      Minutes
    </span>
  </div>

  <div className="flex flex-col items-center gap-3">
    <div className="flex gap-2">
      <TimeUnit value={Math.floor(timeLeft.seconds / 10)} />
      <TimeUnit value={timeLeft.seconds % 10} />
    </div>
    <span className="text-white text-xl md:text-2xl font-serif tracking-widest uppercase">
      Seconds
    </span>
  </div>
</div>


    <p className="text-white text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed text-balance animate-fadeIn" style={{ animationDelay: "0.4s" }}>
      We are launching a modern international business solutions platform built for growth, reliability, and global impact.
    </p>

    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto animate-fadeIn" style={{ animationDelay: "0.6s" }}>
      <Input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={loading}
        className="flex-1 h-14 px-6 text-lg bg-white/95 backdrop-blur-sm border-none text-foreground placeholder:text-muted-foreground rounded-lg focus-visible:ring-2 focus-visible:ring-white/50"
      />
      <Button
        type="submit"
        size="lg"
        className="h-14 px-8 text-lg font-semibold bg-linear-to-r from-[#f4d58d] to-[#e8c670] text-[#3a322c] hover:from-[#e8c670] hover:to-[#d4b55f] transition-all duration-300 shadow-lg hover:shadow-xl rounded-lg"
      >
        {loading ? 'Joining...' : 'Notify Me'}
      </Button>
    </form>
  </div>
</main>


      <footer className="absolute bottom-0 left-0 right-0 p-6 text-center z-10">
        <p className="text-white/90 text-sm md:text-base">Copyright @ 2025 Stenar Trading. All rights reserved.</p>
      </footer>
    </div>
  )
}

function TimeUnit({ value }: { value: number }) {
  return (
    <div className="relative w-16 h-20 md:w-20 md:h-28 lg:w-24 lg:h-32 bg-[#7a9471]/60 backdrop-blur-sm rounded-lg shadow-2xl border border-white/10 flex items-center justify-center transition-transform hover:scale-105">
      <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-mono digital-display">{value}</span>
    </div>
  )
}
