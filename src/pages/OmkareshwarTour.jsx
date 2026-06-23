import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function OmkareshwarTour() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "Ujjain to Omkareshwar Tour Package",
    "description": "Book an affordable and reliable taxi from Ujjain to Omkareshwar Jyotirlinga. Best cab service for the 2 Jyotirlinga Darshan.",
    "touristType": "Religious Tourism",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Taxi In Ujjain"
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Ujjain to Omkareshwar Tour Package | Omkareshwar Jyotirlinga Cab</title>
        <meta name="description" content="Book your taxi from Ujjain to Omkareshwar Jyotirlinga. Comfortable round trip cab packages for Omkareshwar Darshan at the best prices." />
        <meta name="keywords" content="Ujjain to Omkareshwar Taxi, Omkareshwar Tour Package, Ujjain to Omkareshwar Cab, 2 Jyotirlinga Tour Ujjain Omkareshwar, Omkareshwar Darshan Taxi" />
        <meta property="og:title" content="Ujjain to Omkareshwar Tour Package | Jyotirlinga Cab" />
        <meta property="og:description" content="Complete your spiritual journey with a comfortable ride from Ujjain to Omkareshwar Jyotirlinga. Book your taxi today." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://taxiinujjain.com/omkareshwar-tour" />
        <link rel="canonical" href="https://taxiinujjain.com/omkareshwar-tour" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <header className="mb-8 text-center border-b pb-6">
            {/* Optimized H1 Tag for SEO */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Ujjain to Omkareshwar Tour Package
            </h1>
            <p className="text-lg text-gray-600">
              The holy journey to the 4th Jyotirlinga on the banks of Narmada.
            </p>
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">The 2 Jyotirlinga Darshan Experience</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A visit to Ujjain is often considered incomplete without paying respects at the Omkareshwar Jyotirlinga, located on an Om-shaped island in the Narmada River. Our dedicated Ujjain to Omkareshwar taxi service is designed to make this essential pilgrimage as comfortable as possible.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The distance is approximately 140 KM, which takes around 3.5 to 4 hours. Our experienced drivers ensure you reach safely and have enough time for Darshan and parikrama.
            </p>
          </section>

          <section className="bg-yellow-50 p-6 rounded-lg mb-8 border border-yellow-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Highlights of Omkareshwar Trip</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li><strong>Omkareshwar Jyotirlinga Darshan:</strong> Seek blessings at the main temple.</li>
              <li><strong>Mamleshwar Temple:</strong> Located on the opposite bank, completing the Jyotirlinga darshan.</li>
              <li><strong>Narmada River Boat Ride:</strong> Enjoy a scenic and spiritual boat ride.</li>
              <li><strong>Convenient Pick & Drop:</strong> We pick you up from your hotel in Ujjain and drop you back or drop you at Indore Airport/Station.</li>
            </ul>
          </section>

          <div className="text-center mt-10">
            <p className="text-lg font-medium text-gray-800 mb-4">Complete your Jyotirlinga yatra seamlessly.</p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105">
              Book Ujjain to Omkareshwar Taxi
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}