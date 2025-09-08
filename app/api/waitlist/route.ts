import { NextRequest, NextResponse } from 'next/server';
import { WaitlistService } from '@/lib/services/waitlist';
import { insertWaitlistSchema } from '@/lib/db/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body using Drizzle-generated schema
    const validatedData = insertWaitlistSchema.parse(body);
    
    // Check if email already exists
    const existingEntry = await WaitlistService.getByEmail(validatedData.email);
    if (existingEntry) {
      return NextResponse.json(
        { error: 'Email already exists in waitlist' },
        { status: 409 }
      );
    }

    // Create waitlist entry
    const data = await WaitlistService.create(validatedData);
    
    return NextResponse.json(
      { message: 'Successfully added to waitlist', data },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('API error:', error);
    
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
    const data = await WaitlistService.getAll();
    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
