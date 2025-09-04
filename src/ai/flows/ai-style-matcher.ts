'use server';

/**
 * @fileOverview A flow that determines if the photo studio can match a client's desired style based on inspiration photos.
 *
 * - aiStyleMatcher - A function that handles the style matching process.
 * - AIStyleMatcherInput - The input type for the aiStyleMatcher function.
 * - AIStyleMatcherOutput - The return type for the aiStyleMatcher function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIStyleMatcherInputSchema = z.object({
  inspirationPhotoDataUri: z
    .string()
    .describe(
      "A photo representing the desired style, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  clientDescription: z
    .string()
    .describe('A description of the client and their desired style.'),
});
export type AIStyleMatcherInput = z.infer<typeof AIStyleMatcherInputSchema>;

const AIStyleMatcherOutputSchema = z.object({
  isMatch: z.boolean().describe('Whether the photo studio can match the client style.'),
  reason: z.string().describe('The reason why the style can or cannot be matched.'),
});
export type AIStyleMatcherOutput = z.infer<typeof AIStyleMatcherOutputSchema>;

export async function aiStyleMatcher(input: AIStyleMatcherInput): Promise<AIStyleMatcherOutput> {
  return aiStyleMatcherFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiStyleMatcherPrompt',
  input: {schema: AIStyleMatcherInputSchema},
  output: {schema: AIStyleMatcherOutputSchema},
  prompt: `You are a highly skilled photography style evaluator. A client will provide a description of their desired style and inspiration photo.

You will determine if the studio can match the client's desired style based on their description and the inspiration photo.

Respond with whether the style can be matched, and the reason why or why not.

Description: {{{clientDescription}}}
Photo: {{media url=inspirationPhotoDataUri}}`,
});

const aiStyleMatcherFlow = ai.defineFlow(
  {
    name: 'aiStyleMatcherFlow',
    inputSchema: AIStyleMatcherInputSchema,
    outputSchema: AIStyleMatcherOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
