import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { serviceId, barberId, date, time, name, email, phone } = body;

    if (!serviceId || !barberId || !date || !time) {
      return NextResponse.json({ error: 'Incomplete booking parameters' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      bookingRef: `NB-${Date.now().toString().slice(-6)}`,
      appointment: {
        serviceId,
        barberId,
        date,
        time,
        client: { name, email, phone },
      },
      message: 'Appointment successfully registered in the chair calendar.',
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
