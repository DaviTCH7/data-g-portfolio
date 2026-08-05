import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body?.name || !body?.email || !body?.message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  // TODO: connect this to a real provider — Resend, SendGrid, a CRM webhook, etc.
  // Example (Resend):
  // await resend.emails.send({ from: 'booking@datag.dev', to: 'you@datag.dev', subject: `New inquiry from ${body.name}`, text: JSON.stringify(body, null, 2) });
  console.log('New booking inquiry:', body);

  return NextResponse.json({ ok: true });
}
