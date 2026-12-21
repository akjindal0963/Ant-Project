export interface ContactEnquiry {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function sendContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const response = await fetch('https://a1termiteandpestcontrol.com.au/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...enquiry, website: '' })
  });
  const result = await response.json() as { success?: boolean; message?: string };
  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Submission failed');
  }
}
