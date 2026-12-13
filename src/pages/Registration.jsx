import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  CheckCircle2,
  FileText,
  ArrowRight,
  RefreshCw,
  UserCheck,
  Replace,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { useSiteContent } from '../context/ContentContext';
import { supabase } from '../lib/supabase';
import { validateResumeFile, uploadResumeToStorage } from '../lib/resumeUpload';

const PROFESSIONS = [
  'General Physician / MBBS Doctor',
  'Specialist / Consultant Doctor (MD / MS)',
  'Registered Nurse (B.Sc / Post B.Sc)',
  'General Nurse / GNM',
  'Physiotherapist (BPT / MPT)',
  'Clinical Pharmacist / Pharm.D',
  'Medical Lab Technologist (MLT)',
  'Radiographer / Imaging Technologist',
  'Dentist (BDS / MDS)',
  'Allied Healthcare Professional',
  'Other Healthcare Specialist',
];

const DESTINATIONS = [
  'UAE – Dubai (DHA Health Authority)',
  'UAE – Abu Dhabi (DOH / HAAD)',
  'UAE – Ministry of Health (MOH)',
  'Saudi Arabia (SCFHS / Mumaris+)',
  'Qatar (DHP / Prometric)',
  'Oman (OMSB / Prometric)',
  'United Kingdom (HCPC / NMC / NHS)',
  'Ireland (CORU / NMBI)',
  'Other GCC / European Country',
];

const PACKAGES = [
  'Healthcare Licensing & Eligibility Assessment (DHA/MOH/SCFHS/HCPC)',
  'Primary Source Verification (DataFlow PSV Support)',
  'Online Exam Coaching & Mock Test Series',
  'International Hospital Job Placement Assistance',
  'All-Inclusive Complete Package (Licensing + DataFlow + Exam + Job Placement)',
];

