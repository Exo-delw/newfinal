import { SITE_CONFIG } from "@/constants";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-6">
          About {SITE_CONFIG.name}
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Stenar Trading PLC is a premier international trading company dedicated to bridging the gap between global markets and local industries. Established with a vision of excellence, we facilitate seamless trade operations, ensuring quality, reliability, and efficiency.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-slate-100 rounded-2xl h-80 flex items-center justify-center">
          <span className="text-slate-400">Company Image Placeholder</span>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-2">Our Mission</h3>
            <p className="text-slate-600">To provide world-class trading solutions that empower businesses to thrive in a competitive global landscape.</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-2">Our Vision</h3>
            <p className="text-slate-600">To be the most trusted partner in international logistics and supply chain management.</p>
          </div>
        </div>
      </div>
    </div>
  );
}