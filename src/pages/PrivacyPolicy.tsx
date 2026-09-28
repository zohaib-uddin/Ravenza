import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/" className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-black transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-3xl md:text-4xl font-black font-display uppercase tracking-tight mt-3 text-black">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-neutral-400 mt-1">Last updated: September 2026</p>
        </div>

        <div className="prose prose-neutral max-w-none space-y-6 text-sm text-neutral-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">1. Information We Collect</h2>
            <p>When you visit Ravenza or place an order, we collect personal information such as your name, shipping address, phone number, email address, and order history to fulfill your purchases securely and communicate order confirmation details via phone call or WhatsApp.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">2. How We Use Your Information</h2>
            <p>Your data is used solely for processing orders, coordinating delivery across Pakistan, verifying Cash on Delivery (COD) or online payment transactions, and sending occasional exclusive drop notifications (if subscribed). We never sell or share your personal details with third-party advertisers.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">3. Data Security</h2>
            <p>We implement industry-standard encryption and secure database protocols (Neon PostgreSQL with Firebase Authentication) to protect your personal account credentials and checkout records from unauthorized access.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">4. Cookies & Tracking Technologies</h2>
            <p>Our website uses essential cookies to maintain your shopping cart, remember your preferences, and analyze site traffic to improve your browsing experience. You can disable cookies in your browser settings, though this may affect site functionality.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">5. Third-Party Services</h2>
            <p>We may use trusted third-party services for payment processing (e.g., JazzCash, EasyPaisa, Stripe) and shipping logistics. These providers have their own privacy policies, and we encourage you to review them. We only share the minimum data required to complete your transaction.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">6. Your Data Rights</h2>
            <p>You have the right to request access to, correction of, or deletion of your personal data held by us. To exercise these rights, please contact our support team with your registered email or phone number.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">7. Policy Updates</h2>
            <p>We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. The "Last updated" date at the top of this page will indicate when changes were made.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">8. Contact Us</h2>
            <p>If you have any questions regarding your privacy or data, reach out to our support team at <a href="mailto:support@ravenza.pk" className="font-bold text-black underline hover:text-neutral-600">support@ravenza.pk</a> or WhatsApp us at +92 300 1234567.</p>
          </section>
        </div>
      </div>
    </div>
  );
}