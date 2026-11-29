import { supabase } from '../lib/supabase';

function generateRef(prefix) {
  const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${dateStamp}-${rand}`;
}

export async function submitCareerApplication(payload) {
  const ref = generateRef('MAMI-APP');
  const now = new Date().toISOString();

  const dbRecord = {
    application_ref: ref,
    job_id: payload.jobId || null,
    applied_job: payload.appliedJob || 'General Healthcare Career Application',
    full_name: (payload.fullName || '').trim(),
    mobile: (payload.mobile || '').trim(),
    email: (payload.email || '').trim(),
    city: (payload.city || '').trim(),
    profession: payload.profession || '',
    job_type: payload.jobType || 'Full-Time',
    experience: payload.experience || '',
    preferred_location: payload.preferredLocation || '',
    qualification: (payload.qualification || '').trim(),
    current_organization: (payload.currentOrganization || '').trim(),
    resume_filename: payload.resumeFilename || null,
    resume_mime_type: payload.resumeMimeType || null,
    resume_size_bytes: payload.resumeSizeBytes ? Number(payload.resumeSizeBytes) : null,
    message: (payload.message || '').trim(),
    status: 'New',
    created_at: now,
  };

  try {
    // 1. Direct insert to Supabase client — ensures instant visibility in Admin ApplicationsManager
    const { data, error } = await supabase
      .from('career_applications')
      .insert([dbRecord])
      .select();

    if (error) {
      console.warn('Supabase direct insert warning, attempting REST fallback:', error);
      // REST fallback
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://abufyigzfbjsfsthscmk.supabase.co';
      const supabaseAnon = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFidWZ5aWd6ZmJqc2ZzdGhzY21rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0ODA1NTcsImV4cCI6MjExMDA1NjU1N30.4TwnBKvhaLlymXJdx_zwR0GzXeJqlIckPhuY7Emt08Y';
      const restRes = await fetch(`${supabaseUrl}/rest/v1/career_applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnon,
          Authorization: `Bearer ${supabaseAnon}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(dbRecord),
      });
      if (!restRes.ok) {
        throw new Error('Could not save application to database.');
      }
    }

    // 2. Optional serverless endpoint trigger for notification emails/webhooks
    const apiBase = import.meta.env.VITE_API_BASE_URL || '';
    fetch(`${apiBase}/api/career-apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});

    return {
      ok: true,
      applicationId: ref,
      status: 'New',
      appliedJob: dbRecord.applied_job,
      submittedAt: now,
    };
  } catch (err) {
    console.error('Job application error:', err);
    throw new Error(err.message || 'Unable to submit application right now.');
  }
}

export async function submitCollaborationRequirement(payload) {
  const ref = generateRef('MAMI-REQ');
  const now = new Date().toISOString();

  const dbRecord = {
    requirement_ref: ref,
    organization_name: (payload.organizationName || '').trim(),
    contact_person: (payload.contactPerson || '').trim(),
    designation: payload.designation || '',
    email: (payload.email || '').trim(),
    mobile: (payload.mobile || '').trim(),
    location: (payload.location || '').trim(),
    organization_type: payload.organizationType || '',
    people_required: payload.peopleRequired ? Number(payload.peopleRequired) : 1,
    employee_types: payload.employeeTypes || '',
    job_position: (payload.jobPosition || '').trim(),
    qualification: (payload.qualification || '').trim(),
    experience: payload.experience || '',
    preferred_location: payload.preferredLocation || '',
    joining_timeline: payload.joiningTimeline || '',
    additional_requirements: (payload.additionalRequirements || '').trim(),
    status: 'New',
    created_at: now,
  };

  try {
    const { data, error } = await supabase
      .from('collaboration_requirements')
      .insert([dbRecord])
      .select();

    if (error) {
      console.warn('Supabase direct insert warning, attempting REST fallback:', error);
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://abufyigzfbjsfsthscmk.supabase.co';
      const supabaseAnon = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFidWZ5aWd6ZmJqc2ZzdGhzY21rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0ODA1NTcsImV4cCI6MjExMDA1NjU1N30.4TwnBKvhaLlymXJdx_zwR0GzXeJqlIckPhuY7Emt08Y';
      const restRes = await fetch(`${supabaseUrl}/rest/v1/collaboration_requirements`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnon,
          Authorization: `Bearer ${supabaseAnon}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(dbRecord),
      });
      if (!restRes.ok) {
        throw new Error('Could not save collaboration requirement to database.');
      }
    }

    const apiBase = import.meta.env.VITE_API_BASE_URL || '';
    fetch(`${apiBase}/api/collaborate-requirement`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});

    return {
      ok: true,
      requirementId: ref,
      status: 'New',
      submittedAt: now,
    };
  } catch (err) {
    console.error('Collaboration requirement error:', err);
    throw new Error(err.message || 'Unable to submit requirement right now.');
  }
}
