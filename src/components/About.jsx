import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 md:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/')}
          className="mb-6 text-blue-600 hover:text-blue-800 font-semibold flex items-center"
        >
          ← Back to Home
        </button>

        <div className="bg-white rounded-lg shadow-lg p-6 md:p-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-800">About H</h1>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold mb-3 text-blue-600">Our Mission</h2>
              <p className="text-lg leading-relaxed">
                At H, our mission is to revolutionize healthcare by making appointment booking seamless, efficient, and accessible to everyone. We believe that managing healthcare should be simple and stress-free.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-blue-600">Why Choose Us?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">⚡ Quick & Easy</h3>
                  <p>Book your appointment in just a few clicks</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">🔒 Secure & Private</h3>
                  <p>Your personal data is protected with care</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">📱 Mobile Friendly</h3>
                  <p>Access anytime, anywhere on any device</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">🏥 Wide Network</h3>
                  <p>Connect with top healthcare providers</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-blue-600">Our Team</h2>
              <p className="text-lg leading-relaxed mb-3">
                Our dedicated team of healthcare professionals and tech experts work around the clock to ensure you have the best experience possible. We're committed to innovation and excellence in healthcare delivery.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-3 text-blue-600">Contact Us</h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="mb-2"><strong>Email:</strong> support@h.com</p>
                <p className="mb-2"><strong>Phone:</strong> +1-800-H</p>
                <p><strong>Address:</strong> 123 Healthcare Street, Medical City, MC 12345</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
