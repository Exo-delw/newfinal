import { Truck, Globe, ShieldCheck } from "lucide-react"; // Make sure to install lucide-react

const features = [
  {
    name: "Global Logistics",
    description: "Seamless transportation across borders with real-time tracking.",
    icon: Globe,
  },
  {
    name: "Secure Supply Chain",
    description: "End-to-end security ensuring your goods arrive safely.",
    icon: ShieldCheck,
  },
  {
    name: "Fast Delivery",
    description: "Optimized routes for the quickest turnaround times.",
    icon: Truck,
  },
];

export function Features() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Why Choose Stenar?</h2>
          <p className="mt-4 text-slate-600">We deliver excellence in every shipment.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.name} className="bg-white p-8 rounded-2xl shadow-sm border">
              <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{feature.name}</h3>
              <p className="mt-2 text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}