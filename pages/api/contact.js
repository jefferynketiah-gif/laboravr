import { supabase } from '../../lib/supabase';
import { confirmationEmail, escapeHtml } from '../../lib/contactEmails';
import { sendViaResend } from '../../lib/resend';
import nodemailer from 'nodemailer';

// Who is getting in touch. Keep in step with ROLES in pages/contact.jsx.
const ROLES = ['School or teacher', 'Parent or guardian', 'Student', 'Other'];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, department, curriculum, message } = req.body;
  const role = ROLES.includes(req.body.role) ? req.body.role : 'School or teacher';
  const school = String(req.body.university || '').trim();

  // Basic validation. Only a school or teacher has to name an institution; parents and students may leave it blank.
  if (!name || !email || !department || !curriculum || (role === 'School or teacher' && !school)) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const university = school || 'Not given';

  // 1. Save to Supabase. The role and curriculum go in the first lines of `message` (no new columns needed).
  const { error: dbError } = await supabase
    .from('contact_submissions')
    .insert([{ name, email, university, department, message: `I am: ${role}
Curriculum: ${curriculum}

${message || ''}`.trim() }]);

  if (dbError) {
    console.error('Supabase insert error:', dbError);
    return res.status(500).json({ error: 'Failed to save submission' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.NOTIFY_EMAIL_USER,
      pass: process.env.NOTIFY_EMAIL_PASS, // Gmail App Password
    },
  });

  // 2. Notify yourself. Every value the visitor typed is escaped before it goes into the HTML.
  try {
    await transporter.sendMail({
      from: `"LaboraVR Contact" <${process.env.NOTIFY_EMAIL_USER}>`,
      to: process.env.NOTIFY_EMAIL_USER,
      replyTo: email,
      subject: `New pilot enquiry from ${name} — ${role}${school ? `, ${school}` : ''}`,
      html: `
        <div style="font-family:monospace;background:#0A0B10;color:#E8E9F0;padding:32px;border-radius:12px;max-width:520px">
          <p style="color:#7C5CFF;font-size:11px;letter-spacing:0.2em;margin:0 0 24px">LABORAVR — NEW CONTACT SUBMISSION</p>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="color:#6B6F80;padding:10px 0;border-bottom:1px solid #1F2230;width:120px">I AM</td><td style="padding:10px 0;border-bottom:1px solid #1F2230">${escapeHtml(role)}</td></tr>
            <tr><td style="color:#6B6F80;padding:10px 0;border-bottom:1px solid #1F2230;width:120px">NAME</td><td style="padding:10px 0;border-bottom:1px solid #1F2230">${escapeHtml(name)}</td></tr>
            <tr><td style="color:#6B6F80;padding:10px 0;border-bottom:1px solid #1F2230">EMAIL</td><td style="padding:10px 0;border-bottom:1px solid #1F2230"><a href="mailto:${escapeHtml(email)}" style="color:#7C5CFF">${escapeHtml(email)}</a></td></tr>
            <tr><td style="color:#6B6F80;padding:10px 0;border-bottom:1px solid #1F2230">INSTITUTION</td><td style="padding:10px 0;border-bottom:1px solid #1F2230">${escapeHtml(university)}</td></tr>
            <tr><td style="color:#6B6F80;padding:10px 0;border-bottom:1px solid #1F2230">CURRICULUM</td><td style="padding:10px 0;border-bottom:1px solid #1F2230">${escapeHtml(curriculum)}</td></tr>
            <tr><td style="color:#6B6F80;padding:10px 0;border-bottom:1px solid #1F2230">DEPARTMENT</td><td style="padding:10px 0;border-bottom:1px solid #1F2230">${escapeHtml(department)}</td></tr>
            <tr><td style="color:#6B6F80;padding:10px 0" valign="top">MESSAGE</td><td style="padding:10px 0">${message ? escapeHtml(message) : '<em style="color:#6B6F80">No message</em>'}</td></tr>
          </table>
          <p style="margin-top:32px"><a href="https://supabase.com/dashboard" style="color:#7C5CFF;font-size:11px;letter-spacing:0.15em">VIEW IN SUPABASE DASHBOARD</a></p>
        </div>
      `,
    });
  } catch (emailError) {
    // Don't fail the whole request if email fails — data is already saved
    console.error('Notification email error:', emailError.message);
  }

  // 3. Automatic confirmation to the person who submitted, through Resend. It is a no-reply message:
  // there is no Reply-To, so anything they send back goes nowhere and you contact them yourself.
  try {
    await sendViaResend({
      from: 'LaboraVR <noreply@laboravr.com>',
      to: email,
      ...confirmationEmail({ name, university: school, department }),
    });
  } catch (replyError) {
    console.error('Confirmation email error:', replyError.message);
  }

  return res.status(200).json({ success: true });
}
