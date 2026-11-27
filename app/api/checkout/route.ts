import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { templateId, email, name } = body;

    if (!templateId || !email) {
      return NextResponse.json({ error: 'Missing templateId or email' }, { status: 400 });
    }

    // Emulates Stripe Checkout Session creation or direct license delivery
    return NextResponse.json({
      success: true,
      orderId: `ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      downloadUrl: `https://github.com/tmvdesigns/${templateId}-release/archive/refs/heads/main.zip`,
      licenseKey: `TMV-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      message: 'License generated successfully. Check your email for full access details.',
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
