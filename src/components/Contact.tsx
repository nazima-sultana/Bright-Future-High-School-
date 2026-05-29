import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Navigation2, HelpCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      const existing = localStorage.getItem('school_messages');
      const messages = existing ? JSON.parse(existing) : [];
      messages.push({ ...formState, id: 'msg-' + Date.now(), date: new Date().toLocaleDateString() });
      localStorage.setItem('school_messages', JSON.stringify(messages));
      
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1100);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full inline-block">
            Connect With Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Reach Out Our Hassan Nagar <span className="text-blue-600">Offices</span>
          </h2>
          <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
          <p className="font-sans text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            Have questions regarding admissions, transport networks, curriculums, or administrative files? Send us a brief note or visit the admin desk in person during official hours.
          </p>
        </div>

        {/* Structural triple column spacing */}
        <div className="grid lg:grid-cols-12 gap-10 items-stretch text-left mb-16">
          {/* Column 1: Core Contact Coordinates */}
          <div className="lg:col-span-4 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">Bright Future High School</h3>
              <p className="font-sans text-blue-200 text-xs sm:text-sm leading-relaxed">
                Our main executive block remains open to parents, supervisors, and community delegates for support inquiries.
              </p>

              {/* coordinates items */}
              <div className="space-y-5">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/10 rounded-xl text-blue-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display text-xs font-extrabold uppercase tracking-wider text-blue-200">Main Location Campus</span>
                    <span className="font-sans text-sm font-medium">Main Gate, Sector 4, Hassan Nagar</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/10 rounded-xl text-blue-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display text-xs font-extrabold uppercase tracking-wider text-blue-200">Interactive Phone Desk</span>
                    <span className="font-sans text-sm font-medium">+91 98765 43210</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/10 rounded-xl text-blue-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display text-xs font-extrabold uppercase tracking-wider text-blue-200">Official Web Communications</span>
                    <span className="font-sans text-sm font-medium hover:text-blue-200 transition-colors">admissions@brightfuture.edu</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/10 rounded-xl text-blue-300">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display text-xs font-extrabold uppercase tracking-wider text-blue-200">Administrative Visiting Hours</span>
                    <span className="font-sans text-sm font-medium">Mon - Sat: 08:30 AM - 01:30 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* navigational advice footnote */}
            <div className="pt-6 border-t border-white/10 flex items-center space-x-3 text-xs text-blue-200">
              <Navigation2 className="w-5 h-5 text-blue-300 animate-pulse" />
              <span>Easy highway ingress near Hassan Nagar Central Square</span>
            </div>
          </div>

          {/* Column 2: Send Message Form */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-100 p-8 rounded-3xl shadow-sm">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h4 className="font-display font-bold text-lg text-slate-900">Message Dispatched!</h4>
                <p className="font-sans text-slate-500 text-xs leading-relaxed max-w-xs">
                  Your message has been filed securely with our general secretary. Our administrative staff will reply via email shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-display text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-2">Drop a message</h3>

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Mrs. Parveen"
                    value={formState.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl text-xs sm:text-sm focus:outline-none placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. parent@example.com"
                    value={formState.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl text-xs sm:text-sm focus:outline-none placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Subject Topic</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="e.g. Schedule inquiry, transport check"
                    value={formState.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl text-xs sm:text-sm focus:outline-none placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Message text area */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Detailed Query</label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    placeholder="State your question clearly here so our secretary can respond..."
                    value={formState.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl text-xs sm:text-sm focus:outline-none placeholder-slate-400 font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-display font-extrabold text-xs uppercase tracking-wider shadow-sm flex items-center justify-center space-x-2 transition-all active:scale-[0.99] cursor-pointer"
                >
                  {isSubmitting ? <span>Sending...</span> : <><span>Dispatch message</span> <Send className="w-3.5 h-3.5" /></>}
                </button>
              </form>
            )}
          </div>

          {/* Column 3: Google Maps Placeholder frame */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden relative shadow-sm flex flex-col justify-between">
            {/* Real embedded maps placeholder with clean graphic */}
            <div className="relative flex-grow bg-blue-100 min-h-[250px] flex items-center justify-center overflow-hidden">
              {/* Maps grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f615_1px,transparent_1px),linear-gradient(to_bottom,#3b82f615_1px,transparent_1px)] bg-[size:16px_16px]" />
              
              {/* abstract roads pathways */}
              <div className="absolute w-full h-1.5 bg-white/70 rotate-12 top-1/4" />
              <div className="absolute w-full h-1.5 bg-white/70 -rotate-45 top-1/2" />
              <div className="absolute w-1.5 h-full bg-white/70 left-1/3" />
              
              {/* Concentric blue pulsing radar for Hassan Nagar */}
              <div className="absolute w-24 h-24 bg-blue-600/10 rounded-full animate-ping" />
              <div className="absolute w-12 h-12 bg-blue-600/20 rounded-full" />
              
              {/* Coordinate label pin */}
              <div className="relative text-center z-10 space-y-1.5">
                <MapPin className="w-9 h-9 text-blue-600 mx-auto drop-shadow" />
                <span className="inline-block bg-slate-900 text-white text-[10px] font-extrabold font-mono rounded px-2 py-0.5 tracking-widest">
                  HASSAN NAGAR
                </span>
                <span className="block font-sans text-slate-500 text-[10px] font-bold">29.156° N | 78.432° E</span>
              </div>
            </div>

            {/* footer with Navigation helper trigger */}
            <div className="p-5 bg-white border-t border-slate-100 text-left space-y-2">
              <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-slate-400">Navigation link</h4>
              <p className="font-sans text-xs text-slate-600 leading-snug">
                Click map helper to obtain standard directions via Google Map routing.
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-extrabold text-blue-600 hover:text-blue-700 group mt-1"
                referrerPolicy="no-referrer"
              >
                <span>Navigate in Google Maps app</span>
                <span className="group-hover:translate-x-1 transition-transform ml-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
