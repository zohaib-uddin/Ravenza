import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Truck, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  HelpCircle, 
  PhoneCall, 
  MessageCircle, 
  CheckCircle2, 
  AlertCircle,
  PackageCheck,
  CreditCard
} from 'lucide-react';

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      {/* Top Breadcrumb Header */}
      <div className="border-b border-gray-100 bg-neutral-50/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            <Link to="/" className="hover:text-black">Home</Link>
            <span>/</span>
            <span className="text-black">Shipping & Delivery Policy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-neutral-950 uppercase">
            Shipping & Delivery Policy
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            Fast, reliable, and transparent nationwide delivery across Pakistan. Here is everything you need to know about how Ravenza gets your streetwear drops to your doorstep.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-12">
        {/* Quick Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80">
            <Truck className="w-6 h-6 text-black mb-3" />
            <h3 className="font-bold text-sm text-neutral-950 uppercase tracking-wide">Nationwide Delivery</h3>
            <p className="text-xs text-neutral-500 mt-1">Delivering to 250+ cities, towns, and regions all across Pakistan.</p>
          </div>

          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80">
            <Clock className="w-6 h-6 text-black mb-3" />
            <h3 className="font-bold text-sm text-neutral-950 uppercase tracking-wide">2 - 4 Business Days</h3>
            <p className="text-xs text-neutral-500 mt-1">Express transit to major cities; 3-5 days for other nationwide areas.</p>
          </div>

          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80">
            <PackageCheck className="w-6 h-6 text-black mb-3" />
            <h3 className="font-bold text-sm text-neutral-950 uppercase tracking-wide">Free Shipping</h3>
            <p className="text-xs text-neutral-500 mt-1">Complimentary standard delivery on all domestic orders over Rs. 3,000.</p>
          </div>

          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80">
            <ShieldCheck className="w-6 h-6 text-black mb-3" />
            <h3 className="font-bold text-sm text-neutral-950 uppercase tracking-wide">Cash on Delivery</h3>
            <p className="text-xs text-neutral-500 mt-1">Pay safely at your doorstep with verified parcel tracking numbers.</p>
          </div>
        </div>

        {/* Section 1: Order Processing & Dispatch Timelines */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
              01
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-neutral-950">
              Order Processing & Dispatch Schedule
            </h2>
          </div>
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-4 text-sm text-neutral-700 leading-relaxed shadow-xs">
            <p>
              Every Ravenza garment is carefully inspected, folded, sealed with our premium security tag, and packed in durable weatherproof bags at our Lahore central fulfillment hub before dispatch.
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-black flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Same-Day Dispatch:</strong> Orders confirmed before <strong>4:00 PM (PKT)</strong> Monday through Saturday are dispatched the same day.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-black flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Weekend Orders:</strong> Orders placed on Sundays or gazetted public holidays are prioritized and handed to courier partners on the next working morning.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-black flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Limited Streetwear Drops:</strong> During high-volume release launches, dispatch may require an additional 24 hours. We keep you notified at every step.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Section 2: Delivery Transit Times by City Tier */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
              02
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-neutral-950">
              Delivery Transit Times Across Pakistan
            </h2>
          </div>
          <div className="border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-neutral-100 text-neutral-800 font-bold border-b border-neutral-200">
                  <th className="py-3.5 px-4 sm:px-6">Region / Cities</th>
                  <th className="py-3.5 px-4 sm:px-6">Estimated Transit Time</th>
                  <th className="py-3.5 px-4 sm:px-6">Delivery Service</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-4 px-4 sm:px-6 font-semibold text-neutral-950">
                    Lahore (Hub City)
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-700">1 - 2 Business Days</td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-500">Express Courier / Local Rider</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-4 px-4 sm:px-6 font-semibold text-neutral-950">
                    Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Gujranwala, Sialkot, Peshawar
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-700">2 - 3 Business Days</td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-500">Air Express & Overland Courier</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-4 px-4 sm:px-6 font-semibold text-neutral-950">
                    Quetta, Hyderabad, Sukkur, Bahawalpur, Sargodha, Abbottabad
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-700">3 - 4 Business Days</td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-500">Standard Domestic Freight</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-4 px-4 sm:px-6 font-semibold text-neutral-950">
                    Remote Regions, AJ&K, Gilgit-Baltistan & Outlying Tehsils
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-700">4 - 6 Business Days</td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-500">National Courier Network</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: Shipping Rates & Thresholds */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
              03
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-neutral-950">
              Shipping Rates & Free Delivery
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                PROMOTION
              </span>
              <h3 className="text-lg font-bold text-neutral-950 pt-1">Free Delivery (Over Rs. 3,000)</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                All cart orders totaling <strong>Rs. 3,000 or above</strong> automatically qualify for zero shipping charges across all Pakistani destinations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-700 bg-neutral-100 px-2.5 py-1 rounded-md border border-neutral-300">
                STANDARD
              </span>
              <h3 className="text-lg font-bold text-neutral-950 pt-1">Flat Rate Rs. 200 (Under Rs. 3,000)</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                For orders below Rs. 3,000, a subsidized flat shipping fee of <strong>Rs. 200</strong> is added at checkout regardless of parcel weight.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Cash on Delivery & Order Verification */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
              04
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-neutral-950">
              Cash on Delivery (COD) Guidelines
            </h2>
          </div>
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-4 text-sm text-neutral-700 leading-relaxed shadow-xs">
            <p>
              We provide Cash on Delivery across Pakistan so you can buy with total peace of mind. To maintain frictionless logistics, please review our COD protocols:
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                <span className="text-xs font-black uppercase text-neutral-900 block mb-1">1. Verification</span>
                <p className="text-xs text-neutral-500">First-time COD orders may receive a quick WhatsApp or SMS verification ping before warehouse release.</p>
              </div>
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                <span className="text-xs font-black uppercase text-neutral-900 block mb-1">2. Exact Cash Ready</span>
                <p className="text-xs text-neutral-500">Please keep the exact invoice amount ready for the delivery rider to prevent delays at your doorstep.</p>
              </div>
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                <span className="text-xs font-black uppercase text-neutral-900 block mb-1">3. Delivery Attempts</span>
                <p className="text-xs text-neutral-500">Our couriers make up to 3 delivery attempts with phone notifications before returning the parcel to hub.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Real-Time Courier Tracking */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
              05
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-neutral-950">
              Tracking Your Order
            </h2>
          </div>
          <div className="bg-neutral-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-bold font-display uppercase tracking-wide">
                Live Shipment Tracking
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-lg leading-relaxed">
                As soon as your parcel is scanned by our logistics partners (TCS, Leopards, Trax, or PostEx), an automated tracking link is sent directly via SMS and email.
              </p>
            </div>
            <Link
              to="/track-order"
              className="bg-white text-black px-7 py-3 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors shadow-sm flex-shrink-0 cursor-pointer"
            >
              Track Your Order Now
            </Link>
          </div>
        </section>

        {/* Section 6: Damaged or Tampered Parcels */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs">
              06
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-neutral-950">
              Damaged, Tampered, or Incomplete Shipments
            </h2>
          </div>
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-4 text-sm text-neutral-700 leading-relaxed shadow-xs">
            <div className="flex items-start gap-3 p-4 bg-amber-50/80 border border-amber-200 rounded-xl text-amber-900 text-xs sm:text-sm">
              <AlertCircle size={20} className="text-amber-700 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Important:</strong> If the outer poly-flyer packaging appears visibly torn, tampered, or opened upon delivery, please <strong>refuse acceptance</strong> or take photos immediately before signing.
              </span>
            </div>
            <p>
              In the unlikely event of receiving a defective item or missing piece, reach out to our dedicated Customer Experience desk within <strong>48 hours</strong> of parcel receipt. We issue free expedited replacements without hassle.
            </p>
          </div>
        </section>

        {/* Support Help Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-bold text-base text-neutral-950 uppercase tracking-tight">Need assistance with your delivery?</h3>
            <p className="text-xs sm:text-sm text-neutral-500">Our logistics team is on standby 7 days a week from 10:00 AM to 10:00 PM PKT.</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <MessageCircle size={15} /> WhatsApp Support
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <PhoneCall size={15} /> Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
