import { supabase } from '@/lib/supabase';

export interface ContentPage {
  id: string;
  title: string;
  slug: string;
  content: any; // JSON content
  meta_title?: string;
  meta_description?: string;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
  created_by: string;
}

export interface SiteSettings {
  id: string;
  key: string;
  value: any;
  type: 'text' | 'json' | 'boolean' | 'number';
  description?: string;
  updated_at: string;
}

export class ContentService {
  static async getPages() {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { data, error } = await supabase
      .from('cms_pages')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  static async getPage(id: string) {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { data, error } = await supabase
      .from('cms_pages')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  static async createPage(page: Omit<ContentPage, 'id' | 'created_at' | 'updated_at'>) {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { data, error } = await supabase
      .from('cms_pages')
      .insert(page)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async updatePage(id: string, updates: Partial<ContentPage>) {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { data, error } = await supabase
      .from('cms_pages')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async deletePage(id: string) {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { error } = await supabase
      .from('cms_pages')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }

  static async getSettings() {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { data, error } = await supabase
      .from('cms_settings')
      .select('*')
      .order('key');

    if (error) throw error;
    return data;
  }

  static async updateSetting(key: string, value: any) {
    if (!supabase) throw new Error('Supabase not configured');
    
    const { data, error } = await supabase
      .from('cms_settings')
      .upsert({
        key,
        value,
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}