'use server';

/**
 * @fileOverview Provides personalized product recommendations based on user browsing history and purchase behavior.
 *
 * - getPersonalizedRecommendations - A function that retrieves personalized product recommendations for a user.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user to generate recommendations for.'),
  browsingHistory: z.array(z.string()).optional().describe('The user browsing history (product IDs).'),
  purchaseHistory: z.array(z.string()).optional().describe('The user purchase history (product IDs).'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedProducts: z.array(z.string()).describe('A list of recommended product IDs.'),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an expert e-commerce product recommendation system.

  You will generate a list of product recommendations based on the user's browsing history and purchase behavior.

  User ID: {{{userId}}}
  Browsing History: {{#if browsingHistory}}{{{browsingHistory}}}{{else}}No browsing history available.{{/if}}
  Purchase History: {{#if purchaseHistory}}{{{purchaseHistory}}}{{else}}No purchase history available.{{/if}}

  Based on this information, provide a list of recommended product IDs that the user might be interested in.
  The product IDs should be comma separated.`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    // Split the comma separated list of product IDs into an array
    const recommendedProducts = output!.recommendedProducts[0].split(',').map(s => s.trim());
    return {recommendedProducts};
  }
);
