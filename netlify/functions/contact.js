import { createClient } from '@supabase/supabase-js'

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  let body
  try {
    body = JSON.parse(event.body)
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) }
  }

  const { name, email, subject, message } = body

  if (!name || !email || !message) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Name, email, and message are required.' })
    }
  }

  try {
    // 1. Save to Supabase
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_KEY
    )

    await supabase.from('contact_messages').insert([{
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject?.trim() || '',
      message: message.trim(),
      created_at: new Date().toISOString(),
    }])

    // 2. Send email via Resend
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: 'bundiiwilson@gmail.com',
        subject: `📬 ${subject || 'New Portfolio Message'} — from ${name}`,
        html: `
          <!DOCTYPE html>
          <html>
          <body style="margin:0;padding:0;background:#f0f0f5;font-family:'Segoe UI',Arial,sans-serif;">
            <div style="max-width:600px;margin:40px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
              <div style="background:linear-gradient(135deg,#6c63ff,#a78bfa);padding:36px 40px;text-align:center;">
                <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">New Portfolio Message</h1>
                <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">Someone reached out through your portfolio</p>
              </div>
              <div style="padding:36px 40px;">
                <div style="background:#f8f7ff;border:1px solid #e8e5ff;border-radius:10px;padding:20px 24px;margin-bottom:28px;">
                  <div style="width:44px;height:44px;background:linear-gradient(135deg,#6c63ff,#a78bfa);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:18px;margin-right:12px;vertical-align:middle;">
                    ${name.charAt(0).toUpperCase()}
                  </div>
                  <span style="vertical-align:middle;">
                    <strong style="color:#1a1a2e;font-size:16px;">${name}</strong><br/>
                    <a href="mailto:${email}" style="color:#6c63ff;font-size:13px;">${email}</a>
                  </span>
                </div>
                <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#9090a8;font-weight:600;">Subject</p>
                <p style="margin:0 0 20px;font-size:15px;color:#2d2d44;font-weight:600;">${subject || '—'}</p>
                <div style="height:1px;background:#f0f0f5;margin:20px 0;"></div>
                <p style="margin:0 0 10px;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#9090a8;font-weight:600;">Message</p>
                <div style="background:#fafafa;border-left:4px solid #6c63ff;border-radius:0 8px 8px 0;padding:16px 20px;margin-bottom:32px;">
                  <p style="margin:0;font-size:15px;color:#3a3a5c;line-height:1.8;">${message}</p>
                </div>
                <div style="text-align:center;">
                  <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject || 'Your Portfolio Message')}"
                    style="display:inline-block;background:linear-gradient(135deg,#6c63ff,#a78bfa);color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 36px;border-radius:99px;">
                    Reply to ${name}
                  </a>
                </div>
              </div>
              <div style="background:#f8f7ff;padding:20px 40px;text-align:center;border-top:1px solid #eeecff;">
                <p style="margin:0;font-size:12px;color:#9090a8;">Sent from <strong style="color:#6c63ff;">bundi.dev</strong> portfolio</p>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    })

    if (!resendRes.ok) {
      const err = await resendRes.json()
      console.error('Resend error:', err)
    }

    return {
      statusCode: 201,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: true }),
    }

  } catch (err) {
    console.error('Function error:', err.message)
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Failed to send message.' }),
    }
  }
}
