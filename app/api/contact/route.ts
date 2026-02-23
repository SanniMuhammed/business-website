import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    const result = contactFormSchema.safeParse(formData);

    if (!result.success) {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }

    const { name, email, phone, message } = result.data as ContactFormData;

    await db.contactSubmission.create({
      data: {
        name,
        email,
        phone,
        message,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}