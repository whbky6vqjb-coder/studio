'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating actionable, prioritized recommendations based on a codebase analysis report.
 *
 * - generateActionableRecommendations - A function that handles the generation of recommendations.
 * - ActionableRecommendationsInput - The input type for the generateActionableRecommendations function.
 * - ActionableRecommendationsOutput - The return type for the generateActionableRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ActionableRecommendationsInputSchema = z.object({
  analysisReport: z
    .string()
    .describe(
      'A detailed codebase analysis report containing executive summaries, architectural patterns, security vulnerabilities, code quality metrics, test coverage estimations, performance bottlenecks, and consolidated scores.'
    ),
});
export type ActionableRecommendationsInput = z.infer<
  typeof ActionableRecommendationsInputSchema
>;

const ActionableRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        priority: z
          .enum(['High', 'Medium', 'Low'])
          .describe('The priority level of the recommendation.'),
        area: z
          .string()
          .describe('The technical area this recommendation addresses (e.g., Security, Performance, Maintainability).'),
        description: z
          .string()
          .describe('A detailed description of the recommendation.'),
        actionSteps: z
          .array(z.string())
          .describe('A list of concrete steps to implement the recommendation.'),
      })
    )
    .describe('A list of prioritized and actionable recommendations.'),
});
export type ActionableRecommendationsOutput = z.infer<
  typeof ActionableRecommendationsOutputSchema
>;

export async function generateActionableRecommendations(
  input: ActionableRecommendationsInput
): Promise<ActionableRecommendationsOutput> {
  return actionableRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'actionableRecommendationsPrompt',
  input: {schema: ActionableRecommendationsInputSchema},
  output: {schema: ActionableRecommendationsOutputSchema},
  prompt: `You are an expert technical leader and software architect. Your task is to provide concrete, prioritized, and actionable recommendations based on the provided codebase analysis report.

The recommendations should cover various aspects such as security, performance, maintainability, scalability, and architecture. Each recommendation must include:
- A priority (High, Medium, Low)
- The technical area it addresses (e.g., Security, Performance, Maintainability, Architecture, Code Quality, Test Coverage)
- A detailed description of the recommendation.
- A list of clear, actionable steps to implement the recommendation.

Ensure the output is a JSON array of recommendations, strictly following the provided schema.

Codebase Analysis Report:
{{{analysisReport}}}`,
});

const actionableRecommendationsFlow = ai.defineFlow(
  {
    name: 'actionableRecommendationsFlow',
    inputSchema: ActionableRecommendationsInputSchema,
    outputSchema: ActionableRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
