import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Facebook } from 'lucide-react';
import toast from 'react-hot-toast';

const SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbwT7titGK44-LDOGob0kbuQ2zxr2f66TJlsUU3znlTNmLV_QjrtUeQ-UVCCXumhmd45sg/exec';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(SHEET_API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error(error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ✅ Header Section: Background changed to White, Text changed to Black/Gray */}
      <div className="bg-white text-black py-20 text-center relative overflow-hidden border-b border-gray-100">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tight">GET IN TOUCH</h1>
          <p className="text-gray-600 mt-4 max-w-lg mx-auto text-sm md:text-base font-medium">
            Have a question about your order or want to collaborate? We'd love to hear from you.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-bold mb-8 uppercase tracking-wide">Contact Information</h2>
            <div className="space-y-8">
              {[
                { icon: Mail, label: 'Email', value: 'support@ravenza.pk' },
                { icon: Phone, label: 'Phone', value: '+92 300 1234567' },
                { icon: MapPin, label: 'Address', value: 'Lahore, Pakistan' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 group">
                  <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">{item.label}</p>
                    <p className="font-medium text-lg">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <p className="text-sm font-bold uppercase tracking-widest mb-4">Follow Us</p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg">
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            <div className="mt-10 p-8 bg-gray-50 rounded-2xl border border-gray-100">
              <h3 className="font-bold mb-3 uppercase tracking-wide">Business Hours</h3>
              <p className="text-sm text-gray-600">Monday - Saturday: 10:00 AM - 8:00 PM</p>
              <p className="text-sm text-gray-600">Sunday: Closed</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all" 
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Email</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all" 
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Subject</label>
                <select 
                  value={formData.subject} 
                  onChange={e => setFormData({...formData, subject: e.target.value})} 
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all appearance-none"
                >
                  <option value="">Select a subject</option>
                  <option value="Order Inquiry">Order Inquiry</option>
                  <option value="Product Question">Product Question</option>
                  <option value="Return/Exchange">Return/Exchange</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Message</label>
                <textarea 
                  required 
                  rows={5} 
                  value={formData.message} 
                  onChange={e => setFormData({...formData, message: e.target.value})} 
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all resize-none" 
                  placeholder="How can we help you?"
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-black text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'SENDING...' : <><Send size={16} /> SEND MESSAGE</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}