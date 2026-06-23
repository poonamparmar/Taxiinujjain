import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SubHero from '../../components/layout/SubHero';
import SectionHeader from '../../components/ui/SectionHeader';
import Button from '../../components/ui/Button';
import { fleetData } from '../../data/fleet';
import { getWhatsAppLink, generateBookingMessage } from '../../utils/whatsapp';
import ScrollReveal from '../../components/ui/ScrollReveal';

/**
 * Taxi Page Component
 * 
 * LEARNING EXPLANATION FOR REACT CONCEPTS USED:
 * 1. Functional Components: This is a modern React functional component that returns JSX.
 * 2. useState Hook: 
 *    - Used to manage the local state of the Estimate Inquiry Form (`formData`).
 *    - `useState` returns an array with the current state value and a function to update it.
 * 3. Controlled Inputs:
 *    - The inputs have `value={formData.fieldName}` and `onChange={handleInputChange}`.
 *    - This makes them "controlled components" because React holds the single source of truth for the inputs' values.
 * 4. Dynamic Event Handling:
 *    - `handleInputChange` uses ES6 computed property names `[id]: value` to update the specific state key dynamically.
 * 5. External Utility Integration:
 *    - Uses `generateBookingMessage` and `getWhatsAppLink` to format inputs and trigger a WhatsApp redirect.
 */
