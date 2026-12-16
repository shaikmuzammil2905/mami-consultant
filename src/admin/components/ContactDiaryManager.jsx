import { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Mail,
  MessageCircle,
  CheckSquare,
  Square,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  AlertCircle,
  Send,
  History,
  RefreshCw,
  KeyRound,
  Save,
} from 'lucide-react';
import {
  listRecords,
  insertRecord,
  updateRecord,
  deleteRecord,
} from '../../lib/diariesStorage';
import { supabase } from '../../lib/supabase';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PAGE_SIZE = 10;

export default function ContactDiaryManager({
  diaryType, // 'job_seekers' | 'hospitals'
  tableName, // 'job_seekers_diary' | 'hospitals_diary'
  title,
  subtitle,
  addButtonLabel,
  nameField, // 'full_name' | 'hospital_name'
  nameLabel, // 'Full Name' | 'Hospital / Clinic Name'
  phoneField = 'whatsapp_number',
  phoneLabel, // 'WhatsApp / Mobile Number' | 'WhatsApp Number'
  emailField, // 'email' | 'hr_email'
  emailLabel, // 'Email Address' | 'HR Email Address'
}) {
  const [contacts, setContacts] = useState([]);
  const [campaignLogs, setCampaignLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // all | whatsapp | email
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const [bannerMsg, setBannerMsg] = useState({ type: '', text: '' });

  // Add / Edit Modal State
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    notes: '',
    consent_whatsapp: true,
  });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  // Bulk Messaging Modal State
  const [bulkMode, setBulkMode] = useState(null); // null | 'whatsapp' | 'email'
  const [sendScope, setSendScope] = useState('selected'); // 'selected' | 'all'
  const [emailSubject, setEmailSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [waTemplateName, setWaTemplateName] = useState('');
  const [sendingBulk, setSendingBulk] = useState(false);
  const [bulkResult, setBulkResult] = useState(null);
  const [waConfigured, setWaConfigured] = useState(null);
  const [showWaTokenForm, setShowWaTokenForm] = useState(false);
  const [waTokenInput, setWaTokenInput] = useState('');
  const [waPhoneIdInput, setWaPhoneIdInput] = useState('');
  const [savingWaConfig, setSavingWaConfig] = useState(false);

  const checkWaConfigStatus = async () => {
    try {
      const res = await fetch('/api/bulk-whatsapp');
      const data = await res.json();
      setWaConfigured(Boolean(data.configured));
    } catch {
      setWaConfigured(false);
    }
  };

  const handleSaveWaConfig = async () => {
    if (!waTokenInput.trim() || !waPhoneIdInput.trim()) {
      setBulkResult({
        ok: false,
        message: 'Please enter both WhatsApp API Token and Phone Number ID.',
      });
      return;
    }
    setSavingWaConfig(true);
    try {
      const { error } = await supabase.from('website_sections').upsert(
        [
          {
            section_id: 'whatsapp_api_config',
            title: 'WhatsApp Business API Config',
            is_visible: true,
            extra_data: {
              whatsapp_api_token: waTokenInput.trim(),
              whatsapp_phone_number_id: waPhoneIdInput.trim(),
            },
            updated_at: new Date().toISOString(),
          },
        ],
        { onConflict: 'section_id' }
      );
      if (error) throw new Error(error.message);
      setWaConfigured(true);
      setShowWaTokenForm(false);
      setBulkResult({
        ok: true,
        sentCount: 0,
        totalRecipients: 0,
        message: 'WhatsApp Token & Phone Number ID saved! You can now send bulk WhatsApp messages.',
      });
    } catch (err) {
      setBulkResult({ ok: false, message: 'Failed to save WhatsApp token: ' + err.message });
    } finally {
      setSavingWaConfig(false);
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [rows, allLogs] = await Promise.all([
        listRecords(tableName),
        listRecords('campaign_logs'),
      ]);
      setContacts(Array.isArray(rows) ? rows : []);
      setCampaignLogs(
        Array.isArray(allLogs)
          ? allLogs.filter((l) => l.diary_type === diaryType)
          : []
      );
    } catch (err) {
      setBannerMsg({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [tableName, diaryType]);

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contacts.filter((c) => {
      const nameVal = String(c[nameField] || '').toLowerCase();
      const phoneVal = String(c[phoneField] || '').toLowerCase();
      const emailVal = String(c[emailField] || '').toLowerCase();
      const matchesSearch =
        !q || nameVal.includes(q) || phoneVal.includes(q) || emailVal.includes(q);
      if (!matchesSearch) return false;
      if (filterMode === 'whatsapp') return c.consent_whatsapp !== false;
      if (filterMode === 'email') return EMAIL_RE.test(String(c[emailField] || ''));
      return true;
    });
  }, [contacts, search, filterMode, nameField, phoneField, emailField]);

  const totalPages = Math.max(1, Math.ceil(filteredContacts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedContacts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredContacts.slice(start, start + PAGE_SIZE);
  }, [filteredContacts, safePage]);

  const allFilteredSelected =
    filteredContacts.length > 0 &&
    filteredContacts.every((c) => selectedIds.includes(c.id));

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredContacts.map((c) => c.id));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      notes: '',
      consent_whatsapp: true,
    });
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (contact) => {
    setEditingId(contact.id);
    setFormData({
      name: contact[nameField] || '',
      phone: contact[phoneField] || '',
      email: contact[emailField] || '',
      notes: contact.notes || '',
      consent_whatsapp: contact.consent_whatsapp !== false,
    });
    setFormError('');
    setFormOpen(true);
  };

  const handleSaveContact = async (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim();
    const cleanEmail = formData.email.trim().toLowerCase();

    if (!cleanName) {
      setFormError(`${nameLabel} is required.`);
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setFormError(`Please enter a valid ${phoneLabel}.`);
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setFormError(`Please enter a valid ${emailLabel}.`);
      return;
    }

    const normalizedDigits = cleanPhone.replace(/\D/g, '');
    const duplicate = contacts.find(
      (c) =>
        c.id !== editingId &&
        String(c[phoneField] || '').replace(/\D/g, '') === normalizedDigits
    );
    if (duplicate) {
      setFormError('A contact with this WhatsApp number already exists in this diary.');
      return;
    }

    setSaving(true);
    setFormError('');
    const record = {
      [nameField]: cleanName,
      [phoneField]: cleanPhone,
      [emailField]: cleanEmail,
      notes: formData.notes.trim(),
      consent_whatsapp: formData.consent_whatsapp,
    };

    try {
      if (editingId) {
        await updateRecord(tableName, editingId, record);
        setBannerMsg({ type: 'success', text: 'Contact updated successfully!' });
      } else {
        await insertRecord(tableName, record);
        setBannerMsg({ type: 'success', text: 'Contact saved permanently to database!' });
      }
      setFormOpen(false);
      await loadData();
    } catch (err) {
      setFormError(err.message || 'Failed to save contact.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteContact = async (id) => {
    if (!confirm('Are you sure you want to delete this contact?')) return;
    try {
      await deleteRecord(tableName, id);
      setSelectedIds((prev) => prev.filter((item) => item !== id));
      setBannerMsg({ type: 'success', text: 'Contact deleted from diary.' });
      await loadData();
    } catch (err) {
      setBannerMsg({ type: 'error', text: err.message });
    }
  };

  const openBulkModal = (mode) => {
    setBulkMode(mode);
    setSendScope(selectedIds.length > 0 ? 'selected' : 'all');
    setBulkResult(null);
    setEmailSubject('');
    setMessageBody('');
    setWaTemplateName('');
    setShowWaTokenForm(false);
    if (mode === 'whatsapp') {
      checkWaConfigStatus();
    }
  };

  const targetRecipients = useMemo(() => {
    const base =
      sendScope === 'selected'
        ? contacts.filter((c) => selectedIds.includes(c.id))
        : filteredContacts;
    return base.map((c) => ({
      id: c.id,
      name: c[nameField],
      whatsappNumber: c[phoneField],
      email: c[emailField],
      consent_whatsapp: c.consent_whatsapp !== false,
    }));
  }, [sendScope, contacts, selectedIds, filteredContacts, nameField, phoneField, emailField]);

  const handleSendBulk = async (e) => {
    e.preventDefault();
    if (targetRecipients.length === 0) return;

    if (bulkMode === 'email' && !emailSubject.trim()) {
      setBulkResult({ ok: false, message: 'Email Subject is required.' });
      return;
    }
    if (!messageBody.trim() && !waTemplateName.trim()) {
      setBulkResult({ ok: false, message: 'Message body is required.' });
      return;
    }

    const confirmed = confirm(
      `Confirm sending this ${bulkMode === 'email' ? 'Bulk Email (BCC)' : 'WhatsApp Business Campaign'} to ${targetRecipients.length} recipient(s)?`
    );
    if (!confirmed) return;

    setSendingBulk(true);
    setBulkResult(null);

    try {
      const endpoint = bulkMode === 'email' ? '/api/bulk-email' : '/api/bulk-whatsapp';
      const payload =
        bulkMode === 'email'
          ? {
              diaryType,
              subject: emailSubject.trim(),
              message: messageBody.trim(),
              recipients: targetRecipients,
            }
          : {
              diaryType,
              message: messageBody.trim(),
              templateName: waTemplateName.trim(),
              recipients: targetRecipients,
            };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setBulkResult(data);

      await insertRecord('campaign_logs', {
        diary_type: diaryType,
        channel: bulkMode,
        subject: bulkMode === 'email' ? emailSubject.trim() : waTemplateName.trim() || 'WhatsApp Message',
        message_body: messageBody.trim(),
        recipient_count: targetRecipients.length,
        success_count: data.sentCount || 0,
        failed_count: data.failedCount ?? targetRecipients.length,
        status: data.ok ? 'Sent' : data.configured === false ? 'Not Configured' : 'Failed',
        details: data,
      }).catch(() => {});

      await loadData();
    } catch (err) {
      setBulkResult({ ok: false, message: err.message || 'Failed to execute bulk campaign.' });
    } finally {
      setSendingBulk(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-[#0B3566]">
            {title} ({contacts.length})
          </h2>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => openBulkModal('whatsapp')}
            disabled={contacts.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EB958] text-white text-xs font-bold shadow-xs disabled:opacity-50 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>
              Send WhatsApp Message
              {selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openBulkModal('email')}
            disabled={contacts.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B3566] hover:bg-[#07264B] text-white text-xs font-bold shadow-xs disabled:opacity-50 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>
              Send Email
              {selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0799A8] to-[#007C91] text-white text-xs font-bold shadow-md hover:shadow-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{addButtonLabel}</span>
          </button>
        </div>
      </div>

      {bannerMsg.text && (
        <div
          className={`px-4 py-3 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 ${
            bannerMsg.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          <span className="flex items-center gap-2">
            {bannerMsg.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{bannerMsg.text}</span>
          </span>
          <button
            type="button"
            onClick={() => setBannerMsg({ type: '', text: '' })}
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Search, Filter & Select All Bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2.5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={`Search by ${nameLabel}, WhatsApp, or email...`}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
            />
          </div>

          <select
            value={filterMode}
            onChange={(e) => {
              setFilterMode(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-xs font-semibold rounded-xl border border-gray-200 bg-white text-[#0B3566] focus:outline-none"
          >
            <option value="all">All Contacts ({contacts.length})</option>
            <option value="whatsapp">WhatsApp Consented</option>
            <option value="email">Valid Email</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleSelectAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAFBFD] text-[#0B3566] text-xs font-bold hover:bg-[#CFEFF3] cursor-pointer"
          >
            {allFilteredSelected ? (
              <CheckSquare className="w-4 h-4 text-[#0799A8]" />
            ) : (
              <Square className="w-4 h-4 text-[#0799A8]" />
            )}
            <span>
              {allFilteredSelected ? 'Deselect All' : `Select All (${filteredContacts.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={loadData}
            className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 cursor-pointer"
            title="Refresh List"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-gray-400">Loading contacts...</div>
        ) : paginatedContacts.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-500 space-y-2">
            <p className="font-bold text-[#0B3566]">No contacts found in this diary yet.</p>
            <p>Click &quot;{addButtonLabel}&quot; above to add your first contact.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-extrabold uppercase text-gray-500">
                  <th className="py-3 px-4 w-10">
                    <button
                      type="button"
                      onClick={toggleSelectAll}
                      className="cursor-pointer"
                      aria-label="Select All"
                    >
                      {allFilteredSelected ? (
                        <CheckSquare className="w-4 h-4 text-[#0799A8]" />
                      ) : (
                        <Square className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </th>
                  <th className="py-3 px-4">{nameLabel}</th>
                  <th className="py-3 px-4">{phoneLabel}</th>
                  <th className="py-3 px-4">{emailLabel}</th>
                  <th className="py-3 px-4">Consent</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {paginatedContacts.map((contact) => {
                  const isChecked = selectedIds.includes(contact.id);
                  return (
                    <tr
                      key={contact.id}
                      className={`hover:bg-[#F8FCFD] transition-colors ${
                        isChecked ? 'bg-[#EAFBFD]/40' : ''
                      }`}
                    >
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => toggleSelectOne(contact.id)}
                          className="cursor-pointer"
                          aria-label={`Select ${contact[nameField]}`}
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-[#0799A8]" />
                          ) : (
                            <Square className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-bold text-[#0B3566]">{contact[nameField]}</p>
                        {contact.notes && (
                          <p className="text-[11px] text-gray-500 truncate max-w-[220px]">
                            {contact.notes}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-4 font-semibold text-gray-800">
                        {contact[phoneField]}
                      </td>
                      <td className="py-3 px-4 text-[#0799A8] font-medium">
                        {contact[emailField]}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            contact.consent_whatsapp !== false
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {contact.consent_whatsapp !== false ? 'Opted In' : 'No WhatsApp'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(contact)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EAFBFD] text-[#0B3566] hover:bg-[#0799A8] hover:text-white text-[11px] font-bold cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteContact(contact.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[11px] font-bold cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
            <span>
              Page {safePage} of {totalPages} • Showing {paginatedContacts.length} of{' '}
              {filteredContacts.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bulk Campaign History */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#0799A8]" />
          <h3 className="text-sm font-black text-[#0B3566]">
            Email &amp; WhatsApp Campaign History ({campaignLogs.length})
          </h3>
        </div>
        {campaignLogs.length === 0 ? (
          <p className="text-xs text-gray-400">No bulk campaigns sent from this diary yet.</p>
        ) : (
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {campaignLogs.slice(0, 12).map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="inline-block uppercase text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#EAFBFD] text-[#0799A8] mr-2">
                    {log.channel}
                  </span>
                  <span className="font-bold text-[#0B3566]">
                    {log.subject || 'Message Campaign'}
                  </span>
                  <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                    {log.message_body}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      log.status === 'Sent'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {log.status} • {log.success_count}/{log.recipient_count}
                  </span>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {log.created_at ? new Date(log.created_at).toLocaleString() : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Contact Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setFormOpen(false)}
        >
          <form
            onSubmit={handleSaveContact}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-[#0B3566]">
                {editingId ? 'Edit Contact' : addButtonLabel}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                {nameLabel} *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                {phoneLabel} * (with country code, e.g., +919876543210)
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                {emailLabel} *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Notes (Optional)
              </label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-[#0B3566] cursor-pointer">
              <input
                type="checkbox"
                checked={formData.consent_whatsapp}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, consent_whatsapp: e.target.checked }))
                }
                className="rounded border-gray-300 text-[#0799A8]"
              />
              <span>Recipient consented to WhatsApp Business updates</span>
            </label>

            <div className="flex items-center justify-end gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-xs font-bold text-white bg-[#0799A8] hover:bg-[#007C91] rounded-xl shadow-xs disabled:opacity-50 cursor-pointer"
              >
                {saving ? 'Saving...' : 'Save Contact'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Bulk WhatsApp / Email Modal */}
      {bulkMode && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setBulkMode(null)}
        >
          <form
            onSubmit={handleSendBulk}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="text-base font-black text-[#0B3566]">
                  {bulkMode === 'email'
                    ? 'Bulk Email Campaign (BCC Privacy)'
                    : 'WhatsApp Business Bulk Message'}
                </h3>
                <p className="text-[11px] text-gray-500">
                  Target Recipients: <span className="font-bold text-[#0799A8]">{targetRecipients.length}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBulkMode(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSendScope('selected')}
                disabled={selectedIds.length === 0}
                className={`py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer disabled:opacity-40 ${
                  sendScope === 'selected'
                    ? 'bg-[#EAFBFD] border-[#0799A8] text-[#0B3566]'
                    : 'bg-white border-gray-200 text-gray-600'
                }`}
              >
                Selected Contacts ({selectedIds.length})
              </button>
              <button
                type="button"
                onClick={() => setSendScope('all')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                  sendScope === 'all'
                    ? 'bg-[#EAFBFD] border-[#0799A8] text-[#0B3566]'
                    : 'bg-white border-gray-200 text-gray-600'
                }`}
              >
                Send to All ({filteredContacts.length})
              </button>
            </div>

            {bulkMode === 'email' ? (
              <div>
                <label className="block text-xs font-bold text-[#0B3566] mb-1">
                  Email Subject *
                </label>
                <input
                  type="text"
                  required
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="e.g., New Nursing Opportunities in Dubai"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
                />
              </div>
            ) : (
              <div className="space-y-3">
                {/* WhatsApp Token Status & Configure Option */}
                <div className="p-3 rounded-2xl bg-[#F4FCFD] border border-[#CFEFF3] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <KeyRound className="w-4 h-4 text-[#0799A8] shrink-0" />
                      <span className="font-bold text-[#0B3566]">
                        WhatsApp API Token:{' '}
                        {waConfigured === null ? (
                          <span className="text-gray-400">Checking...</span>
                        ) : waConfigured ? (
                          <span className="text-emerald-600">Connected</span>
                        ) : (
                          <span className="text-amber-600">Not Configured</span>
                        )}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowWaTokenForm((v) => !v)}
                      className="px-2.5 py-1 rounded-lg bg-white border border-[#8AD7E0] text-[#0B3566] text-[11px] font-bold hover:bg-[#EAFBFD] cursor-pointer"
                    >
                      {showWaTokenForm
                        ? 'Hide Token Form'
                        : waConfigured
                          ? 'Update Token'
                          : 'Configure WhatsApp Token'}
                    </button>
                  </div>

                  {showWaTokenForm && (
                    <div className="space-y-2.5 pt-2 border-t border-[#CFEFF3]">
                      <div>
                        <label className="block text-[11px] font-bold text-[#0B3566] mb-1">
                          WhatsApp Cloud API Token (WHATSAPP_API_TOKEN) *
                        </label>
                        <input
                          type="password"
                          value={waTokenInput}
                          onChange={(e) => setWaTokenInput(e.target.value)}
                          placeholder="EAAG..."
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#0B3566] mb-1">
                          WhatsApp Phone Number ID (WHATSAPP_PHONE_NUMBER_ID) *
                        </label>
                        <input
                          type="text"
                          value={waPhoneIdInput}
                          onChange={(e) => setWaPhoneIdInput(e.target.value)}
                          placeholder="e.g., 109876543210123"
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSaveWaConfig}
                        disabled={savingWaConfig}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B3566] text-white text-xs font-bold hover:bg-[#07264B] disabled:opacity-50 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{savingWaConfig ? 'Saving...' : 'Save & Connect Token'}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B3566] mb-1">
                    Approved WhatsApp Template Name (Optional for Business-initiated campaigns)
                  </label>
                  <input
                    type="text"
                    value={waTemplateName}
                    onChange={(e) => setWaTemplateName(e.target.value)}
                    placeholder="e.g., mami_job_alert"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Message Content *
              </label>
              <textarea
                rows={5}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Write your announcement or message here..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            {bulkMode === 'whatsapp' && targetRecipients.length > 0 && (
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-emerald-900">
                    Direct Send via WhatsApp App / Web (No API Token Needed)
                  </p>
                  <span className="text-[10px] font-bold text-emerald-700">
                    {targetRecipients.length} contact(s)
                  </span>
                </div>
                <div className="max-h-32 overflow-y-auto space-y-1.5 pr-1">
                  {targetRecipients.map((r) => {
                    const digits = String(r.whatsappNumber || '').replace(/\D/g, '');
                    const waLink = `https://wa.me/${digits}?text=${encodeURIComponent(
                      messageBody.trim() || 'Hello from MAMI Career Consultant'
                    )}`;
                    return (
                      <div
                        key={r.id || digits}
                        className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-emerald-100 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-[#0B3566] truncate">{r.name}</p>
                          <p className="text-[10px] text-gray-500">{r.whatsappNumber}</p>
                        </div>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#25D366] hover:bg-[#1EB958] text-white text-[11px] font-bold shrink-0"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>Send on WhatsApp</span>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {bulkResult && (
              <div
                className={`p-3 rounded-xl border text-xs space-y-1 ${
                  bulkResult.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}
              >
                <p className="font-bold">
                  {bulkResult.ok
                    ? bulkResult.totalRecipients > 0
                      ? `Success: Delivered to ${bulkResult.sentCount} of ${bulkResult.totalRecipients} recipient(s).`
                      : bulkResult.message || 'Saved successfully!'
                    : bulkResult.message ||
                      `Completed with ${bulkResult.sentCount || 0} sent and ${bulkResult.failedCount || 0} failed.`}
                </p>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setBulkMode(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={sendingBulk || targetRecipients.length === 0}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#0799A8] hover:bg-[#007C91] rounded-xl shadow-xs disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {sendingBulk
                    ? 'Sending...'
                    : `Send to ${targetRecipients.length} Recipient(s)`}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
