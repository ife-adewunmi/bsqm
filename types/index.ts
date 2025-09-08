export interface WaitlistFormData {
  name: string;
  email: string;
  phone: string;
  userType: 'client' | 'sales-rep' | 'investor';
  interests?: string[];
  message?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}