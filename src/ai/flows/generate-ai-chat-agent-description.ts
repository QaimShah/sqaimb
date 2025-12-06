'use server';
/**
 * @fileOverview A flow to generate a compelling description of an AI chat agent based on a user-provided prompt.
 *
 * - generateAIChatAgentDescription - A function that generates the description.
 * - GenerateAIChatAgentDescriptionInput - The input type for the generateAIChatAgentDescription function.
 * - GenerateAIChatAgentDescriptionOutput - The return type for the generateAIChatAgentDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAIChatAgentDescriptionInputSchema = z.object({
  prompt: z.string().describe('A prompt describing the functionality and benefits of the AI chat agent.'),
});

export type GenerateAIChatAgentDescriptionInput = z.infer<typeof GenerateAIChatAgentDescriptionInputSchema>;

const GenerateAIChatAgentDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling description of the AI chat agent.'),
});

export type GenerateAIChatAgentDescriptionOutput = z.infer<typeof GenerateAIChatAgentDescriptionOutputSchema>;

export async function generateAIChatAgentDescription(
  input: GenerateAIChatAgentDescriptionInput
): Promise<GenerateAIChatAgentDescriptionOutput> {
  return generateAIChatAgentDescriptionFlow(input);
}

const generateAIChatAgentDescriptionPrompt = ai.definePrompt({
  name: 'generateAIChatAgentDescriptionPrompt',
  input: {schema: GenerateAIChatAgentDescriptionInputSchema},
  output: {schema: GenerateAIChatAgentDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling descriptions for AI chat agents.
  Based on the following prompt, generate a description that highlights the agent's functionality and benefits.

  Prompt: {{{prompt}}}
  `,
});

const generateAIChatAgentDescriptionFlow = ai.defineFlow(
  {
    name: 'generateAIChatAgentDescriptionFlow',
    inputSchema: GenerateAIChatAgentDescriptionInputSchema,
    outputSchema: GenerateAIChatAgentDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateAIChatAgentDescriptionPrompt(input);
    return output!;
  }
);
