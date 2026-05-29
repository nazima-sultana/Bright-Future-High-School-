import React, { useState } from 'react';
import { FileSpreadsheet, CalendarCheck, Send, CheckCircle2, ChevronRight, FileCheck } from 'lucide-react';
import { InquiryFormState } from '../types';

export default function Admissions() {
  const [formState, setFormState] = useState<InquiryFormState>({
    fullName: '',
    parentName: '',
    email: '',
    phone: '',
    gradeOfInterest: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate standard fast payload post delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Save locally to display admin dashboard if desired
      const existing = localStorage.getItem('school_inquiries');
      const inquiries = existing ? JSON.parse(existing) : [];
      inquiries.push({ ...formState, id: 'inq-' + Date.now(), date: new Date().toLocaleDateString() });
      localStorage.setItem('school_inquiries', JSON.stringify(inquiries));

      // Reset form
      setFormState({
        fullName: '',
        parentName: '',
        email: '',
        phone: '',
        gradeOfInterest: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="admissions" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-100/50 px-3 py-1.5 rounded-full inline-block">
            Admissions Open
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Secure Your Child’s <span className="text-blue-600">Future</span>
          </h2>
          <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
          <p className="font-sans text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            Joining Bright Future High School is the first step along an exceptional academic voyage. Submit an inquiry form and begin the enrollment tracking cycle.
          </p>
        </div>

        {/* Structural split */}
        <div className="grid lg:grid-cols-12 gap-12 items-start text-left">
          {/* Left Panel: Steps and Checklist */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-lg space-y-6">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">Admissions Calendar & Process</h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                Admissions for the upcoming term remain active. Our intake process is structured to evaluate behavioral traits, numerical logic and linguistic expression.
              </p>

              {/* Three Steps */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 leading-tight">Inquiry & Registration</h4>
                    <span className="font-sans text-xs text-slate-500 block">Fill out our fast online inquiry tracker or retrieve paper files at the school office desk.</span>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 leading-tight">Interface Dialogue & Assessment</h4>
                    <span className="font-sans text-xs text-slate-500 block">Scheduled dialogue between wing leads and the candidate, followed by conceptual aptitude metrics.</span>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 leading-tight">Confirmation & Onboarding</h4>
                    <span className="font-sans text-xs text-slate-500 block">Securing registration clearance upon document confirmation, health evaluation review, and fee deposit.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist of Documents */}
            <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl shadow-lg space-y-5">
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-blue-300 flex items-center space-x-2">
                <FileCheck className="w-6 h-6" />
                <span>Required Documentation</span>
              </h3>
              <p className="font-sans text-blue-200 text-xs sm:text-sm">
                Ensure original and duplicate document packets are bundled:
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/90 font-medium">
                <li className="flex items-center space-x-3">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  <span>Certified Birth Certificate copy</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  <span>Transfer Certificate (TC) from prior institution</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  <span>Previous academic transcripts and report cards</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  <span>3 recent color passport size photographs</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  <span>Address verification proof (Aadhaar, Utility bills, etc.)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Panel: High-fidelity Inquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-xl relative overflow-hidden">
              {/* Submission Success overlay */}
              {isSubmitted ? (
                <div className="py-12 px-4 flex flex-col items-center justify-center text-center space-y-4 animate-scale-up">
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
                    <CheckCircle2 className="w-14 h-14" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900">Inquiry Logged Successfully!</h3>
                  <p className="font-sans text-slate-500 text-sm max-w-sm leading-relaxed">
                    Thank you for reaching out to Bright Future High School. Our admissions officer will review your child's inquiry tracking data and call you within 24 working hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">Admissions Inquiry Form</h3>
                    <p className="font-sans text-xs text-slate-400 mt-1">Please populate correct information; mandatory inputs are marked (*)</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Student Full name */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Student Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="e.g. Adnan Khan"
                        value={formState.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-none placeholder-slate-400 font-medium"
                      />
                    </div>

                    {/* Parent Full Name */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Parent/Guardian Name *</label>
                      <input
                        type="text"
                        name="parentName"
                        required
                        placeholder="e.g. Salim Khan"
                        value={formState.parentName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-none placeholder-slate-400 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Active Email */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. parent@example.com"
                        value={formState.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-none placeholder-slate-400 font-medium"
                      />
                    </div>

                    {/* Active phone */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Contact Mobile Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. +91 98765 XXXXX"
                        value={formState.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-none placeholder-slate-400 font-medium"
                      />
                    </div>
                  </div>

                  {/* Grade selection */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Grade Segment of Interest *</label>
                    <select
                      name="gradeOfInterest"
                      required
                      value={formState.gradeOfInterest}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-none placeholder-slate-400 font-medium"
                    >
                      <option value="" disabled>-- Choose scholastic wing --</option>
                      <option value="Primary Center (Pre-School to V)">Primary Center (Pre-School to V)</option>
                      <option value="Middle School Center (VI-VIII)">Middle School Center (VI-VIII)</option>
                      <option value="High School Wing (Grades IX & X)">High School Wing (Grades IX & X)</option>
                      <option value="Senior Secondary Wing (Science Track XI-XII)">Senior Secondary Wing (Science Track XI-XII)</option>
                      <option value="Senior Secondary Wing (Arts/Commerce Track XI-XII)">Senior Secondary Wing (Arts/Commerce Track XI-XII)</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Questions / Background Remarks</label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="e.g. Note down special academic needs, sport focus, previous school history or travel/transport inquiries..."
                      value={formState.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-none placeholder-slate-400 font-medium resize-none"
                    />
                  </div>

                  {/* Terms and consent indicator */}
                  <div className="flex items-start space-x-2 bg-slate-50 p-3 rounded-lg border border-slate-100/50 text-left">
                    <input type="checkbox" required className="mt-1 shrink-0 accent-blue-600" />
                    <span className="text-[11px] text-slate-400 leading-tight">
                      I hereby consent to Bright Future High School contacting me via phone, text, or email relating to this enrollment enquiry and related academic newsletters.
                    </span>
                  </div>

                  {/* Action submit btn */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-display font-extrabold uppercase tracking-widest text-sm shadow-md transition-all active:scale-[0.99] flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Logging Inquiry Profile...</span>
                      </span>
                    ) : (
                      <>
                        <span>Submit Enrollment Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
