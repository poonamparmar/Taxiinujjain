import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function MaheshwarTour() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "Ujjain to Maheshwar Tour Package",
    "description": "Book a comfortable cab from Ujjain to Maheshwar. Explore the beautiful Ahilya Fort and Narmada Ghats.",
    "touristType": "Cultural Tourism",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Taxi In Ujjain"
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Ujjain to Maheshwar Tour Package | Maheshwar Sightseeing Cab</title>
        <meta name="description" content="Book a comfortable taxi from Ujjain to Maheshwar. Enjoy a peaceful tour of the Narmada Ghats, Ahilya Fort, and buy authentic Maheshwari sarees." />
        <meta name="keywords" content="Ujjain to Maheshwar Taxi, Maheshwar Tour Package, Maheshwar Sightseeing, Ujjain to Maheshwar Cab Fare, Ahilya Fort Tour" />
        <meta property="og:title" content="Ujjain to Maheshwar Tour Package | Sightseeing Cab" />
        <meta property="og:description" content="Explore the historical town of Maheshwar from Ujjain. Book AC sedans and SUVs for a comfortable road trip." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://taxiinujjain.com/maheshwar-tour" />
        <link rel="canonical" href="https://taxiinujjain.com/maheshwar-tour" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <header className="mb-8 text-center border-b pb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Ujjain to Maheshwar Tour Package
            </h1>
            <p className="text-lg text-gray-600">
              Experience the heritage and tranquility of Ahilya Nagari.
            </p>
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">About Maheshwar</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Situated on the serene banks of the Narmada River, Maheshwar is renowned for its majestic Ahilya Fort, stunning ghats, and exquisite Maheshwari handloom sarees. It offers a perfect blend of spirituality and historical grandeur.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our Ujjain to Maheshwar taxi service ensures a smooth, scenic drive (approx. 3.5 to 4 hours) so you arrive relaxed and ready to explore.
            </p>
          </section>

          <section className="bg-yellow-50 p-6 rounded-lg mb-8 border border-yellow-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Top Attractions in Maheshwar</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li><strong>Ahilya Fort & Palace:</strong> The stunning 18th-century residence of Queen Ahilyabai Holkar.</li>
              <li><strong>Maheshwar Ghat:</strong> Enjoy a peaceful boat ride on the Narmada river at sunset.</li>
              <li><strong>Rehwa Society:</strong> Watch weavers create the famous Maheshwari silk and cotton sarees.</li>
              <li><strong>Ek Mukhi Datta Temple:</strong> A beautifully carved modern temple spanning 30 acres.</li>
            </ul>
          </section>

          <div className="text-center mt-10">
            <p className="text-lg font-medium text-gray-800 mb-4">Ready for a scenic historical getaway?</p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105">
              Book Ujjain to Maheshwar Cab
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}