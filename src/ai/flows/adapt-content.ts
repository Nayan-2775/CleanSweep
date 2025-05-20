'use server';

/**
 * @fileOverview Adapts content dynamically based on user location or profile data.
 *
 * - adaptContent - A function that handles the content adaptation process.
 * - AdaptContentInput - The input type for the adaptContent function.
 * - AdaptContentOutput - The return type for the adaptContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptContentInputSchema = z.object({
  userLocation: z
    .string()
    .optional()
    .describe('The user location (e.g., city, region).'),
  userProfileData: z
    .string()
    .optional()
    .describe('JSON string of user profile data (e.g., preferences).'),
  currentContent: z
    .string()
    .describe('The current website content to adapt.'),
});
export type AdaptContentInput = z.infer<typeof AdaptContentInputSchema>;

const AdaptContentOutputSchema = z.object({
  adaptedContent: z
    .string()
    .describe('The adapted website content based on user data.'),
});
export type AdaptContentOutput = z.infer<typeof AdaptContentOutputSchema>;

export async function adaptContent(input: AdaptContentInput): Promise<AdaptContentOutput> {
  return adaptContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adaptContentPrompt',
  input: {schema: AdaptContentInputSchema},
  output: {schema: AdaptContentOutputSchema},
  prompt: `You are an expert in tailoring website content to individual user profiles.

  Based on the user's location and profile data, you will modify the provided website content to be more relevant and engaging.
  Your goal is to provide the user with offers and information that are most likely to be of interest to them.

  User Location: {{{userLocation}}}
  User Profile Data: {{{userProfileData}}}
  Current Content: {{{currentContent}}}

  Adapt the current content to reflect the user's potential interests based on their location and profile data.  If the user location is specified, make sure that offers are relevant for that location.  If the user profile data is specified, tailor the current content to that user's interests.
  Return the entire adapted content in the output field.
  `,
});

const adaptContentFlow = ai.defineFlow(
  {
    name: 'adaptContentFlow',
    inputSchema: AdaptContentInputSchema,
    outputSchema: AdaptContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
