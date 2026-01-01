import React from "react";

export default function TechnologySolutionsPage() {
  return (
    <main className="bg-white text-gray-800 min-h-screen font-sans">
      
      <section className="relative py-24 px-4 md:px-20 text-center overflow-hidden">
  <div className="absolute inset-0">
    <img
      src="/images/Robots_Should_Replace_Beasts_of_Burden,_Not_Humans,_Tepper_Faculty.svg"
      alt="Technology Background"
      className="w-full h-full object-cover blur-[1px] scale-100"
    />
   
    <div className="absolute inset-0 bg-white/70"></div>
    
    <div className="absolute inset-0 bg-linear-to-b
 from-transparent via-transparent to-white"></div>
  </div>

  <div className="relative z-10">
    <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-wide text-[#064028]">
      TECHNOLOGY SOLUTIONS
    </h1>

    <p className="text-2xl md:text-3xl text-gray-700">
      Custom Technology & Digital Solutions in Ethiopia And Africa
    </p>

    

    

  </div>
</section>


   <section className="max-w-6xl mx-auto px-4 py-14">
  <SectionTitle title="" />
  <p className="mb-4 leading-relaxed text-gray-700 text-lg md:text-xl">
   We deliver professional marketing and communication services in Ethiopia, supporting businesses, international organizations, NGOs, and development partners to build strong brands, effective campaigns, and meaningful stakeholder engagement.
  </p>
  <p className="leading-relaxed text-gray-700 text-lg md:text-xl">
    Our marketing and communication solutions help organizations increase visibility, influence audiences, mobilize resources, and achieve measurable growth through strategic, data driven, and creative approaches aligned with international standards. 
  </p>
</section>



      <section className="max-w-6xl mx-auto px-4 py-8">
  <SectionTitle title="WHAT WE OFFER" />
  <div className="space-y-8">
    {services.map((item, i) => (
      <div
        key={i}
        className={`flex flex-col md:flex-row items-center ${
          i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
        }`}
      >
        <div
          className={`md:w-1/3 flex items-center justify-center mb-4 md:mb-0 ${
            i % 2 === 0
              ? "md:justify-end md:pr-8"
              : "md:justify-start md:pl-8"
          }`}
        >
          <div className="flex items-center space-x-4">
            {i % 2 === 0 && (
              <span className="font-bold text-2xl md:text-3xl text-[#B8860B]">
                {i + 1}
              </span>
            )}
            <h3 className="text-2xl md:text-3xl font-bold text-[#064028]">
              {item.title}
            </h3>
            {i % 2 !== 0 && (
              <span className="font-bold text-2xl md:text-3xl text-[#B8860B]">
                {i + 1}
              </span>
            )}
          </div>
        </div>

        <div className="md:w-2/3 text-left md:pl-8">
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed">
            {item.desc}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>


    
      <section className="max-w-6xl mx-auto px-4 py-14">
        <SectionTitle title="WHY WORK WITH US" />
        <ul className="list-inside space-y-4 text-lg md:text-xl">
          {reasons.map((item, i) => (
            <li
              key={i}
              className="pl-4 border-l-4 border-[#064028] text-gray-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="relative py-24 text-center mb-20">
  <div 
    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
    style={{ backgroundImage: "url('/images/getintouch.png')" }}
  />
  <div className="relative z-10">
    <h2 className="text-4xl md:text-5xl font-bold text-[#064028] mb-6">
      Looking for a trusted partner?
    </h2>
    <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
      Let’s work together to build efficient operations, sustainable growth, and meaningful impact.
    </p>
    <button className="bg-[#064028] text-white font-bold rounded-xl shadow-lg hover:bg-[#9d7000] transition w-61 h-12">
      Contact Us Now
    </button>
  </div>
</section>
    </main>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl md:text-4xl font-bold tracking-wide text-[#064028]">
        {title}
      </h2>
      <div className="mt-2 h-1 w-24 bg-[#064028] rounded-full" />
    </div>
  );
}

const services = [
  {
    title: "Website Design & Development",
    desc: "Design and development of modern, fully functional, SEO-optimized, and user friendly websites that strengthen digital presence, credibility, and conversion.",
  },
  {
    title: "Custom Software & System Development",
    desc: "Tailored software solutions aligned with organizational workflows, including ERP, CRM, inventory management, and internal operation platforms. ",
  },
  {
    title: "Learning Management Systems (LMS)",
    desc: "Secure and scalable LMS platforms for training institutions, NGOs, corporates, and projects to deliver, manage, and track learning programs. ",
  },
  {
    title: "E-Commerce & Digital Platforms",
    desc: "Development of e-commerce platforms and digital marketplaces with secure payment integration, inventory control, and customer management features.",
  },
  {
    title: "System Integration & Business Automation",
    desc: "System integration and automation solutions that improve data flow, operational efficiency, and decision making across departments. ",
  },
  {
    title: "Technology Consulting & Digital Transformation",
    desc: "Technology advisory, system assessments, and digital transformation planning to help organizations adopt the right digital solutions efficiently. ",
  },
];

const reasons = [
  "Custom-built solutions designed around your processes, goals, and users",
  "International standards with secure and scalable development practices",
  "Local expertise combined with a global delivery mindset",
  "End-to-end technology partnership from strategy to support",
  "Proven experience delivering solutions for businesses, NGOs, and institutions",
];
