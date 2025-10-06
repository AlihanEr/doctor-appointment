import Link from 'next/link';
import { doctors } from './data/doctors';

export default function Home() {
  return (
    <div className="min-h-screen bg-blue-900">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-primary-700 via-primary-800 to-primary-900 text-blue-900 py-4 shadow-xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">HealthCare Medical Center</h1>
            <Link
              href="/booking"
              className="bg-primary-900 text-blue-900 px-6 py-2 rounded-lg font-semibold hover:bg-primary-800 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-blue-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Welcome to HealthCare Medical Center
            </h1>
            <p className="text-xl mb-8 text-blue-900">
              Professional medical care with experienced doctors dedicated to your health and well-being
            </p>
            <Link
              href="/booking"
              className="inline-block bg-blue-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-800 transition-all shadow-2xl hover:shadow-xl hover:scale-110 duration-300"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About Our Practice
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              At HealthCare Medical Center, we provide comprehensive healthcare services
              with a focus on patient-centered care. Our team of experienced physicians
              is committed to delivering the highest quality medical treatment in a
              comfortable and professional environment.
            </p>
            <p className="text-lg text-gray-700">
              We offer convenient online appointment booking to make accessing healthcare
              easier for you and your family.
            </p>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-primary-700 mb-12">
            Our Medical Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-gray-300 hover:border-primary-700 hover:scale-105"
              >
                <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                    {doctor.name.split(' ')[1][0]}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {doctor.name}
                  </h3>
                  <p className="text-primary-700 font-semibold mb-4">
                    {doctor.specialty}
                  </p>
                  <Link
                    href={`/booking?doctor=${doctor.id}`}
                    className="block w-full text-center bg-gradient-to-r from-primary-700 to-primary-900 text-white py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-primary-700 mb-12">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'General Health Checkups', icon: '🏥' },
              { title: 'Specialized Consultations', icon: '👨‍⚕️' },
              { title: 'Preventive Care', icon: '🛡️' },
              { title: 'Emergency Services', icon: '🚑' },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {service.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary-700 mb-6">
              Contact Us
            </h2>
            <div className="space-y-4 text-lg text-gray-700">
              <p>📍 123 Medical Center Drive, Healthcare City, HC 12345</p>
              <p>📞 Phone: (555) 123-4567</p>
              <p>✉️ Email: info@healthcaremedical.com</p>
              <p className="text-sm text-gray-600 mt-6">
                Monday - Friday: 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 HealthCare Medical Center. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
