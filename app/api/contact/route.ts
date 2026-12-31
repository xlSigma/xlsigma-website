import { Resend } from 'resend';
import { checkBotId } from 'botid/server';
import type { NextRequest } from 'next/server';
import { escapeHtml } from '../../lib/escapeHtml';
import { singleLine } from '../../lib/singleLine';

// Known ?topic= values (see TOPICS in app/contact/page.tsx) and the prefix each adds to the email subject.
const TOPIC_SUBJECT_TAGS: Record<string, string> = {
  'private-ai':    'Private AI | ',
  'ai-assessment': 'AI Assessment | ',
};

type FlagReason = 'honeypot' | 'botid';

/** Vercel BotID, Basic level (must match instrumentation-client.ts). Fails open: an error is treated as not a bot. */
async function botIdFlagged(): Promise<boolean> {
  try {
    const verification = await checkBotId({ advancedOptions: { checkLevel: 'basic' } });
    return verification.isBot;
  } catch (err) {
    console.error('[contact/route] checkBotId failed, treating as not flagged:', err);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name    = (body.name    as string | undefined)?.trim() ?? '';
    const company = (body.company as string | undefined)?.trim() ?? '';
    const email   = (body.email   as string | undefined)?.trim() ?? '';
    const phone   = (body.phone   as string | undefined)?.trim() ?? '';
    const message = (body.message as string | undefined)?.trim() ?? '';
    // Only known topics tag the subject. Any other value is ignored and never echoed.
    const topic    = typeof body.topic === 'string' ? body.topic : '';
    const topicTag = Object.hasOwn(TOPIC_SUBJECT_TAGS, topic) ? TOPIC_SUBJECT_TAGS[topic] : '';
    // Honeypot: the "website" field is hidden from people, so any value means a bot filled it in.
    const website  = typeof body.website === 'string' ? body.website.trim() : '';

    if (!name || !email || !message) {
      return Response.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }

    // A submission flagged by both checks is dropped: no email, and the same 200 as a normal submission.
    // One flag alone may be a real person, so it is still emailed, tagged. Rule set after the
    // 2026-12-07 to 2026-12-21 trial. Log the reasons only, never field contents.
    const flags: FlagReason[] = [];
    if (website) flags.push('honeypot');
    if (await botIdFlagged()) flags.push('botid');
    if (flags.includes('honeypot') && flags.includes('botid')) {
      console.log('[contact/route] Submission dropped, flag reasons:', flags.join(', '));
      return Response.json({ success: true });
    }
    const flagTag = flags.length ? '[Suspected bot] ' : '';
    if (flags.length) {
      console.log('[contact/route] Suspected bot, flag reasons:', flags.join(', '));
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const from   = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev';
    const to     = process.env.CONTACT_NOTIFY_EMAIL ?? 'andresslack@xlsigma.com';

    console.log('[contact/route] Sending via Resend to:', to, '| from:', from, '| API key present:', !!process.env.RESEND_API_KEY);

    const result = await resend.emails.send({
      from,
      to,
      subject: `${flagTag}${topicTag}New Contact Form Submission | ${singleLine(name)}`,
      html: `
        <h2 style="font-family:sans-serif;color:#1B3F7A;margin-bottom:16px">
          New Contact Form Submission
        </h2>
        <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
          <tr>
            <td style="padding:6px 20px 6px 0;font-weight:600;color:#1B3F7A;white-space:nowrap;vertical-align:top">Name</td>
            <td style="padding:6px 0">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding:6px 20px 6px 0;font-weight:600;color:#1B3F7A;vertical-align:top">Company</td>
            <td style="padding:6px 0">${escapeHtml(company) || '-'}</td>
          </tr>
          <tr>
            <td style="padding:6px 20px 6px 0;font-weight:600;color:#1B3F7A;vertical-align:top">Email</td>
            <td style="padding:6px 0"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding:6px 20px 6px 0;font-weight:600;color:#1B3F7A;vertical-align:top">Phone</td>
            <td style="padding:6px 0">${escapeHtml(phone) || '-'}</td>
          </tr>
          <tr>
            <td style="padding:6px 20px 6px 0;font-weight:600;color:#1B3F7A;vertical-align:top">Message</td>
            <td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(message)}</td>
          </tr>
          <tr>
            <td style="padding:6px 20px 6px 0;font-weight:600;color:#1B3F7A;vertical-align:top">Submitted</td>
            <td style="padding:6px 0">${new Date().toUTCString()}</td>
          </tr>${flags.length ? `
          <tr>
            <td style="padding:6px 20px 6px 0;font-weight:600;color:#1B3F7A;vertical-align:top">Flag reason</td>
            <td style="padding:6px 0">${escapeHtml(flags.join(', '))}</td>
          </tr>` : ''}
        </table>
      `,
    });

    console.log('[contact/route] Resend result:', JSON.stringify(result));

    if (result.error) {
      throw new Error(`Resend API error: ${JSON.stringify(result.error)}`);
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error('[contact/route] Error:', err);
    return Response.json({ error: 'Submission failed. Please try again later.' }, { status: 500 });
  }
}
