import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function BestTaxiInUjjain() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": "Taxi In Ujjain",
    "description": "Premium and reliable taxi services in Ujjain for local sightseeing, Mahakaleshwar Darshan, outstation trips, and airport transfers.",
    "url": "https://taxiinujjain.com/best-taxi-in-ujjain",
    "telephone": "+919522205111",
    "priceRange": "₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "67B, Atharva Vihar Colony, Indore - Ujjain Rd, near Hotel Shanti Palace, Nanakheda",
      "addressLocality": "Ujjain",
      "addressRegion": "Madhya Pradesh",
      "postalCode": "456010",
      "addressCountry": "IN"
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Best Taxi in Ujjain | Reliable Cabs & Outstation Taxi Service</title>
        <meta name="description" content="Book the best taxi service in Ujjain for Mahakaleshwar Darshan, local sightseeing, Omkareshwar Tour, airport transfers, and outstation trips at lowest fares." />
        <meta name="keywords" content="Best Taxi in Ujjain, Taxi service in Ujjain, Ujjain Cab Service, Mahakaleshwar Darshan Taxi, Outstation Taxi Ujjain, Indore Airport Transfer" />
        <meta property="og:title" content="Best Taxi in Ujjain | Reliable Cabs & Outstation Taxi Service" />
        <meta property="og:description" content="Looking for the best taxi in Ujjain? Get 24x7 affordable cabs for sightseeing, outstation tours, and airport transfers. Book your premium ride today!" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://taxiinujjain.com/best-taxi-in-ujjain" />
        <link rel="canonical" href="https://taxiinujjain.com/best-taxi-in-ujjain" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <header className="mb-10 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Best Taxi Service in Ujjain
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the divine city of Mahakal with the most reliable, comfortable, and affordable taxi service in Ujjain.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 border-b-2 border-yellow-500 pb-2 inline-block">Why Choose Our Taxi Service?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: '24×7 Availability', desc: 'Round-the-clock taxi service for station pickups and early morning Darshan.' },
                { title: 'Experienced Drivers', desc: 'Courteous local drivers who know the best routes and historical significance of Ujjain.' },
                { title: 'Sanitized Vehicles', desc: 'Impeccably clean and well-maintained cabs for a premium travel experience.' },
                { title: 'Transparent Pricing', desc: 'No hidden charges. Enjoy the best rates for local and outstation taxi bookings.' },
                { title: 'Instant Booking', desc: 'Seamless booking process via call or WhatsApp. Fast and reliable.' }
              ].map((feature, idx) => (
                <div key={idx} className="bg-gray-50 p-6 rounded-lg border border-gray-100 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 border-b-2 border-yellow-500 pb-2 inline-block">Our Popular Tour Packages</h2>
            <ul className="list-disc pl-6 space-y-3 text-lg text-gray-700">
              <li><strong>Mahakaleshwar Darshan Taxi:</strong> Convenient transportation to the main Jyotirlinga and Kaal Bhairav temple.</li>
              <li><strong>Omkareshwar Tour:</strong> Comfortable outstation cabs for the Ujjain to Omkareshwar Jyotirlinga trip.</li>
              <li><strong>Maheshwar Tour:</strong> Explore the rich heritage of Ahilya Bai's fort and Narmada ghats.</li>
              <li><strong>Baglamukhi Temple Tour:</strong> Spiritual journey to the Nalkheda Baglamukhi Mata Temple.</li>
              <li><strong>Airport Transfers:</strong> Timely pickups and drops for Indore (Devi Ahilya Bai Holkar) Airport.</li>
            </ul>
          </section>

          <section className="bg-yellow-50 p-8 rounded-xl">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">What is the taxi fare in Ujjain?</h3>
                <p className="text-gray-700">Taxi fares depend on the vehicle type (Sedan, SUV, Innova) and travel distance. We offer highly competitive local packages starting at fixed day rates.</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">Do you provide outstation taxis?</h3>
                <p className="text-gray-700">Yes! We provide premium outstation taxis for Omkareshwar, Maheshwar, Mandu, Indore, Bhopal, and other nearby destinations.</p>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}