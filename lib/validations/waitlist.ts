import { z } from 'zod';

export const waitlistSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long'),
  email: z.string().email('Invalid email format'),
  phone: z.string().optional().or(z.literal('')),
  userType: z.enum(['client', 'salesRep', 'investor'], {
    required_error: 'Please select a user type'
  }),
  interests: z.array(z.string()).optional().default([]),
  message: z.string().optional().or(z.literal(''))
});

export type WaitlistFormData = z.infer<typeof waitlistSchema>;
