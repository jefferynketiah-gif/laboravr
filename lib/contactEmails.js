// Escape anything typed by the person who submitted the form before it goes into an HTML email.
export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// The logo is served from the site itself. Email clients load it from this address.
const LOGO_URL = 'https://www.laboravr.com/icon-192.png';

// The automatic reply to the person who submitted the form.
export function confirmationEmail({ name, university, department }) {
  const firstName = String(name).trim().split(/\s+/)[0] || 'there';
  const first = escapeHtml(firstName);
  const inst = escapeHtml(university);
  const dept = escapeHtml(department);
  // Parents and students may leave the school blank.
  const topic =
    department === 'All three sciences' ? 'the science practicals'
      : department === 'Other' || !department ? ''
        : `the ${String(department).toLowerCase()} practicals`;
  const aboutText = university ? `for ${department} at ${university}` : topic ? `about ${topic}` : '';
  const aboutHtml = university
    ? `for <span style="color:#0F172A">${dept}</span> at <span style="color:#0F172A">${inst}</span>`
    : topic ? `about <span style="color:#0F172A">${escapeHtml(topic)}</span>` : '';

  const text =
`Hi ${firstName},

Thank you for getting in touch about LaboraVR. We have received your enquiry${aboutText ? ` ${aboutText}` : ''}.

Someone from the LaboraVR team will contact you directly. This email address is not monitored, so please do not reply to it.

LaboraVR
Virtual science labs for schools, students and families.`;

  const html = `
  <div style="margin:0;padding:32px 16px;background:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F172A">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto">
      <tr><td style="padding-bottom:24px">
        <img src="${LOGO_URL}" width="48" height="48" alt="LaboraVR" style="display:block;border:0;border-radius:12px">
      </td></tr>
      <tr><td style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:32px">
        <p style="margin:0 0 20px;font-family:monospace;font-size:11px;letter-spacing:0.2em;color:#2563EB">THANK YOU FOR YOUR ENQUIRY</p>
        <p style="margin:0 0 16px;font-size:16px;line-height:1.6">Hi ${first},</p>
        <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#475569">
          Thank you for getting in touch about LaboraVR. We have received your enquiry${aboutHtml ? ` ${aboutHtml}` : ''}.
        </p>
        <p style="margin:0;font-size:16px;line-height:1.6;color:#475569">
          Someone from the LaboraVR team will contact you directly. This email address is not monitored, so please do not reply to it.
        </p>
      </td></tr>
      <tr><td style="padding-top:20px;font-size:12px;line-height:1.6;color:#64748B">
        LaboraVR · Virtual science labs for schools, students and families.
      </td></tr>
    </table>
  </div>`;

  return {
    subject: 'Thanks for your LaboraVR enquiry',
    text,
    html,
  };
}
