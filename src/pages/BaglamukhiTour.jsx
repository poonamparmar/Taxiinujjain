import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function BaglamukhiTour() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "Ujjain to Baglamukhi Tour Package",
    "description": "Book a dedicated taxi from Ujjain to Nalkheda Baglamukhi Mata Temple. Affordable and comfortable round trips.",
    "touristType": "Religious Tourism",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Taxi In Ujjain"
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Ujjain to Baglamukhi Tour Package | Nalkheda Darshan Taxi</title>
        <meta name="description" content="Book your Ujjain to Baglamukhi Mata Temple (Nalkheda) tour package. Get affordable and reliable taxi services for a comfortable spiritual journey." />
        <meta name="keywords" content="Ujjain to Baglamukhi Taxi, Baglamukhi Tour Package, Nalkheda Darshan Cab, Baglamukhi Mata Temple Tour, Ujjain Outstation Taxi" />
        <meta property="og:title" content="Ujjain to Baglamukhi Tour Package | Nalkheda Darshan Taxi" />
        <meta property="og:description" content="Seamless taxi booking from Ujjain to Baglamukhi Temple, Nalkheda. Comfortable rides at the best prices." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://taxiinujjain.com/baglamukhi-tour" />
        <link rel="canonical" href="https://taxiinujjain.com/baglamukhi-tour" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <header className="mb-8 text-center border-b pb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Ujjain to Baglamukhi Tour Package
            </h1>
            <p className="text-lg text-gray-600">
              Experience a divine journey to Maa Baglamukhi Temple, Nalkheda.
            </p>
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">About Baglamukhi Mata Temple</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Located in Nalkheda along the banks of the Lakhundar river, the Maa Baglamukhi Temple is one of the most revered Shaktipeeths in India. Devotees visit here to seek blessings for victory, power, and protection from enemies.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our dedicated Ujjain to Baglamukhi taxi service ensures you have a hassle-free, comfortable, and safe trip to the temple, so you can focus entirely on your spiritual experience.
            </p>
          </section>

          <section className="bg-yellow-50 p-6 rounded-lg mb-8 border border-yellow-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Tour Highlights</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Direct pickup from Ujjain Railway Station, Hotel, or Mahakaleshwar Temple.</li>
              <li>Comfortable A/C sedans and SUVs available for families and groups.</li>
              <li>Flexible return trip timings post-darshan and havan.</li>
              <li>Affordable, transparent pricing with no hidden charges.</li>
            </ul>
          </section>

          <div className="text-center mt-10">
            <p className="text-lg font-medium text-gray-800 mb-4">Ready to seek the blessings of Maa Baglamukhi?</p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105">
              Book Your Cab Now
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}