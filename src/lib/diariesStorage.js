import { supabase } from './supabase';

// Isolated fallback keys in website_sections if dedicated SQL tables are not yet migrated
const SECTION_FALLBACK_KEYS = {
  job_seekers_diary: 'diary_job_seekers_store',
  hospitals_diary: 'diary_hospitals_clinics_store',
  client_meeting_gallery: 'client_meeting_gallery_store',
  campaign_logs: 'diary_campaign_logs_store',
};

function isMissingTableError(error) {
  if (!error) return false;
  const msg = String(error.message || '').toLowerCase();
  const code = String(error.code || '');
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('does not exist') ||
    msg.includes('could not find the table')
  );
}

async function readSectionStore(sectionId) {
  const { data, error } = await supabase
    .from('website_sections')
    .select('extra_data')
    .eq('section_id', sectionId)
    .maybeSingle();

  if (error || !data?.extra_data || !Array.isArray(data.extra_data.items)) {
    return [];
  }
  return data.extra_data.items;
}

async function writeSectionStore(sectionId, items) {
  const { error } = await supabase.from('website_sections').upsert(
    [
      {
        section_id: sectionId,
        title: sectionId,
        is_visible: true,
        extra_data: { items },
        updated_at: new Date().toISOString(),
      },
    ],
    { onConflict: 'section_id' }
  );
  if (error) {
    throw new Error(error.message || 'Failed to persist records to database.');
  }
}

export async function listRecords(tableName) {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('created_at', { ascending: false });

  if (!error && Array.isArray(data)) {
    return data;
  }

  if (isMissingTableError(error)) {
    return readSectionStore(SECTION_FALLBACK_KEYS[tableName]);
  }

  throw new Error(error?.message || `Failed to load ${tableName}`);
}

export async function insertRecord(tableName, record) {
  const payload = {
    ...record,
    created_at: record.created_at || new Date().toISOString(),
  };

  const { data, error } = await supabase.from(tableName).insert([payload]).select().single();
  if (!error && data) {
    return data;
  }

  if (isMissingTableError(error)) {
    const fallbackKey = SECTION_FALLBACK_KEYS[tableName];
    const current = await readSectionStore(fallbackKey);
    const created = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      ...payload,
      updated_at: new Date().toISOString(),
    };
    await writeSectionStore(fallbackKey, [created, ...current]);
    return created;
  }

  if (error?.code === '23505') {
    throw new Error('A contact with this WhatsApp number already exists in this diary.');
  }
  throw new Error(error?.message || `Failed to save record to ${tableName}`);
}

export async function updateRecord(tableName, id, updates) {
  const payload = { ...updates, updated_at: new Date().toISOString() };
  const { data, error } = await supabase
    .from(tableName)
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (!error && data) {
    return data;
  }

  if (isMissingTableError(error)) {
    const fallbackKey = SECTION_FALLBACK_KEYS[tableName];
    const current = await readSectionStore(fallbackKey);
    let updatedItem = null;
    const next = current.map((item) => {
      if (item.id === id) {
        updatedItem = { ...item, ...payload };
        return updatedItem;
      }
      return item;
    });
    await writeSectionStore(fallbackKey, next);
    return updatedItem;
  }

  if (error?.code === '23505') {
    throw new Error('Another contact already uses this WhatsApp number.');
  }
  throw new Error(error?.message || `Failed to update ${tableName}`);
}

export async function deleteRecord(tableName, id) {
  const { error } = await supabase.from(tableName).delete().eq('id', id);
  if (!error) return true;

  if (isMissingTableError(error)) {
    const fallbackKey = SECTION_FALLBACK_KEYS[tableName];
    const current = await readSectionStore(fallbackKey);
    await writeSectionStore(
      fallbackKey,
      current.filter((item) => item.id !== id)
    );
    return true;
  }

  throw new Error(error?.message || `Failed to delete from ${tableName}`);
}
