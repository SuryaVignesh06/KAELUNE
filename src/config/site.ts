/**
 * Central site configuration populated by owner inputs prior to launch.
 * Leave values empty until confirmed; UI omits dependent sentences cleanly
 * and forms refuse to show a success message without a live FORM_ENDPOINT.
 */
export const SITE_CONFIG = {
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() ?? '',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'example@gmail.com',
  legalName: (import.meta.env.VITE_LEGAL_NAME as string | undefined)?.trim() ?? '',
  registeredAddress: (import.meta.env.VITE_REGISTERED_ADDRESS as string | undefined)?.trim() ?? '',
  governingLaw: (import.meta.env.VITE_GOVERNING_LAW as string | undefined)?.trim() ?? '',
  dataRetention: (import.meta.env.VITE_DATA_RETENTION as string | undefined)?.trim() ?? '',
  formProvider: (import.meta.env.VITE_FORM_PROVIDER as string | undefined)?.trim() ?? '',
  platform: (import.meta.env.VITE_PLATFORM as string | undefined)?.trim() ?? '',
  effectiveDate: (import.meta.env.VITE_EFFECTIVE_DATE as string | undefined)?.trim() ?? '',
  linkedinUrl: (import.meta.env.VITE_LINKEDIN_URL as string | undefined)?.trim() ?? '',
  githubUrl: (import.meta.env.VITE_GITHUB_URL as string | undefined)?.trim() ?? '',
  siteUrl: ((import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ?? 'https://kaelune.com').replace(/\/+$/, ''),
};

export interface SubmissionResult {
  ok: boolean;
}

export async function submitToFormEndpoint(
  payload: Record<string, string>
): Promise<SubmissionResult> {
  if (!SITE_CONFIG.formEndpoint) {
    return { ok: false };
  }

  try {
    const response = await fetch(SITE_CONFIG.formEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
