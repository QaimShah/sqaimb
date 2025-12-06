"use server";

import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function sendMessage(values: z.infer<typeof formSchema>): Promise<{ success: boolean; message?: string }> {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return { 
      success: false,
      message: 'Invalid form data.'
    };
  }
  
  const { name, email, message } = validatedFields.data;

  // In a real application, you would integrate an email service like Resend, SendGrid, or Nodemailer here.
  // For this example, we'll just log the data to the console.
  console.log("New message received:");
  console.log("- Name:", name);
  console.log("- Email:", email);
  console.log("- Message:", message);

  // Simulate an API call
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Always return success for this example.
  return { success: true };
}
