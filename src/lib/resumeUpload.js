import { getCloudinaryConfig } from './cloudinary';

const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10MB

export function validateResumeFile(file) {
  if (!file) return 'Please upload your resume (PDF, DOC, or DOCX).';
  const lower = (file.name || '').toLowerCase();
  const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!validExt) {
    return 'Invalid file format. Please upload a PDF, DOC, or DOCX file.';
  }
  if (file.size > MAX_RESUME_BYTES) {
    return 'File size exceeds 10MB limit. Please choose a smaller resume file.';
  }
  return null;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error('Failed to read resume file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads resume to Cloudinary raw/auto storage with progress callback,
 * falling back to persistent base64 Data URL stored in Supabase DB if needed.
 */
export async function uploadResumeToStorage(file, onProgress = () => {}) {
  const { cloudName, uploadPreset, isConfigured } = getCloudinaryConfig();
  onProgress(15);

  if (isConfigured) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', uploadPreset);
      formData.append('folder', 'mami_resumes');

      const uploaded = await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`);
        xhr.upload.onprogress = (evt) => {
          if (evt.lengthComputable) {
            const pct = Math.min(95, Math.max(20, Math.round((evt.loaded / evt.total) * 90)));
            onProgress(pct);
          }
        };
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const data = JSON.parse(xhr.responseText);
              if (data.secure_url) {
                resolve({
                  url: data.secure_url,
                  provider: 'cloudinary',
                });
                return;
              }
            } catch {
              // fallback below
            }
          }
          reject(new Error('Cloudinary upload unavailable'));
        };
        xhr.onerror = () => reject(new Error('Network error during upload'));
        xhr.send(formData);
      });

      onProgress(100);
      return uploaded;
    } catch {
      // Fall back to persistent Data URL stored in Supabase career_applications.resume_storage_path
    }
  }

  onProgress(60);
  const dataUrl = await readFileAsDataUrl(file);
  onProgress(100);
  return {
    url: dataUrl,
    provider: 'database',
  };
}