export default function Registration() {
  const { submitInquiry } = useSiteContent();

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    profession: PROFESSIONS[0],
    qualification: '',
    experienceYears: '2-5 Years',
    currentHospital: '',
    targetCountry: DESTINATIONS[0],
    packageSelected: PACKAGES[0],
    remarks: '',
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUploadProgress, setResumeUploadProgress] = useState(0);
  const [resumeUrl, setResumeUrl] = useState('');
  const [resumeStatus, setResumeStatus] = useState('idle'); // 'idle' | 'uploading' | 'uploaded' | 'error'
  const [dragActive, setDragActive] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);
  const fileInputRef = useRef(null);

  const processResumeSelection = async (file) => {
    const fileErr = validateResumeFile(file);
    if (fileErr) {
      setErrors((prev) => ({ ...prev, resume: fileErr }));
      setResumeStatus('error');
      return;
    }

    setErrors((prev) => ({ ...prev, resume: '' }));
    setResumeFile(file);
    setResumeStatus('uploading');
    setResumeUploadProgress(10);

    try {
      const result = await uploadResumeToStorage(file, (pct) => {
        setResumeUploadProgress(pct);
      });
      setResumeUrl(result.url);
      setResumeUploadProgress(100);
      setResumeStatus('uploaded');
    } catch (err) {
      setErrors((prev) => ({ ...prev, resume: err.message || 'Resume upload failed.' }));
      setResumeStatus('error');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processResumeSelection(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processResumeSelection(file);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!form.mobile.trim() || form.mobile.replace(/\D/g, '').length < 8) {
      nextErrors.mobile = 'Valid Mobile Number is required.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Valid Email Address is required.';
    }
    if (!form.qualification.trim()) {
      nextErrors.qualification = 'Highest Qualification is required.';
    }
    if (!resumeFile || resumeStatus !== 'uploaded' || !resumeUrl) {
      nextErrors.resume = 'Please upload your Resume (PDF, DOC, or DOCX).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const generateRegistrationRef = () => {
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `MAMI-REG-${dateStr}-${rand}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    if (!validate()) {
      window.scrollTo({ top: 320, behavior: 'smooth' });
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError('');
    const regRef = generateRegistrationRef();

    try {
      // 1. Save registration + resume to career_applications (Admin Applicant & Resume Management)
      const { error: dbErr } = await supabase.from('career_applications').insert([
        {
          application_ref: regRef,
          job_id: null,
          applied_job: `Candidate Registration: ${form.packageSelected}`,
          full_name: form.fullName.trim(),
          mobile: form.mobile.trim(),
          email: form.email.trim(),
          city: form.city.trim() || 'Not specified',
          profession: form.profession,
          job_type: 'Registration',
          experience: form.experienceYears,
          preferred_location: form.targetCountry,
          qualification: form.qualification.trim(),
          current_organization: form.currentHospital.trim(),
          resume_filename: resumeFile?.name || null,
          resume_mime_type: resumeFile?.type || null,
          resume_size_bytes: resumeFile?.size || null,
          resume_storage_path: resumeUrl,
          message: form.remarks.trim() || `Registered for ${form.packageSelected}`,
          status: 'New',
        },
      ]);

      if (dbErr) {
        throw new Error(dbErr.message || 'Could not save registration to database.');
      }

      // 2. Also log in contact_inquiries for complete admin visibility
      await submitInquiry({
        name: form.fullName,
        phone: form.mobile,
        email: form.email,
        profession: form.profession,
        service: form.packageSelected,
        country: form.targetCountry,
        message: `[CANDIDATE REGISTRATION] Ref: ${regRef} | Qualification: ${form.qualification} | Experience: ${form.experienceYears} | Resume: ${resumeFile?.name} | City: ${form.city || 'N/A'} | Remarks: ${form.remarks || 'None'}`,
        sourcePage: 'Registration Form',
      });

      // 3. Trigger backend email notification to ADMIN_NOTIFICATION_EMAIL
      fetch('/api/admin-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType: 'New Candidate Registration & Resume Upload',
          referenceId: regRef,
          name: form.fullName,
          phone: form.mobile,
          email: form.email,
          resumeFilename: resumeFile?.name || '',
          resumeUrl,
          details: `Profession: ${form.profession}\nQualification: ${form.qualification}\nExperience: ${form.experienceYears}\nTarget Destination: ${form.targetCountry}\nService: ${form.packageSelected}\nCity: ${form.city || 'N/A'}\nRemarks: ${form.remarks || 'None'}`,
        }),
      }).catch(() => {});

      setSubmittedRef(regRef);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit registration right now. Please try again.');
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <>
      <PageSEO
        title="Candidate Registration | MAMI Consultant"
        description="Complete your healthcare career registration and upload your resume with MAMI Consultant."
      />

      <PageHero
        badge="Step 1 • Candidate Registration"
        title="Candidate Registration Form"
        subtitle="Complete your personal, contact, and professional details and upload your resume below to submit your profile to MAMI Consultant."
        breadcrumbs={[{ label: 'Registration' }]}
      />

      <section className="py-10 sm:py-16 bg-[#F4FCFD]">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {submittedRef ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="bg-white rounded-3xl border-2 border-[#CFEFF3] shadow-xl p-6 sm:p-10 text-center max-w-2xl mx-auto space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-200">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-3">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAFBFD] text-[#007C91] text-xs font-black uppercase tracking-wider">
                    Reference ID: {submittedRef}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#0B3566]">
                    Registration Submitted
                  </h2>
                  <p className="text-sm sm:text-base text-[#173B63] font-semibold max-w-lg mx-auto leading-relaxed">
                    Your profile has been successfully uploaded to the portal. Your registration details have been submitted successfully.
                  </p>
                </div>

                {resumeFile && (
                  <div className="bg-[#F8FCFD] border border-[#CFEFF3] rounded-2xl p-4 inline-flex items-center gap-3 text-left">
                    <FileText className="w-5 h-5 text-[#0799A8] shrink-0" />
                    <div className="text-xs">
                      <p className="font-bold text-[#0B3566]">{resumeFile.name}</p>
                      <p className="text-emerald-700 font-semibold">Resume uploaded &amp; attached to your profile</p>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setResumeFile(null);
                      setResumeUrl('');
                      setResumeStatus('idle');
                      setResumeUploadProgress(0);
                      setForm({
                        fullName: '',
                        mobile: '',
                        email: '',
                        city: '',
                        profession: PROFESSIONS[0],
                        qualification: '',
                        experienceYears: '2-5 Years',
                        currentHospital: '',
                        targetCountry: DESTINATIONS[0],
                        packageSelected: PACKAGES[0],
                        remarks: '',
                      });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EAFBFD] text-[#007C91] font-bold text-xs cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Submit Another Registration</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-3xl border border-[#CFEFF3] shadow-md p-6 sm:p-8 space-y-8"
              >
                {/* Single Step 1 Header */}
                <div className="border-b border-[#EAFBFD] pb-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center font-black">
                    1
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-[#0B3566]">
                      Step 1: Personal, Contact, Professional Details &amp; Resume Upload
                    </h2>
                    <p className="text-xs text-[#60758A]">
                      Fill out your registration details and upload your CV / Resume in one simple step.
                    </p>
                  </div>
                </div>

                {submitError && (
                  <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {submitError}
                  </div>
                )}

                {/* Personal & Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Dr. / Nurse / Full Name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none transition-all ${
                        errors.fullName ? 'border-rose-500' : 'border-[#CFEFF3] focus:border-[#0799A8]'
                      }`}
                    />
                    {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Mobile / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 XXXXXXXXXX"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none transition-all ${
                        errors.mobile ? 'border-rose-500' : 'border-[#CFEFF3] focus:border-[#0799A8]'
                      }`}
                    />
                    {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="youremail@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none transition-all ${
                        errors.email ? 'border-rose-500' : 'border-[#CFEFF3] focus:border-[#0799A8]'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      City &amp; State / Country
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Hyderabad, Telangana, India"
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none focus:border-[#0799A8] transition-all"
                    />
                  </div>
                </div>

                {/* Professional Qualifications & Target */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Healthcare Profession *
                    </label>
                    <select
                      value={form.profession}
                      onChange={(e) => setForm({ ...form, profession: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none focus:border-[#0799A8]"
                    >
                      {PROFESSIONS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Highest Qualification / Degree *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.qualification}
                      onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                      placeholder="e.g. MBBS / B.Sc Nursing / BPT / MPT"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none transition-all ${
                        errors.qualification ? 'border-rose-500' : 'border-[#CFEFF3] focus:border-[#0799A8]'
                      }`}
                    />
                    {errors.qualification && <p className="text-xs text-rose-600 mt-1">{errors.qualification}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Total Clinical Experience
                    </label>
                    <select
                      value={form.experienceYears}
                      onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none focus:border-[#0799A8]"
                    >
                      <option value="Fresher / Intern">Fresher / Intern (&lt; 1 Year)</option>
                      <option value="1-2 Years">1 - 2 Years</option>
                      <option value="2-5 Years">2 - 5 Years (Eligible for GCC Exams)</option>
                      <option value="5-10 Years">5 - 10 Years</option>
                      <option value="10+ Years">10+ Years Senior Specialist</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Current Working Hospital / Clinic (Optional)
                    </label>
                    <input
                      type="text"
                      value={form.currentHospital}
                      onChange={(e) => setForm({ ...form, currentHospital: e.target.value })}
                      placeholder="e.g. Apollo Hospital, Yashoda, etc."
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none focus:border-[#0799A8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Preferred Target Country / Authority
                    </label>
                    <select
                      value={form.targetCountry}
                      onChange={(e) => setForm({ ...form, targetCountry: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none focus:border-[#0799A8]"
                    >
                      {DESTINATIONS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                      Service Required
                    </label>
                    <select
                      value={form.packageSelected}
                      onChange={(e) => setForm({ ...form, packageSelected: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none focus:border-[#0799A8]"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg} value={pkg}>{pkg}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Upload Your Resume Section */}
                <div className="space-y-3">
                  <label className="block text-sm font-black text-[#0B3566]">
                    Upload Your Resume *
                  </label>
                  <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2">
                    Note: Please upload your resume without your personal email address or phone number inside the document. All resumes are delivered directly to our HR inbox.
                  </p>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    className={`rounded-2xl border-2 border-dashed p-6 transition-all ${
                      dragActive
                        ? 'border-[#0799A8] bg-[#EAFBFD]'
                        : resumeStatus === 'uploaded'
                          ? 'border-emerald-300 bg-[#F0FCFD]'
                          : 'border-[#8AD7E0] bg-[#F8FCFD]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {resumeFile ? (
                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-xl bg-white border border-[#CFEFF3] text-[#0799A8] flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-extrabold text-[#0B3566] truncate">
                                {resumeFile.name}
                              </p>
                              <p className="text-xs font-semibold text-[#60758A]">
                                {(resumeFile.size / 1024).toFixed(0)} KB •{' '}
                                {resumeStatus === 'uploading' && 'Uploading resume...'}
                                {resumeStatus === 'uploaded' && (
                                  <span className="text-emerald-700">Uploaded successfully ✓</span>
                                )}
                                {resumeStatus === 'error' && (
                                  <span className="text-rose-600">Upload failed</span>
                                )}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#8AD7E0] text-[#007C91] text-xs font-bold hover:bg-[#EAFBFD] cursor-pointer shrink-0"
                          >
                            <Replace className="w-3.5 h-3.5" />
                            <span>Replace Resume</span>
                          </button>
                        </div>

                        {/* Upload Progress Bar */}
                        <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              resumeStatus === 'uploaded' ? 'bg-emerald-500' : 'bg-[#0799A8]'
                            }`}
                            style={{ width: `${resumeUploadProgress}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center space-y-2.5">
                        <div className="w-12 h-12 rounded-2xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
                          <Upload className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-bold text-[#0B3566]">
                          Drag and drop your resume here
                        </p>
                        <p className="text-xs text-[#60758A]">
                          Accepted formats: PDF, DOC, DOCX (Max 10MB)
                        </p>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EAFBFD] border border-[#8AD7E0] text-[#007C91] font-bold text-xs hover:bg-[#D5F4F8] cursor-pointer"
                        >
                          <span>Browse Files</span>
                        </button>
                      </div>
                    )}
                  </div>
                  {errors.resume && <p className="text-xs text-rose-600">{errors.resume}</p>}
                </div>

                {/* Remarks */}
                <div>
                  <label className="block text-xs font-bold text-[#0B3566] uppercase tracking-wider mb-1.5">
                    Additional Remarks / Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.remarks}
                    onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                    placeholder="Any specific licensing query, preferred destination, or schedule notes..."
                    className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm text-[#0B3566] bg-[#F8FAFC] focus:bg-white outline-none focus:border-[#0799A8]"
                  />
                </div>

                {/* Single Final Submit Button */}
                <button
                  type="submit"
                  disabled={submitting || resumeStatus === 'uploading'}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#0799A8] to-[#007C91] hover:from-[#007C91] hover:to-[#0B3566] text-white font-black text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
                >
                  <UserCheck className="w-5 h-5" />
                  <span>
                    {submitting ? 'Submitting Registration...' : 'Submit Registration & Forward Details'}
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
