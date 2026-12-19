const INDUSTRY_BACKEND_MAP = {
  'E-Commerce & Retail': 'Retail & E-commerce',
  'Retail & E-commerce': 'Retail & E-commerce',
  'Healthcare & Clinics': 'Healthcare',
  Healthcare: 'Healthcare',
  'Real Estate': 'Real Estate',
  'Education & EdTech': 'Education',
  Education: 'Education',
  'Finance & Insurance': 'Finance & Insurance',
  'Travel & Hospitality': 'Travel & Hospitality',
  'SaaS & Technology': 'Technology',
  Technology: 'Technology',
  Automotive: 'Automotive',
  'Food & Beverage': 'Food & Beverage',
  'Marketing Agency': 'Other',
  'Logistics & Supply Chain': 'Other',
  Other: 'Other',
};

export function getLandingApiBaseUrl() {
  const raw =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL
      ? String(import.meta.env.VITE_API_BASE_URL)
      : '';
  const normalized = raw.trim().replace(/\/+$/, '');
  if (!normalized) {
    throw new Error(
      'Backend API URL is not configured. Set VITE_API_BASE_URL in your environment.'
    );
  }
  return normalized;
}

function splitFullName(fullName = '') {
  const parts = String(fullName).trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' '),
  };
}

function mapIndustryForBackend(industry = '') {
  const trimmed = String(industry).trim();
  if (!trimmed) return undefined;
  return INDUSTRY_BACKEND_MAP[trimmed] || 'Other';
}

function buildStructuredNotes(data, mappedIndustry) {
  const meta = [];
  if (data.whatsappNumber?.trim()) {
    meta.push(`WhatsApp: ${data.whatsappNumber.trim()}`);
  }
  if (data.interestedIn?.trim()) {
    meta.push(`Interested In: ${data.interestedIn.trim()}`);
  }
  if (data.monthlyMessageVolume?.trim()) {
    meta.push(`Monthly Volume: ${data.monthlyMessageVolume.trim()}`);
  }
  if (data.preferredPlan?.trim()) {
    meta.push(`Preferred Plan: ${data.preferredPlan.trim()}`);
  }
  if (data.industry?.trim() && mappedIndustry === 'Other' && data.industry.trim() !== 'Other') {
    meta.push(`Industry Detail: ${data.industry.trim()}`);
  }

  const parts = [];
  if (data.additionalRequirements?.trim()) {
    parts.push(data.additionalRequirements.trim());
  }
  if (meta.length > 0) {
    parts.push(`[Website Enquiry] ${meta.join(' | ')}`);
  }
  return parts.join('\n\n');
}

function extractBackendError(payload, fallbackMessage) {
  if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
    const first = payload.errors[0];
    if (typeof first === 'string' && first.trim()) return first.trim();
    if (first && typeof first === 'object') {
      const msg = first.message || first.msg;
      if (typeof msg === 'string' && msg.trim()) return msg.trim();
    }
  }
  if (typeof payload?.message === 'string' && payload.message.trim()) {
    return payload.message.trim();
  }
  return fallbackMessage;
}

/**
 * Submits a website enquiry to the backend lead intake API (POST /api/admin/leads).
 */
export async function submitWebsiteEnquiry(formData) {
  const baseUrl = getLandingApiBaseUrl();
  const { firstName, lastName } = splitFullName(formData.fullName);
  const mappedIndustry = mapIndustryForBackend(formData.industry);

  const requestBody = {
    businessName: String(formData.businessName || '').trim(),
    industry: mappedIndustry,
    website: String(formData.website || '').trim(),
    address: String(formData.address || '').trim(),
    businessEmail: String(formData.businessEmail || '').trim(),
    businessMobileNumber: String(formData.businessMobileNumber || '').trim(),
    city: String(formData.city || '').trim(),
    state: String(formData.state || '').trim(),
    country: String(formData.country || '').trim(),
    firstName,
    lastName,
    email: String(formData.email || '').trim(),
    mobileNumber: String(formData.mobileNumber || '').trim(),
    whatsappNumber: String(formData.whatsappNumber || '').trim(),
    contactPersonName: String(formData.contactPersonName || '').trim(),
    contactEmail: String(formData.contactEmail || '').trim(),
    notes: buildStructuredNotes(formData, mappedIndustry),
    leadSource: 'Website',
  };

  let response;
  try {
    response = await fetch(`${baseUrl}/api/admin/leads`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });
  } catch {
    throw new Error(
      'Unable to reach the server right now. Please check your connection and try again.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.isSuccess === false) {
    throw new Error(
      extractBackendError(
        payload,
        `Unable to submit enquiry (HTTP ${response.status}). Please try again.`
      )
    );
  }

  const savedLead = payload?.data?.lead || payload?.data || {};
  const leadId = savedLead.leadId || savedLead._id || savedLead.id || '';

  return {
    message: payload?.message || 'Your enquiry has been submitted successfully.',
    leadId,
    lead: savedLead,
  };
}
