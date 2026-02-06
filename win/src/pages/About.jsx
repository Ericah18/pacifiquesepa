export default function About() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold">About ABC Company</h1>
          <p className="text-blue-100 mt-2">Learn more about our journey and mission</p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                ABC Company was founded in Nyanza District, Southern Province, Rwanda, with a vision to deliver cutting-edge software development solutions to businesses worldwide.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                We specialize in creating modern, scalable, and user-friendly applications that help businesses thrive in the digital age. Our commitment to excellence and innovation has earned us the trust of clients across various industries.
              </p>
              <p className="text-gray-600 leading-relaxed">
                With a team of passionate developers and designers, we continue to push the boundaries of what's possible in software development.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg h-64 md:h-80 flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-6xl font-bold mb-2">ABC</p>
                <p className="text-xl">Software Development</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our Mission & Vision
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver innovative, high-quality software solutions that empower businesses to achieve their digital transformation goals and stay competitive in a rapidly evolving market.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted software development partner for businesses seeking scalable, modern, and user-centric solutions that drive growth and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: "Innovation", icon: "💡", desc: "Driving creative solutions" },
              { title: "Quality", icon: "⭐", desc: "Excellence in everything" },
              { title: "Integrity", icon: "🤝", desc: "Honest and transparent" },
              { title: "Excellence", icon: "🎯", desc: "Striving for the best" }
            ].map((value, idx) => (
              <div key={idx} className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-md transition">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-blue-600 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
