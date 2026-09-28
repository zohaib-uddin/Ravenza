import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin, Shield, Twitter, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import logoImg from '../images/logo.svg'; // ✅ Logo import kiya


export default function Footer() {
  const categories = useStore(state => state.categories);
  const fetchCategories = useStore(state => state.fetchCategories);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribedSuccess, setSubscribedSuccess] = useState(false);

  useEffect(() => {
    if (categories.length === 0) {
      fetchCategories();
    }
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      setSubscribing(true);
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (data.already_subscribed) {
          toast(data.message || 'You have already subscribed with this email.', {
            icon: '⚠️',
            style: {
              background: '#fffbeb',
              color: '#b45309',
              border: '1px solid #fde68a',
              fontWeight: 600,
              fontSize: '13px',
            },
            duration: 4000
          });
        } else {
          toast.success(data.message || 'Successfully subscribed to VIP newsletter!');
          setSubscribedSuccess(true);
          setNewsletterEmail('');
        }
      } else {
        toast.error(data.message || 'Subscription failed');
      }
    } catch (err: any) {
      toast.error('Error connecting to server. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="bg-white text-gray-900 border-t border-gray-200">
      {/* Newsletter Section */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h3 className="text-2xl font-display font-bold mb-3">JOIN THE RAVENZA FAMILY</h3>
          <p className="text-gray-500 mb-6">Subscribe for exclusive drops, early access & special offers.</p>
          
          {subscribedSuccess ? (
            <div className="flex items-center justify-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 p-4 rounded-xl max-w-md mx-auto">
              <CheckCircle2 size={20} />
              <span className="text-sm font-semibold">Welcome to the VIP family! You are subscribed.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex max-w-md mx-auto">
              <input 
                type="email" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email" 
                required
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-l-lg focus:outline-none focus:border-black text-sm" 
              />
              <button 
                type="submit"
                disabled={subscribing}
                className="px-6 py-3 bg-black text-white font-semibold rounded-r-lg hover:bg-gray-800 text-sm transition-colors disabled:opacity-50"
              >
                {subscribing ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column - ✅ Logo Added */}
          <div>
            <img src={logoImg} alt="Ravenza Logo" className="h-10 sm:h-12 w-auto mb-4" />
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Pakistan's premium streetwear brand. Crafted for those who dare to stand out with effortless confidence.
            </p>
            
           
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-black">SHOP</h4>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-gray-600 hover:text-black text-sm transition-colors">All Products</Link></li>
              {categories.slice(0, 6).map(cat => (
                <li key={cat.slug}>
                  <Link to={`/collections/${cat.slug}`} className="text-gray-600 hover:text-black text-sm transition-colors uppercase">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Section - ✅ Updated Links */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-black">CUSTOMER SUPPORT</h4>
            <ul className="space-y-3">
              <li><Link to="/track-order" className="text-gray-600 hover:text-black text-sm transition-colors">Track Order</Link></li>
              <li><Link to="/shipping-policy" className="text-gray-600 hover:text-black text-sm transition-colors">Shipping Policy</Link></li>
              <li><Link to="/refund-policy" className="text-gray-600 hover:text-black text-sm transition-colors">Return & Exchange</Link></li>
              <li><Link to="/size-guide" className="text-gray-600 hover:text-black text-sm transition-colors">Size Guide</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-black text-sm transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-black text-sm transition-colors">About Ravenza</Link></li>
              <li><Link to="/terms" className="text-gray-600 hover:text-black text-sm transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy-policy" className="text-gray-600 hover:text-black text-sm transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Ravenza Journey */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-black">RAVENZA JOURNEY</h4>
            <p className="text-gray-600 text-sm mb-6">
              Our Story - Ravenza™ – Pakistan's Emerging Unisex Streetwear Brand.
            </p>

                <div className="mt-8">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4 text-center md:text-left">
                FOLLOW US - STAY CONNECTED
              </p>
              <div className="flex justify-center md:justify-start gap-4">
                <a href="https://facebook.com/ravenza" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-blue-600">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://instagram.com/ravenza" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" className="w-8 h-8">
                    <defs>
                      <linearGradient id="instaGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFDC80" />
                        <stop offset="25%" stopColor="#FCAF45" />
                        <stop offset="50%" stopColor="#F77737" />
                        <stop offset="75%" stopColor="#E1306C" />
                        <stop offset="100%" stopColor="#C13584" />
                      </linearGradient>
                    </defs>
                    <path fill="url(#instaGrad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="https://tiktok.com/@ravenza" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-black">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>


        </div>
      </div>

           {/* Copyright Bar - ✅ Dynamic Year Added */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col items-center text-center">
          <p className="text-gray-500 text-[10px] uppercase tracking-wider font-medium">
            © {new Date().getFullYear()} RAVENZA, POWERED BY RAVENZA™ GROUP
          </p>
        </div>
      </div>
    </footer>
  );
}