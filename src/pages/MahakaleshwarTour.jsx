import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function MahakaleshwarTour() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "Mahakaleshwar Tour Package Ujjain",
    "description": "Book the best Mahakaleshwar Darshan taxi package in Ujjain. Complete city sightseeing including Kaal Bhairav, Mangalnath, and Harsiddhi Temple.",
    "touristType": "Religious Tourism",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Taxi In Ujjain"
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Mahakaleshwar Tour Package Ujjain | Local Sightseeing Cab</title>
        <meta name="description" content="Book your Mahakaleshwar Darshan tour package in Ujjain. Get comfortable AC cabs for Mahakal Temple, Kaal Bhairav, Sandipani Ashram, and local sightseeing." />
        <meta name="keywords" content="Mahakaleshwar Tour Package, Ujjain Darshan Taxi, Mahakal Temple Cab, Ujjain Local Sightseeing, Kaal Bhairav Taxi" />
        <meta property="og:title" content="Mahakaleshwar Tour Package Ujjain | Local Sightseeing Cab" />
        <meta property="og:description" content="Complete Ujjain local sightseeing covering Mahakaleshwar Jyotirlinga, Kaal Bhairav, Mangalnath, and more. Affordable cab packages." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://taxiinujjain.com/mahakaleshwar-tour" />
        <link rel="canonical" href="https://taxiinujjain.com/mahakaleshwar-tour" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <header className="mb-8 text-center border-b pb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Mahakaleshwar Tour Package
            </h1>
            <p className="text-lg text-gray-600">
              Complete Ujjain Local Sightseeing & Mahakal Darshan
            </p>
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Discover the City of Mahakal</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ujjain, one of the seven sacred cities of India, is home to the revered Mahakaleshwar Jyotirlinga. Our specialized Ujjain Darshan Tour Package ensures you cover all the major temples and historical sites comfortably in one day.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With our experienced local drivers, you not only get reliable transportation but also insights into the rich mythological history of each temple.
            </p>
          </section>

          <section className="bg-yellow-50 p-6 rounded-lg mb-8 border border-yellow-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Temples Covered in the Itinerary</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">
              <li>Mahakaleshwar Jyotirlinga</li>
              <li>Kaal Bhairav Temple</li>
              <li>Harsiddhi Mata Temple (Shaktipeeth)</li>
              <li>Mangalnath Temple</li>
              <li>Sandipani Ashram</li>
              <li>Bade Ganeshji Mandir</li>
              <li>Chintaman Ganesh Temple</li>
              <li>Ram Ghat (Kshipra River)</li>
            </ul>
          </section>

          <div className="text-center mt-10">
            <p className="text-lg font-medium text-gray-800 mb-4">Plan your spiritual journey with ease.</p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105">
              Book Ujjain Darshan Taxi
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
