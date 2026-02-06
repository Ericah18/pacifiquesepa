export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Modern, responsive web applications built with the latest technologies",
      features: ["React.js", "Node.js", "Full-stack development"]
    },
    {
      title: "Mobile App Development",
      desc: "Cross-platform mobile applications for iOS and Android",
      features: ["Native apps", "Cross-platform solutions", "UI/UX focused"]
    },
    {
      title: "Cloud Solutions",
      desc: "Scalable cloud infrastructure and deployment services",
      features: ["Cloud migration", "Infrastructure setup", "Maintenance & support"]
    },
    {
      title: "Custom Software",
      desc: "Tailored software solutions for your specific business needs",
      features: ["Business analysis", "Custom development", "Integration"]
    },
    {
      title: "UI/UX Design",
      desc: "Beautiful, user-friendly interface design and prototyping",
      features: ["Design thinking", "Prototyping", "User research"]
    },
    {
      title: "Consulting",
      desc: "Expert guidance on technology strategy and digital transformation",
      features: ["Tech strategy", "Architecture design", "Team mentoring"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Our Services</h1>
          <p className="text-blue-100 mt-2">Comprehensive solutions for your digital needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-blue-600 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center text-gray-700">
                      <span className="text-blue-600 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our Development Process
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "Understand your requirements" },
              { step: "02", title: "Planning", desc: "Create strategy & roadmap" },
              { step: "03", title: "Development", desc: "Build & implement solution" },
              { step: "04", title: "Delivery", desc: "Launch & ongoing support" }
            ].map((process, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{process.title}</h3>
                <p className="text-gray-600">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
