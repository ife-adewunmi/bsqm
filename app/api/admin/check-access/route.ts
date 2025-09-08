import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Get admin emails from environment variable
    const adminEmailsEnv = process.env.ADMIN_EMAILS;
    
    if (!adminEmailsEnv) {
      return NextResponse.json(
        { error: 'Admin emails not configured' },
        { status: 500 }
      );
    }

    // Parse admin emails - can be comma-separated string or JSON array
    let adminEmails: string[] = [];
    
    try {
      // Try parsing as JSON array first
      adminEmails = JSON.parse(adminEmailsEnv);
    } catch {
      // If not JSON, treat as comma-separated string
      adminEmails = adminEmailsEnv.split(',').map(email => email.trim());
    }

    // Check if the email is in the admin list
    const isAdmin = adminEmails.includes(email.toLowerCase());

    return NextResponse.json({ isAdmin }, { status: 200 });
  } catch (error) {
    console.error('Error checking admin access:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}