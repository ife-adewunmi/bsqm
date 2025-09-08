import { NextRequest, NextResponse } from 'next/server';
import { NewsletterService } from '@/lib/services/newsletter';
import { newsletterSchema } from '@/lib/validations/newsletter';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = newsletterSchema.parse(body);

    // Subscribe to newsletter
    const data = await NewsletterService.subscribe(validatedData);

    return NextResponse.json(
      { message: 'Successfully subscribed to newsletter', data },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Newsletter API error:', error);
    
    if (error.errors) {
      // Zod validation error
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const data = await NewsletterService.getAll();
    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    console.error('Newsletter fetch error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}