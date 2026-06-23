import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | Taxi In Ujjain</title>
        <meta name="description" content="The page you're looking for doesn't exist. Return to Taxi In Ujjain homepage for cab booking and tour packages." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

<div className="flex flex-col items-center justify-center min-h-[75vh] bg-bg-primary text-text-primary px-6 text-center pt-32 md:pt-40">
          <span className="text-7xl mb-4 select-none">🚖</span>

        <h1 className="font-hero text-6xl md:text-8xl text-gold-gradient tracking-wider mb-4">
          404
        </h1>

        <h2 className="font-heading font-bold text-2xl md:text-3xl mb-3">
          Page Not Found
        </h2>

        <p className="text-text-muted font-body text-sm md:text-base max-w-md mb-8">
          Lagta hai aap galat raaste par mud gaye. Yeh page maujood nahi hai ya hata diya gaya hai.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="px-6 py-3 rounded-full bg-accent-gold text-bg-primary font-semibold tracking-wide hover:bg-accent-saffron transition-colors duration-300"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full border border-accent-gold text-accent-gold font-semibold tracking-wide hover:bg-accent-gold hover:text-bg-primary transition-colors duration-300"
          >
            Contact Us
          </Link>
        </div>

        <p className="text-text-muted font-body text-xs tracking-[3px] uppercase mt-10">
          Jai Shree Mahakal
        </p>
      </div>
    </>
  );
};

export default NotFound;