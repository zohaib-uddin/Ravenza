import { Link } from 'react-router-dom';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/" className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-black transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-3xl md:text-4xl font-black font-display uppercase tracking-tight mt-3 text-black">
            Return & Exchange Policy
          </h1>
          <p className="text-xs font-mono text-neutral-400 mt-1">Last updated: September 2026</p>
        </div>

        <div className="prose prose-neutral max-w-none space-y-6 text-sm text-neutral-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">1. Eligibility for Return & Exchange</h2>
            <p>We offer Return & Exchange on eligible regular products within 7 days of delivery, provided the item is unworn, unwashed, and has original tags securely attached.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">2. Minor or Last Collection (Final Sale)</h2>
            <p>Products listed under the <strong>MINOR OR LAST</strong> collection are final sale and are strictly non-returnable and non-exchangeable. These include minor fault/imperfect items or last remaining old stock offered at 40%–80% off.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">3. Defective or Damaged Items</h2>
            <p>If you receive a manufacturing defect or a damaged item, you must report it to us within 48 hours of delivery via WhatsApp or Email with clear photos/videos of the issue. We will arrange a free replacement or full refund for verified defects.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">4. Non-Returnable Items</h2>
            <p>For hygiene and safety reasons, we do not accept returns or exchanges on accessories, innerwear, customized items, or any product where the hygiene seal or original tags have been removed or tampered with.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">5. Shipping Charges for Returns</h2>
            <p>Standard delivery charges for returns or size exchanges apply (flat Rs. 260 across Pakistan) and are borne by the customer, unless the return is due to a verified manufacturing defect or our error.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">6. Exchange Process Details</h2>
            <p>Exchanges are subject to stock availability of the requested size or color. If the desired variant is out of stock, we will process a store credit or refund instead. Please contact support to initiate the exchange.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">7. Refund Processing Time</h2>
            <p>Once we receive and inspect the returned item at our facility, refunds for online payments will be processed within 7–14 business days to the original payment method. COD refunds will be processed via bank transfer or JazzCash/EasyPaisa after deducting return shipping costs.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-black uppercase tracking-wider mb-2">8. Initiation</h2>
            <p>To initiate a return or exchange, contact our support team via WhatsApp at <strong>+92 300 1234567</strong> or email <a href="mailto:support@ravenza.pk" className="font-bold text-black underline hover:text-neutral-600">support@ravenza.pk</a> with your Order Number and reason for return.</p>
          </section>
        </div>
      </div>
    </div>
  );
}