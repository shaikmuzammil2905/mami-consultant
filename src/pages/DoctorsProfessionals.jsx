import { useState, useRef } from 'react';
import { Stethoscope, CheckCircle2, Send, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { useSiteContent } from '../context/ContentContext';

const DOCTOR_OPTIONS = [
  'Looking for Hospital Opportunities',
  'Planning to Open a Clinic',
  'Looking for Hospital Partnership',
  'Interested in Medical Investment',
  'Looking for Professional Connections',
];

export default function DoctorsProfessionals() {
  const { submitInquiry } = useSiteContent();
  const [form, setForm] = useState({
    fullName: '',
    specialty: '',
    mobile: '',
    email: '',
    location: '',
    interestOption: DOCTOR_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required.';
    if (!form.specialty.trim()) next.specialty = 'Specialty / Qualification is required.';
    if (form.mobile.replace(/\D/g, '').length < 8) next.mobile = 'Valid Mobile Number is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid Email is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || !validate()) return;

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await submitInquiry({
        name: form.fullName,
        phone: form.mobile,
        email: form.email,
        profession: `Doctor / Medical Professional (${form.specialty})`,
        service: form.interestOption,
        country: form.location || 'India / UAE',
        message: `Specialty: ${form.specialty} | Pathway: ${form.interestOption} | Notes: ${form.message}`,
        sourcePage: 'Doctors & Healthcare Professionals',
      });
      if (!res?.success) throw new Error(res?.error || 'Failed to save enquiry.');
      setSubmitted(true);
      setForm({
        fullName: '',
        specialty: '',
        mobile: '',
        email: '',
        location: '',
        interestOption: DOCTOR_OPTIONS[0],
        message: '',
      });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit enquiry.');
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <>
      <PageSEO
        title="Doctors & Healthcare Professionals | Practice, Partnerships & Opportunities | MAMI"
        description="Are you a doctor looking to establish a new practice, join a healthcare institution, or explore medical business opportunities? Connect with MAMI."
      />

      <PageHero
        badge="Specialist Doctors • Super Specialists • Consultants"
        title="DOCTORS & HEALTHCARE PROFESSIONALS"
        subtitle="Are you a doctor looking to establish a new practice, join a healthcare institution, or explore medical business opportunities? Connect with MAMI."
        breadcrumbs={[{ label: 'Doctors & Healthcare Professionals' }]}
      >
        <button
          type="button"
          onClick={() => document.getElementById('doctor-connect-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Stethoscope className="w-4 h-4" />
          <span>Connect With MAMI</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Selectable Doctor Pathways */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0B3566]">
              Choose Your Medical Pathway
            </h2>
            <p className="text-sm text-[#60758A]">
              Dedicated consultancy pathways for Specialist Doctors, Super Specialists, Physicians, Surgeons, and Medical Consultants.
            </p>
            <div className="space-y-3 pt-2">
              {DOCTOR_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, interestOption: opt }));
                    document.getElementById('doctor-connect-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    form.interestOption === opt
                      ? 'bg-[#EAFBFD] border-[#0799A8] text-[#0B3566]'
                      : 'bg-white border-[#CFEFF3] text-[#173B63] hover:border-[#0799A8]/50'
                  }`}
                >
                  <span className="text-sm font-bold">{opt}</span>
                  <ArrowRight className="w-4 h-4 text-[#0799A8] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Dedicated Doctor Enquiry Form */}
          <div id="doctor-connect-form" className="lg:col-span-7 card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3566] mb-1">
              Connect With MAMI
            </h2>
            <p className="text-xs sm:text-sm text-[#60758A] mb-6">
              Submit your professional details and select your preferred medical career or business pathway.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-extrabold text-[#0B3566]">Request Received</h3>
                <p className="text-sm text-[#173B63]/85 max-w-md mx-auto">
                  Thank you, Doctor! Your enquiry has been saved for our advisory team to connect with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-xs cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {submitError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Dr. Ramesh Kumar"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Specialty / Qualification *
                    </label>
                    <input
                      type="text"
                      value={form.specialty}
                      onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                      placeholder="e.g. MD General Medicine / MS Ortho"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.specialty && <p className="text-xs text-rose-600 mt-1">{errors.specialty}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 / +971"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="doctor@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Current / Target Location</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="India / Dubai / UAE"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Selected Pathway *</label>
                  <select
                    value={form.interestOption}
                    onChange={(e) => setForm({ ...form, interestOption: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white focus:outline-none focus:border-[#0799A8]"
                  >
                    {DOCTOR_OPTIONS.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Additional Details</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your clinical experience, hospital/clinic vision, or partnership goals..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Connect With MAMI'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
