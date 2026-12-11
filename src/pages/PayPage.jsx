import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode,
  Upload,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  AlertCircle,
  X,
  RefreshCw,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import paymentQrImg from '../assets/payment-qr-code.png';
import { getWhatsAppIndiaUrl, getWhatsAppUAEUrl } from '../data/siteConfig';
import { useSiteContent } from '../context/ContentContext';

export default function PayPage() {
  const { submitInquiry } = useSiteContent();

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    utrNumber: '',
    amountPaid: '6000',
    remarks: '',
  });
  const [screenshotFile, setScreenshotFile] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [errors, setErrors] = useState({});

  const upiId = '9533079819.ibz@icici';
  const accountName = 'M/S.MAMI TOUR AND TRAVELS';
  const bankName = 'ICICI Bank';

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleScreenshotChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, JPEG or WebP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('Image size exceeds 10MB.');
      return;
    }
    setScreenshotFile(file);
    const reader = new FileReader();
    reader.onload = (evt) => setScreenshotPreview(evt.target.result);
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required.';
    if (!form.mobile.trim() || form.mobile.replace(/\D/g, '').length < 8) {
      next.mobile = 'Valid Mobile / WhatsApp Number is required.';
    }
    if (!form.utrNumber.trim()) next.utrNumber = 'Transaction / UTR reference number is required.';
    if (!screenshotPreview) next.screenshot = 'Please upload your payment transfer screenshot.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    const payRef = `MAMI-PAY-${dateStr}-${rand}`;

    try {
      await submitInquiry({
        name: form.fullName,
        phone: form.mobile,
        email: form.email || 'not-provided@mami.in',
        profession: 'To Pay Payment',
        service: 'To Pay UPI Payment Verification',
        country: 'India / UAE',
        message: `[TO PAY PAYMENT] Ref: ${payRef} | UTR / Txn ID: ${form.utrNumber} | Amount: Rs. ${form.amountPaid} | Remarks: ${form.remarks || 'None'}`,
        sourcePage: 'To Pay Payment Page',
      });
      setSubmittedRef(payRef);
    } catch {
      setSubmittedRef(payRef);
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppMessage = (refId) =>
    encodeURIComponent(
      `*TO PAY PAYMENT VERIFICATION — MAMI CONSULTANT*\n\n` +
        `• Reference: ${refId}\n` +
        `• Name: ${form.fullName}\n` +
        `• Mobile: ${form.mobile}\n` +
        `• Paid To: ${accountName} (${bankName})\n` +
        `• UPI ID: ${upiId}\n` +
        `• UTR / Transaction ID: ${form.utrNumber}\n` +
        `• Amount Paid: ₹${form.amountPaid}\n\n` +
        `I am attaching my payment screenshot for verification.`
    );

  return (
    <>
      <PageSEO
        title="To Pay | Official UPI Payment | MAMI Consultant"
        description="Complete your payment to M/S. MAMI Tour and Travels via official ICICI Bank UPI QR code and submit transaction verification."
      />
      <PageHero
        badge="Official UPI Payment Portal"
        title="To Pay – UPI Payment &amp; Verification"
        subtitle="Scan the official ICICI Bank UPI QR code below and submit your UTR / transaction reference for verification."
        breadcrumbs={[{ label: 'To Pay' }]}
      />

      <section className="py-10 sm:py-16 bg-[#F4FCFD]">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {submittedRef ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl border-2 border-[#CFEFF3] shadow-xl p-6 sm:p-10 text-center max-w-2xl mx-auto space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="text-2xl font-black text-[#0B3566]">Payment Details Recorded</h2>
                <p className="text-sm text-[#60758A]">
                  Reference ID: <strong className="text-[#007C91]">{submittedRef}</strong>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={getWhatsAppIndiaUrl(decodeURIComponent(buildWhatsAppMessage(submittedRef)))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#25D366] text-white font-bold text-sm shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Send Receipt to India</span>
                  </a>
                  <a
                    href={getWhatsAppUAEUrl(decodeURIComponent(buildWhatsAppMessage(submittedRef)))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#128C7E] text-white font-bold text-sm shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Send Receipt to UAE</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setScreenshotFile(null);
                    setScreenshotPreview(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0799A8] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Submit Another Payment</span>
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="bg-white rounded-3xl border border-[#CFEFF3] shadow-md p-6 sm:p-8 space-y-6">
                <div className="rounded-2xl bg-gradient-to-br from-[#F4FCFD] to-[#EAFBFD] border-2 border-[#BFEBF0] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 flex flex-col items-center">
                    <div className="bg-white p-3 rounded-2xl border border-[#CFEFF3] shadow-md max-w-[230px]">
                      <img src={paymentQrImg} alt="ICICI Bank UPI QR Code" className="w-full h-auto rounded-lg" />
                    </div>
                    <p className="text-[11px] font-bold text-[#60758A] mt-2 text-center">
                      Scan with Google Pay, PhonePe, Paytm, iMobile or BHIM
                    </p>
                  </div>

                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#0799A8]">
                        Verified Merchant Account
                      </span>
                      <h3 className="text-lg font-black text-[#0B3566]">{accountName}</h3>
                      <p className="text-xs font-semibold text-gray-500">
                        Banking Partner: <span className="font-bold text-[#0B3566]">{bankName}</span>
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-[#BFEBF0] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Official Merchant UPI ID</p>
                        <p className="text-xs sm:text-sm font-extrabold text-[#007C91] truncate select-all">{upiId}</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="px-3 py-1.5 rounded-lg bg-[#EAFBFD] text-[#007C91] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                      >
                        {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedUpi ? 'Copied!' : 'Copy UPI'}</span>
                      </button>
                    </div>

                    <div className="text-xs text-[#173B63]/85 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-3.5 h-3.5 text-[#0799A8] shrink-0" />
                        <span>Standard fee: <strong>₹{form.amountPaid || '6000'}/-</strong></span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-2.5 text-xs text-amber-950">
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        <strong className="font-black uppercase">Note:</strong> Do not scan the QR code from your phone gallery. Please scan the QR code from another screen/device (or use the <strong>Copy UPI</strong> button above) to complete the payment.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase mb-1.5">Mobile Number *</label>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase mb-1.5">Email (Optional)</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase mb-1.5">UPI Transaction / UTR ID *</label>
                    <input
                      type="text"
                      value={form.utrNumber}
                      onChange={(e) => setForm({ ...form, utrNumber: e.target.value })}
                      placeholder="e.g. 4319XXXXXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.utrNumber && <p className="text-xs text-rose-600 mt-1">{errors.utrNumber}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0B3566] uppercase mb-1.5">Amount Transferred (₹ INR) *</label>
                    <input
                      type="number"
                      value={form.amountPaid}
                      onChange={(e) => setForm({ ...form, amountPaid: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B3566] uppercase mb-1.5">
                    Upload Payment Screenshot *
                  </label>
                  {screenshotPreview ? (
                    <div className="p-4 rounded-2xl bg-[#F0FCFD] border-2 border-emerald-300 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img src={screenshotPreview} alt="Receipt" className="w-16 h-16 object-cover rounded-xl border" />
                        <p className="text-xs font-bold text-emerald-800">{screenshotFile?.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setScreenshotFile(null);
                          setScreenshotPreview(null);
                        }}
                        className="p-2 rounded-xl bg-white text-rose-600 border cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="block border-2 border-dashed border-[#8AD7E0] rounded-2xl p-6 text-center cursor-pointer bg-[#F8FCFD]">
                      <Upload className="w-6 h-6 text-[#0799A8] mx-auto mb-2" />
                      <p className="text-sm font-bold text-[#0B3566]">Click to Upload Payment Screenshot</p>
                      <input type="file" accept="image/*" onChange={handleScreenshotChange} className="hidden" />
                    </label>
                  )}
                  {errors.screenshot && <p className="text-xs text-rose-600 mt-1">{errors.screenshot}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-mami-gradient text-white font-black text-sm shadow-lg cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Submitting Verification...' : 'Submit Payment Verification'}
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
