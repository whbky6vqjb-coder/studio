'use server';
/**
 * @fileOverview An AI agent that generates a comprehensive analysis report for a given codebase.
 *
 * - generateAiCodeAnalysisReport - A function that orchestrates the AI analysis and report generation.
 * - AiCodeAnalysisReportInput - The input type for the analysis, containing the codebase content.
 * - AiCodeAnalysisReportOutput - The return type, representing the structured analysis report.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCodeAnalysisReportInputSchema = z.object({
  codebaseContent: z
    .string()
    .describe('The entire codebase content as a single string for analysis.'),
});
export type AiCodeAnalysisReportInput = z.infer<
  typeof AiCodeAnalysisReportInputSchema
>;

const AiCodeAnalysisReportOutputSchema = z.object({
  executiveSummary: z
    .string()
    .describe('A high-level overview of the codebase, its purpose, and key findings.'),
  architecturalOverview: z
    .string()
    .describe('A description of the main architectural patterns, components, and how they interact.'),
  securityInsights: z
    .string()
    .describe('Identified potential security vulnerabilities, risks, and recommendations.'),
  codeQualityMetrics: z
    .string()
    .describe('Assessment of code readability, maintainability, complexity, and adherence to best practices.'),
  testCoverageEstimations: z
    .string()
    .describe('An estimation of the test coverage, identifying areas that might lack sufficient testing.'),
  performanceBottlenecks: z
    .string()
    .describe('Potential performance issues, inefficient algorithms, or resource-heavy operations.'),
  consolidatedScores: z
    .object({
      maintainability: z
        .number()
        .min(0)
        .max(100)
        .describe('A score from 0-100 indicating the maintainability of the codebase, where 100 is excellent.'),
      security: z
        .number()
        .min(0)
        .max(100)
        .describe('A score from 0-100 indicating the security posture of the codebase, where 100 is excellent.'),
      scalability: z
        .number()
        .min(0)
        .max(100)
        .describe('A score from 0-100 indicating the scalability potential of the codebase, where 100 is excellent.'),
      productionReadiness: z
        .number()
        .min(0)
        .max(100)
        .describe('A score from 0-100 indicating the readiness for production deployment, where 100 is excellent.'),
    })
    .describe('Consolidated scores across key technical dimensions.'),
});
export type AiCodeAnalysisReportOutput = z.infer<
  typeof AiCodeAnalysisReportOutputSchema
>;

export async function generateAiCodeAnalysisReport(
  input: AiCodeAnalysisReportInput
): Promise<AiCodeAnalysisReportOutput> {
  return aiCodeAnalysisReportFlow(input);
}

const aiCodeAnalysisReportPrompt = ai.definePrompt({
  name: 'aiCodeAnalysisReportPrompt',
  input: {schema: AiCodeAnalysisReportInputSchema},
  output: {schema: AiCodeAnalysisReportOutputSchema},
  prompt: `You are an expert software architect and security analyst. Your task is to analyze the provided codebase content and generate a comprehensive AI analysis report.

The report must cover the following aspects:
- Executive Summary: A high-level overview of the codebase, its purpose, and key findings.
- Architectural Overview: A description of the main architectural patterns, components, and how they interact.
- Security Insights: Identified potential security vulnerabilities, risks, and recommendations.
- Code Quality Metrics: Assessment of code readability, maintainability, complexity, and adherence to best practices.
- Test Coverage Estimations: An estimation of the test coverage, identifying areas that might lack sufficient testing.
- Performance Bottlenecks: Potential performance issues, inefficient algorithms, or resource-heavy operations.
- Consolidated Scores: Provide a score from 0 to 100 for Maintainability, Security, Scalability, and Production Readiness. Higher scores are better.

Analyze the codebase meticulously and provide detailed, professional-grade insights for each section.

Codebase Content:
{{{codebaseContent}}}`,
});

const aiCodeAnalysisReportFlow = ai.defineFlow(
  {
    name: 'aiCodeAnalysisReportFlow',
    inputSchema: AiCodeAnalysisReportInputSchema,
    outputSchema: AiCodeAnalysisReportOutputSchema,
  },
  async input => {
    const {output} = await aiCodeAnalysisReportPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate a report.');
    }
    return output;
  }
);