export const Taxi = () => {
  const location = useLocation();

  // Initialize state with default empty values for form inputs
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    pickup: '',
    drop: '',
    carType: '',
    date: '',
  });

  // Handle automatic scrolling and pre-selection from url parameters on mount/navigation
  useEffect(() => {
    // 1. Pre-select car model from search parameters (e.g. ?car=Dzire)
    const searchParams = new URLSearchParams(location.search);
    const carParam = searchParams.get('car');
    if (carParam) {
      setFormData((prev) => ({
        ...prev,
        carType: carParam,
      }));
    }

    // 2. Smoothly scroll to any target element matching the URL hash (e.g. #innova_crysta)
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const timer = setTimeout(() => {
          const yOffset = -110; // offset to account for sticky navbar height + extra padding
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 350); // 350ms delay to ensure DOM and chunk are fully loaded
        return () => clearTimeout(timer);
      }
    }
  }, [location]);

  // Handle updates for all inputs dynamically based on their element ID
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value, // ES6 Computed Property Name updates the state dynamically
    }));
  };

  // Construct and send the inquiry message directly to WhatsApp on submission
  const handleEstimateRequest = (e) => {
    e.preventDefault(); // Prevent page reload on form submit
    const message = generateBookingMessage({
      name: formData.name,
      mobile: formData.mobile,
      pickup: formData.pickup,
      drop: formData.drop,
      date: formData.date,
      carType: `${formData.carType} (ESTIMATE INQUIRY)`
    });
    // Open WhatsApp link in a new browser tab
    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <div className="bg-bg-primary min-h-screen">
      {/* Document Metadata (React 19 native hoisting) */}
      <title>Our Fleet | Premium Hatchbacks, Sedans & Luxury SUVs in Ujjain</title>
      <meta name="description" content="Compare and rent premium vehicles at transparent rates in Ujjain. Choose from Maruti Dzire, Ertiga, Toyota Innova Crysta, and luxury tempo travellers." />
      <link rel="canonical" href="https://taxiinujjain.com/taxis" />
      <meta property="og:title" content="Our Fleet | Premium Hatchbacks, Sedans & Luxury SUVs in Ujjain" />
      <meta property="og:description" content="Compare and rent premium vehicles at transparent rates in Ujjain. Choose from Maruti Dzire, Ertiga, Toyota Innova Crysta, and luxury tempo travellers." />
      <meta property="og:url" content="https://taxiinujjain.com/taxis" />
      <meta property="og:type" content="website" />

      {/* SubHero Banner for Taxi Fleet */}
      <SubHero title="Our Premium Fleet & Tariffs" breadcrumb="Our Taxis" />

      {/* Main Container */}
      <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 space-y-24">
        
        {/* FLEET SECTION */}
        <section id="taxi" className="space-y-12">
          <ScrollReveal direction="none" duration={1000}>
            <SectionHeader 
              title="Our Premium Fleet & Tariff Directory" 
              subtitle="Transparent rates, verified vehicle quality, and completely comfortable AC environments."
            />
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fleetData.map((car, index) => (
              <ScrollReveal key={car.id} direction="up" delay={index * 100} duration={600}>
                <div 
                  id={car.id}
                  className={`bg-bg-secondary rounded-3xl p-6 border border-[rgba(158,158,175,0.12)] flex flex-col justify-between transition-all duration-400 relative overflow-hidden hover:-translate-y-2 hover:border-accent-gold h-full ${
                    car.popular ? 'border-accent-gold hover:shadow-royal hover:glow-gold' : ''
                  }`}
                >
                  {car.popular && (
                    <span className="absolute top-4 right-4 bg-gold-gradient text-bg-primary font-bold text-[0.7rem] px-3 py-1 rounded-full uppercase tracking-wider">
                      ⭐ Most Booked
                    </span>
                  )}
                  <div>
                    <img src={car.img} alt={car.model} width="360" height="192" loading="lazy" className="w-full h-48 object-contain mb-6 hover:scale-105 transition-transform" />
                    <span className="text-xs font-semibold text-text-muted tracking-wider uppercase block mb-1">{car.name}</span>
                    <h3 className="text-2xl font-heading font-semibold text-text-primary mb-2">{car.model}</h3>
                    <div className="text-3xl font-heading text-accent-gold mb-6">
                      {typeof car.price === 'number' ? (
                        <>
                          ₹{car.price}
                          <span className="text-sm font-body text-text-muted ml-1">/km</span>
                        </>
                      ) : (
                        car.price
                      )}
                    </div>
                    <ul className="space-y-2 mb-8 text-sm text-text-muted font-body">
                      {car.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Button variant="outline-gold" href="#quick-booking" onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('quick-booking')?.scrollIntoView({ behavior: 'smooth' });
                    }}>
                      Get Estimate
                    </Button>
                    <Button variant="wa-full" href={getWhatsAppLink(`Book ${car.model}`)} className="justify-center">
                      WhatsApp Book
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ESTIMATION REQUEST FORM */}
        <section id="quick-booking" className="border-t border-[rgba(158,158,175,0.12)] pt-20 space-y-12">
          <ScrollReveal direction="none" duration={1000}>
            <SectionHeader 
              title="Request a Fare Estimate" 
              subtitle="Submit your travel details and we will respond instantly via WhatsApp with the exact total fare calculation."
            />
          </ScrollReveal>
          
          <div className="flex justify-center">
            <ScrollReveal direction="up" delay={200} duration={800}>
              <div className="bg-bg-secondary p-8 rounded-3xl border border-[rgba(158,158,175,0.12)] w-full max-w-[650px] shadow-royal hover:border-accent-gold/40 transition-all duration-500">
                <h3 className="text-xl font-heading font-semibold text-text-primary mb-6 border-b border-[rgba(158,158,175,0.2)] pb-2 text-center">
                  ✨ Quick Fare Inquiry
                </h3>
                <form onSubmit={handleEstimateRequest} className="space-y-6 font-body">
                  
                  {/* Name and Mobile Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name Input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-text-muted tracking-wider uppercase flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-gold"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                        Your Name
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-accent-gold/70">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                        </span>
                        <input 
                          type="text" 
                          id="name"
                          required
                          placeholder="e.g. Rahul Sharma" 
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-[rgba(31,5,8,0.4)] border border-[rgba(212,175,55,0.2)] rounded-xl text-text-primary placeholder:text-text-muted/40 outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-300 text-sm hover:border-[rgba(212,175,55,0.4)]"
                        />
                      </div>
                    </div>

                    {/* Mobile Input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="mobile" className="text-xs font-semibold text-text-muted tracking-wider uppercase flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-gold"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        Mobile Number
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-accent-gold/70">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        </span>
                        <input 
                          type="tel" 
                          id="mobile"
                          required
                          placeholder="e.g. +91 98765 43210" 
                          value={formData.mobile}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-[rgba(31,5,8,0.4)] border border-[rgba(212,175,55,0.2)] rounded-xl text-text-primary placeholder:text-text-muted/40 outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-300 text-sm hover:border-[rgba(212,175,55,0.4)]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Pickup and Drop Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Pickup Input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="pickup" className="text-xs font-semibold text-text-muted tracking-wider uppercase flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-gold"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                        Pickup Location
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-accent-gold/70">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                        </span>
                        <input 
                          type="text" 
                          id="pickup"
                          required
                          placeholder="e.g. Ujjain Railway Station" 
                          value={formData.pickup}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-[rgba(31,5,8,0.4)] border border-[rgba(212,175,55,0.2)] rounded-xl text-text-primary placeholder:text-text-muted/40 outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-300 text-sm hover:border-[rgba(212,175,55,0.4)]"
                        />
                      </div>
                    </div>

                    {/* Drop Input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="drop" className="text-xs font-semibold text-text-muted tracking-wider uppercase flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-gold"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                        Drop Location
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-accent-gold/70">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                        </span>
                        <input 
                          type="text" 
                          id="drop"
                          required
                          placeholder="e.g. Omkareshwar Temple" 
                          value={formData.drop}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-[rgba(31,5,8,0.4)] border border-[rgba(212,175,55,0.2)] rounded-xl text-text-primary placeholder:text-text-muted/40 outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-300 text-sm hover:border-[rgba(212,175,55,0.4)]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date and Car Selection Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Date Input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="date" className="text-xs font-semibold text-text-muted tracking-wider uppercase flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-gold"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>
                        Journey Date
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-accent-gold/70">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>
                        </span>
                        <input 
                          type="date" 
                          id="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-[rgba(31,5,8,0.4)] border border-[rgba(212,175,55,0.2)] rounded-xl text-text-primary placeholder:text-text-muted/40 outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-300 text-sm hover:border-[rgba(212,175,55,0.4)] scheme-dark"
                        />
                      </div>
                    </div>

                    {/* Car Selection */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="carType" className="text-xs font-semibold text-text-muted tracking-wider uppercase flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-gold"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
                        Select Fleet Type
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-accent-gold/70">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
                        </span>
                        <select 
                          id="carType"
                          required
                          value={formData.carType}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-10 py-3 bg-[rgba(31,5,8,0.4)] border border-[rgba(212,175,55,0.2)] rounded-xl text-text-primary outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-300 text-sm hover:border-[rgba(212,175,55,0.4)] appearance-none cursor-pointer"
                        >
                          <option value="" disabled className="bg-bg-secondary text-text-muted">Select Car</option>
                          <option value="Dzire" className="bg-bg-secondary text-text-primary">Maruti Dzire (Economy Hatch/Sedan)</option>
                          <option value="Ertiga" className="bg-bg-secondary text-text-primary">Maruti Ertiga (Standard 6-Seater)</option>
                          <option value="Innova Crysta" className="bg-bg-secondary text-text-primary">Toyota Innova Crysta (Business Class SUV)</option>
                          <option value="Innova Hycross" className="bg-bg-secondary text-text-primary">Toyota Innova Hycross (Premium Hybrid)</option>
                          <option value="14 Seater Tempo" className="bg-bg-secondary text-text-primary">14 Seater Tempo Traveller</option>
                          <option value="Large Tempo" className="bg-bg-secondary text-text-primary">17/20/26 Seater Tempo Traveller</option>
                        </select>
                        {/* Custom Dropdown Arrow */}
                        <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-accent-gold/70">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Submit Button */}
                  <Button variant="wa-full" type="submit" className="justify-center !mt-8 py-3.5 shadow-[0_5px_20px_rgba(46,204,113,0.15)] hover:scale-[1.02] active:scale-[0.98]">
                    🚖 Send Inquiry via WhatsApp
                  </Button>
                </form>
                <p className="text-center text-xs text-text-muted mt-5 flex items-center justify-center gap-2">
                  <span>✅ Free Cancellation</span>
                  <span className="text-[rgba(158,158,175,0.3)]">|</span>
                  <span>✅ Best Price Guarantee</span>
                  <span className="text-[rgba(158,158,175,0.3)]">|</span>
                  <span>✅ Fully Sanitized Cabs</span>
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Taxi;
