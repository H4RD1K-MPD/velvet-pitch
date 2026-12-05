import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().min(10).max(5000),
  role: z.enum(['brand', 'creator', 'other']).optional(),
  website: z.string().max(0).optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
