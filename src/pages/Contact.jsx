import React, { useState } from 'react';
import { PhoneCall, MessageCircle, Mail, MapPin, Clock, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Contact = () => {
  const { whatsappNumber } = useStore();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const formattedText = `✨ *INQUIRY FROM DAGLOW STORE WEBSITE* ✨\n\n👤 *Name:* ${name || 'Customer'}\n💬 *Message:* ${message}`;
    window.open(`https://wa.me/2348133977034?text=${encodeURIComponent(formattedText)}`, '_blank');
    setSentSuccess(true);
    setName('');
    setMessage('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-16">
      
      {/* Header */}
      <div className="text-center space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glow-card border border-glow-gold/40 text-glow-gold text-xs font-semibold">
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Get in Touch</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-glow-cream">
          Contact <span className="text-gold-gradient">DaGlow</span>
        </h1>
        <p className="text-xs sm:text-sm text-glow-muted max-w-md mx-auto">
          Have questions about a product, delivery, or custom order? Reach out to us directly on WhatsApp!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Contact Information */}
        <div className="md:col-span-5 space-y-6">
          
          {/* Main Direct WhatsApp Callout */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/80 to-[#0B0B0E] border border-emerald-500/40 space-y-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-900/60 text-emerald-400">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-emerald-200">Official WhatsApp</h3>
                <p className="text-xs text-emerald-400/80 font-medium">Direct Store DM</p>
              </div>
            </div>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              We respond quickly to all WhatsApp orders, inquiries, and delivery tracking updates!
            </p>
            <a
              href="https://wa.me/2348133977034"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp (08133977034)</span>
            </a>
          </div>

          {/* Additional Info Cards */}
          <div className="bg-glow-card/60 border border-glow-border/50 rounded-3xl p-6 space-y-4">
            <div className="flex items-start gap-3 text-xs text-glow-cream">
              <Clock className="w-4 h-4 text-glow-gold shrink-0 mt-0.5" />
              <div>
                <strong className="block text-glow-cream">Operating Hours:</strong>
                <span className="text-glow-muted">Monday - Saturday: 8:00 AM - 9:00 PM</span>
              </div>
            </div>
            <div className="flex items-start gap-3 text-xs text-glow-cream">
              <MapPin className="w-4 h-4 text-glow-gold shrink-0 mt-0.5" />
              <div>
                <strong className="block text-glow-cream">Delivery Coverage:</strong>
                <span className="text-glow-muted">Nationwide Doorstep Delivery Available</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Inquiry Form */}
        <div className="md:col-span-7 bg-glow-card/80 border border-glow-gold/30 rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-glow-cream">Send an Instant Message</h3>
            <p className="text-xs text-glow-muted">
              Fill out this quick form to craft your inquiry directly into a WhatsApp message!
            </p>
          </div>

          {sentSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Redirecting your message to WhatsApp...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                Your Name / Title
              </label>
              <input
                type="text"
                placeholder="e.g. Queen Elizabeth"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                Message / Inquiry Details
              </label>
              <textarea
                rows={5}
                required
                placeholder="Type what you would like to ask or inquire about..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl gold-gradient-bg hover:gold-gradient-bg-hover text-glow-dark font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-gold-sm"
            >
              <Send className="w-4 h-4" />
              <span>Send Message to WhatsApp</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
