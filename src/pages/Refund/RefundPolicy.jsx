import React from 'react';
import SubHero from '../../components/layout/SubHero';
import SectionHeader from '../../components/ui/SectionHeader';

/**
 * Premium Refund Policy Page Component.
 * 
 * LEARNING TIP (Structuring Policy Pages in React):
 * 1. For static/legal text, present it in structured `<section>` blocks with clear headings.
 * 2. Keep contact links wrapped in semantic `<a>` tags with correct `href` attributes (e.g., `tel:` for calls and `mailto:` for email).
 * 3. Make components reusable by leveraging global Layout components like `<SubHero>` and `<SectionHeader>`.
 */
export const RefundPolicy = () => {
  return (
    <div className="bg-bg-primary min-h-screen">
      {/* Dynamic Sub-Header with Breadcrumb */}
      <SubHero title="Refund & Cancellation Policy" breadcrumb="Refund Policy" />

      <main className="max-w-[1200px] mx-auto px-6 md:px-12 py-16 space-y-12">
        <SectionHeader
          title="Simple, Transparent Refund Policy"
          subtitle="We believe in fair and transparent booking terms. Please read our cancellation rules below."
        />

        <div className="bg-bg-secondary rounded-3xl p-8 md:p-12 border border-[rgba(255,184,0,0.22)] shadow-royal max-w-[950px] mx-auto space-y-8">
          <section className="space-y-2">
            <h3 className="font-heading text-xl text-text-primary font-semibold">1. Booking Advance Deposit</h3>
            <p className="text-text-muted leading-relaxed">
              To secure a confirmed taxi booking and dispatch a dedicated driver/vehicle for your travel, a token booking advance is required. This advance is used to lock the schedule and prevent double-booking.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading text-xl text-text-primary font-semibold">2. Cancellation Policy & Refunds</h3>
            <p className="text-text-muted leading-relaxed">
              We understand that plans can change. Our refund structure based on cancellation timing is as follows:
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-sm text-text-muted border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(158,158,175,0.2)] text-text-primary">
                    <th className="py-3 font-semibold font-heading">Cancellation Timeframe</th>
                    <th className="py-3 font-semibold font-heading">Refund Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(158,158,175,0.06)]">
                  <tr>
                    <td className="py-3 font-medium text-text-primary">48 hours or more before scheduled pickup</td>
                    <td className="py-3 text-success-green font-semibold">100% Refund (minus 5% processing fee)</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-text-primary">Between 24 to 48 hours before pickup</td>
                    <td className="py-3 text-accent-gold font-semibold">50% Refund of the advance deposit</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-text-primary">Less than 24 hours before pickup</td>
                    <td className="py-3 text-accent-saffron font-semibold">Non-refundable (0% Refund)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading text-xl text-text-primary font-semibold">3. No-Show & Delayed Pickups</h3>
            <p className="text-text-muted leading-relaxed">
              If you do not arrive at the scheduled pickup location or are unreachable for more than 45 minutes after the scheduled pickup time without prior notice, it will be treated as a "No-Show" and the advance deposit will be forfeited.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading text-xl text-text-primary font-semibold">4. Rare Cancellations by Us</h3>
            <p className="text-text-muted leading-relaxed">
              In the extremely rare event that we have to cancel your booking due to unexpected vehicle breakdowns, driver emergencies, or extreme force majeure events, we will issue a **100% immediate refund** of your advance deposit.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading text-xl text-text-primary font-semibold">5. Refund Processing Timelines</h3>
            <p className="text-text-muted leading-relaxed">
              All approved refunds are initiated immediately and take **5 to 7 business days** to reflect back in your bank account, Google Pay, PhonePe, or credit card, depending on your bank's clearance cycles.
            </p>
          </section>

          <section className="space-y-4 pt-4 border-t border-[rgba(158,158,175,0.2)]">
            <h3 className="font-heading text-xl text-text-primary font-semibold">6. How to Request a Refund</h3>
            <p className="text-text-muted leading-relaxed">
              If you wish to cancel your ride and request a refund according to our policy guidelines, please reach out directly to Satya Soni using one of the following methods:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
              <div className="bg-bg-primary rounded-xl p-5 border border-[rgba(255,184,0,0.12)] text-sm flex flex-col gap-1 items-center text-center">
                <span className="text-2xl">📞</span>
                <span className="font-bold text-text-primary">Call Support</span>
                <a href="tel:+919522205111" className="text-accent-gold font-semibold hover:underline mt-1">+91 9522205111</a>
              </div>
              <div className="bg-bg-primary rounded-xl p-5 border border-[rgba(255,184,0,0.12)] text-sm flex flex-col gap-1 items-center text-center">
                <span className="text-2xl">💬</span>
                <span className="font-bold text-text-primary">WhatsApp Us</span>
                <a href="https://wa.me/919826157552" className="text-success-green font-semibold hover:underline mt-1">+91 9826157552</a>
              </div>
              <div className="bg-bg-primary rounded-xl p-5 border border-[rgba(255,184,0,0.12)] text-sm flex flex-col gap-1 items-center text-center">
                <span className="text-2xl">📧</span>
                <span className="font-bold text-text-primary">Email Support</span>
                <a href="mailto:taxiinujjain.in@gmail.com" className="text-accent-gold font-semibold hover:underline mt-1">taxiinujjain.in@gmail.com</a>
              </div>
            </div>
          </section>
        </div>

        <div className="text-center mt-12 bg-bg-secondary p-8 rounded-2xl border border-[rgba(158,158,175,0.12)] max-w-[600px] mx-auto space-y-4">
          <p className="text-lg font-heading font-semibold text-text-primary">Need assistance with your booking cancellation?</p>
          <p className="text-sm text-text-muted">Chat with us on WhatsApp for instant assistance. We are happy to help resolve any queries.</p>
          <a
            href="https://wa.me/919826157552?text=I+need+to+request+a+refund+for+my+booking"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center bg-saffron-gradient text-white font-semibold rounded-full shadow-[0_4px_20px_var(--color-accent-saffron-glow)] hover:shadow-[0_8px_25px_var(--color-accent-saffron-glow)] hover:shadow-saffron hover:-translate-y-[3px] transition-all duration-400 px-7 py-3 text-[0.95rem] gap-2 cursor-pointer"
          >
            Request Refund via WhatsApp
          </a>
        </div>
      </main>
    </div>
  );
};

export default RefundPolicy;
