import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/" className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-black transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-3xl md:text-4xl font-black font-display uppercase tracking-tight mt-3 text-black">
            Terms & Conditions
          </h1>
          <p className="text-xs font-mono text-neutral-400 mt-1">Last updated: September 2026</p>
        </div>

        <div className="prose prose-neutral max-w-none space-y-6 text-sm text-neutral-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">1. Overview</h2>
            <p>Welcome to Ravenza. By accessing our website and purchasing our streetwear products, you agree to be bound by these Terms & Conditions. Please read them carefully before placing an order.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">2. Orders & Phone Confirmation</h2>
            <p>Once an order is placed on Ravenza, our Customer Support Team will contact you via phone call or WhatsApp to confirm your order details. Your order will be processed and dispatched only after successful confirmation.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">3. Online Payment & COD Discounts</h2>
            <p>We offer a 10% discount on online payments (capped at Rs. 500). Cash on Delivery (COD) is also available across all major cities and regions in Pakistan. We reserve the right to cancel COD orders from areas with high return rates.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">4. Pricing & Product Availability</h2>
            <p>All prices are listed in Pakistani Rupees (PKR). We reserve the right to update prices, modify drops, or correct pricing errors at any time without prior notice. Product availability is subject to stock levels at the time of order confirmation.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">5. Intellectual Property</h2>
            <p>All designs, graphics, brand names, logos, website layout, and imagery displayed on Ravenza are the exclusive intellectual property of Ravenza and are protected under copyright and trademark laws.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">6. User Accounts & Security</h2>
            <p>If you create an account, you are responsible for maintaining the confidentiality of your password and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">7. Limitation of Liability</h2>
            <p>Ravenza shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our products or website. Our total liability is limited to the purchase price of the product.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">8. Governing Law</h2>
            <p>These Terms & Conditions shall be governed by and construed in accordance with the laws of the Islamic Republic of Pakistan. Any disputes shall be subject to the exclusive jurisdiction of the courts in Lahore.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">9. Modifications to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the site constitutes acceptance of the updated terms.</p>
          </section>
        </div>
      </div>
    </div>
  );
}