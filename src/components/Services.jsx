import { useNavigate } from 'react-router-dom';

function Services() {
  const navigate = useNavigate();

  const services = [
    {
      icon: "🏥",
      title: "General Checkup",
      description: "Comprehensive health screening and routine medical examination"
    },
    {
      icon: "💬",
      title: "Consultation",
      description: "Expert medical advice from certified healthcare professionals"
    },
    {
      icon: "🦷",
      title: "Dental Care",
      description: "Complete dental services from cleaning to advanced treatments"
    },
    {
      icon: "👁️",
      title: "Eye Care",
      description: "Specialized optical services and vision correction"
    },
    {
      icon: "⚕️",
      title: "Surgery",
      description: "Advanced surgical procedures performed by expert surgeons"
    },
    {
      icon: "💊",
      title: "Medication Management",
      description: "Professional guidance on medications and prescriptions"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 md:py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={() => navigate('/')}
          className="mb-6 text-blue-600 hover:text-blue-800 font-semibold flex items-center"
        >
          ← Back to Home
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Services</h1>
          <p className="text-lg text-gray-600">Comprehensive healthcare solutions tailored to your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl hover:scale-105 transition transform">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 md:p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Our Services?</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center">
              <span className="text-green-500 text-2xl mr-3">✓</span>
              <span>Experienced and qualified healthcare professionals</span>
            </li>
            <li className="flex items-center">
              <span className="text-green-500 text-2xl mr-3">✓</span>
              <span>State-of-the-art medical facilities and equipment</span>
            </li>
            <li className="flex items-center">
              <span className="text-green-500 text-2xl mr-3">✓</span>
              <span>Personalized treatment plans for each patient</span>
            </li>
            <li className="flex items-center">
              <span className="text-green-500 text-2xl mr-3">✓</span>
              <span>Affordable and transparent pricing</span>
            </li>
            <li className="flex items-center">
              <span className="text-green-500 text-2xl mr-3">✓</span>
              <span>24/7 customer support and assistance</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Services;
