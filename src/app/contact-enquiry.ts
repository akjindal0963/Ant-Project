export interface ContactEnquiry {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/** The server names what the visitor should correct, such as a mistyped phone number. */
class EnquiryCorrection extends Error {}

/** Sends an enquiry to the Cloudflare Worker in `src/worker.ts`, which emails it to the business. */
export async function sendContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const response = await fetch('https://a1termiteandpestcontrol.com.au/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...enquiry, website: '' })
  });
  const result = await response.json() as { success?: boolean; message?: string; errors?: Record<string, string> };
  if (response.ok && result.success) return;
  const corrections = Object.values(result.errors ?? {});
  if (corrections.length) throw new EnquiryCorrection(corrections.join(' '));
  throw new Error(result.message || 'Submission failed');
}

/** What to tell the visitor when an enquiry did not go through. */
export function enquiryProblem(error: unknown): string {
  return error instanceof EnquiryCorrection
    ? error.message
    : 'Unable to submit your enquiry. Please try again, or call 0406 161 308.';
}
