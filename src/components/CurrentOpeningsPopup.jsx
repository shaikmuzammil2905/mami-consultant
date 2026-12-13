import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Plane,
  ShieldCheck,
  CheckCircle2,
  Clock,
  FileText,
  MessageCircle,
  Upload,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import { getWhatsAppIndiaUrl } from '../data/siteConfig';
import { supabase } from '../lib/supabase';
import { validateResumeFile, uploadResumeToStorage } from '../lib/resumeUpload';

export default function CurrentOpeningsPopup({ isOpen, onClose }) {
  const [showResumeForm, setShowResumeForm] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    licenseCategory: 'With DHA License',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState('');
  const [resumeUploadProgress, setResumeUploadProgress] = useState(0);
  const [resumeStatus, setResumeStatus] = useState('idle'); // idle | uploading | uploaded | error
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const submittingRef = useRef(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleResumeSelection = async (file) => {
    const validationError = validateResumeFile(file);
    if (validationError) {
      setErrors((prev) => ({ ...prev, resume: validationError }));
      setResumeStatus('error');
      return;
    }

    setErrors((prev) => ({ ...prev, resume: '' }));
    setResumeFile(file);
    setResumeStatus('uploading');
    setResumeUploadProgress(15);

    try {
      const uploadedUrl = await uploadResumeToStorage(file, (pct) => {
        setResumeUploadProgress(pct);
      });
      setResumeUrl(uploadedUrl);
      setResumeUploadProgress(100);
      setResumeStatus('uploaded');
    } catch (err) {
      setErrors((prev) => ({ ...prev, resume: err.message || 'Resume upload failed.' }));
      setResumeStatus('error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid Email Address.';
    }
    if (!resumeFile || resumeStatus !== 'uploaded' || !resumeUrl) {
      nextErrors.resume = 'Please upload your Resume (PDF, DOC, or DOCX).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError('');

    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    const regRef = `MAMI-OPEN-${dateStr}-${rand}`;

    try {
      const { error: dbErr } = await supabase.from('career_applications').insert([
        {
          application_ref: regRef,
          job_id: null,
          applied_job: `Current Openings for Nurses (${form.licenseCategory}) - ₹1,00,000/month`,
          full_name: form.fullName.trim(),
          mobile: form.mobile.trim() || 'Not provided',
          email: form.email.trim() || 'Not provided',
          city: 'Not specified',
          profession: 'Nurse',
          job_type: 'Full Time',
          qualification: form.licenseCategory,
          experience: 'Not specified',
          current_organization: 'N/A',
          preferred_location: 'Dubai / UAE',
          resume_filename: resumeFile.name,
          resume_storage_path: resumeUrl,
          message: `Quick Popup Resume Submission | License: ${form.licenseCategory} | Direct Employment Visa (Expected Process: 1 Month)`,
          status: 'New',
        },
      ]);

      if (dbErr) {
        throw new Error(dbErr.message || 'Could not save your application to the portal.');
      }

      // Trigger backend email notification (non-blocking)
      fetch('/api/admin-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'registration',
          name: form.fullName.trim(),
          phone: form.mobile.trim(),
          email: form.email.trim(),
          profession: 'Nurse',
          service: `Current Openings for Nurses (${form.licenseCategory})`,
          country: 'Dubai / UAE',
          applicationRef: regRef,
          resumeFilename: resumeFile.name,
          resumeUrl,
          message: `Quick Popup Resume Submission | License: ${form.licenseCategory}`,
          sourcePage: 'Current Openings Popup',
        }),
      }).catch(() => {});

      setSubmittedSuccess(true);
    } catch (err) {
      setSubmitError(err.message || 'Submission failed. Please try again.');
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0B3566]/60 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Current Openings for Nurses"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[490px] my-auto rounded-3xl bg-white border-2 border-[#BFEBF0] shadow-[0_28px_70px_-15px_rgba(11,53,102,0.45)] p-5 sm:p-7 space-y-4"
      >
        {/* Top-Right Close (X) Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Current Openings Popup"
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#EAFBFD] hover:bg-[#0799A8] text-[#0B3566] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedSuccess ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-[#0B3566]">
              Resume Submitted Successfully!
            </h3>
            <p className="text-sm text-[#4A607A] leading-relaxed">
              Your profile has been successfully uploaded to the portal and sent to the Admin Panel. Our team will contact you shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : showResumeForm ? (
          <form onSubmit={handleSubmit} className="space-y-3.5 pr-1">
            <div className="flex items-center gap-2 pr-8">
              <button
                type="button"
                onClick={() => setShowResumeForm(false)}
                className="p-1.5 rounded-lg bg-[#EAFBFD] text-[#0B3566] hover:bg-[#CFEFF3] cursor-pointer"
                title="Back to Openings"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0799A8]">
                  Direct Employment Visa • ₹1,00,000 / Month
                </p>
                <h3 className="text-lg font-black text-[#0B3566]">
                  Submit Your Resume
                </h3>
              </div>
            </div>

            {submitError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">Full Name *</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
              {errors.fullName && <p className="text-[11px] text-red-600 mt-0.5">{errors.fullName}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0B3566] mb-1">
                  Mobile / WhatsApp (Optional)
                </label>
                <input
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => setForm((p) => ({ ...p, mobile: e.target.value }))}
                  placeholder="Optional"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
                />
                {errors.mobile && <p className="text-[11px] text-red-600 mt-0.5">{errors.mobile}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B3566] mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="Optional"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
                />
                {errors.email && <p className="text-[11px] text-red-600 mt-0.5">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">Eligibility Category</label>
              <select
                value={form.licenseCategory}
                onChange={(e) => setForm((p) => ({ ...p, licenseCategory: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              >
                <option value="With DHA License">With DHA License</option>
                <option value="Without DHA License">Without DHA License</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Upload Your Resume (PDF / DOC / DOCX) *
              </label>
              <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 mb-1.5">
                Note: Please upload your resume without your personal email ID or phone number inside the document.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleResumeSelection(file);
                }}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full p-3.5 rounded-xl border-2 border-dashed border-[#8AD7E0] bg-[#F4FCFD] hover:bg-[#EAFBFD] transition-colors text-center space-y-1 cursor-pointer"
              >
                {resumeStatus === 'uploading' ? (
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0799A8]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Uploading... {resumeUploadProgress}%</span>
                  </div>
                ) : resumeStatus === 'uploaded' && resumeFile ? (
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="truncate max-w-[260px]">{resumeFile.name}</span>
                    <span className="underline text-[#0799A8]">(Replace)</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0B3566]">
                    <Upload className="w-4 h-4 text-[#0799A8]" />
                    <span>Click to Browse Resume (PDF, DOC, DOCX)</span>
                  </div>
                )}
              </button>
              {errors.resume && <p className="text-[11px] text-red-600 mt-0.5">{errors.resume}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting || resumeStatus === 'uploading'}
              className="w-full py-3 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Submitting Resume...' : 'Submit Resume & Forward Details'}
            </button>

            <div className="text-center">
              <Link
                to="/registration"
                onClick={onClose}
                className="text-xs font-bold text-[#0799A8] hover:underline"
              >
                Or open full Registration Page →
              </Link>
            </div>
          </form>
        ) : (
          <>
            <div className="space-y-1.5 pr-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBFD] border border-[#BFEBF0] text-[#007C91] text-[11px] font-extrabold uppercase tracking-wider">
                <Plane className="w-3.5 h-3.5" />
                <span>MAMI CONSULTANT BRINGS YOU</span>
              </span>
              <p className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#0799A8] pt-0.5">
                DIRECT EMPLOYMENT VISA
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-[#0B3566] leading-tight">
                CURRENT OPENINGS FOR NURSES
              </h2>
            </div>

            {/* Eligibility Categories */}
            <div className="space-y-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#4A607A]">
                Eligibility Categories
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F0FCFD] border border-[#8AD7E0]">
                  <ShieldCheck className="w-4 h-4 text-[#0799A8] shrink-0" />
                  <span className="text-xs sm:text-sm font-extrabold text-[#0B3566]">
                    With DHA License
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CFEFF3]">
                  <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0" />
                  <span className="text-xs sm:text-sm font-extrabold text-[#0B3566]">
                    Without DHA License
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Salary Highlight (Same for both categories, INR prominent, AED smaller underneath) */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0B3566] to-[#007C91] text-white p-4 sm:p-5 text-center shadow-md space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#8AD7E0]">
                Monthly Salary (Both Categories)
              </p>
              <p className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                ₹1,00,000 PER MONTH
              </p>
              <p className="text-xs sm:text-sm font-semibold text-white/85">
                Equivalent to approx. AED 4,000 / month
              </p>
            </div>

            {/* Processing Time */}
            <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[#0B3566] text-xs sm:text-sm font-extrabold">
              <Clock className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Expected Process: 1 Month</span>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowResumeForm(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-mami-gradient text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Register &amp; Upload Resume</span>
              </button>
              <a
                href={getWhatsAppIndiaUrl('Hello MAMI Consultant, I am interested in the Nurse Direct Employment Visa opening (₹1,00,000/month).')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
