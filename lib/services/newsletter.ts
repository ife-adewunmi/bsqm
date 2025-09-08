import { supabase } from '@/lib/supabase';
import { NewsletterFormData } from '@/lib/validations/newsletter';

export class NewsletterService {
  static async subscribe(data: NewsletterFormData) {
    if (!supabase) {
      throw new Error('Database not configured');
    }

    // Check if email already exists
    const { data: existing } = await supabase
      .from('newsletter_subscribers')
      .select('id')
      .eq('email', data.email)
      .single();

    if (existing) {
      throw new Error('Email already subscribed');
    }

    const { data: result, error } = await supabase
      .from('newsletter_subscribers')
      .insert({
        email: data.email,
        subscribed_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Newsletter subscription error:', error);
      throw new Error('Failed to subscribe to newsletter');
    }

    return result;
  }

  static async getAll() {
    if (!supabase) {
      throw new Error('Database not configured');
    }

    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('*')
      .order('subscribed_at', { ascending: false });

    if (error) {
      console.error('Newsletter fetch error:', error);
      throw new Error('Failed to fetch newsletter subscribers');
    }

    return data;
  }
}