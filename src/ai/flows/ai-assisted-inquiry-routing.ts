'use server';
/**
 * @fileOverview This file provides a Genkit flow for automatically categorizing and summarizing new project inquiries.
 *
 * - aiAssistedInquiryRouting - A function that processes client project inquiries using AI.
 * - ProjectInquiryInput - The input type for the aiAssistedInquiryRouting function.
 * - ProjectInquiryOutput - The return type for the aiAssistedInquiryRouting function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProjectInquiryInputSchema = z.object({
  inquiryDetails: z
    .string()
    .describe(
      'The full details of the client project inquiry, including client name, email, company, project description, budget, and timeline.'
    ),
});
export type ProjectInquiryInput = z.infer<typeof ProjectInquiryInputSchema>;

const ProjectInquiryOutputSchema = z.object({
  category: z
    .enum(['Web Development', 'AI Integration', 'UX Audit', 'General Inquiry', 'Other'])
    .describe(
      'The primary category of the project inquiry. Choose from: Web Development, AI Integration, UX Audit, General Inquiry, Other.'
    ),
  summary: z
    .string()
    .describe('A concise summary of the client\'s project inquiry, highlighting key requirements and goals.'),
  recommendedTeam: z
    .enum(['Web Dev Team', 'AI Team', 'UX Team', 'Sales Team', 'Admin Team', 'Customer Support'])
    .describe(
      'The recommended internal team to handle this inquiry based on its category and content. Choose from: Web Dev Team, AI Team, UX Team, Sales Team, Admin Team, Customer Support.'
    ),
  rationale: z
    .string()
    .describe('A brief explanation for the chosen category and recommended team, justifying the decision based on the inquiry details.'),
});
export type ProjectInquiryOutput = z.infer<typeof ProjectInquiryOutputSchema>;

export async function aiAssistedInquiryRouting(
  input: ProjectInquiryInput
): Promise<ProjectInquiryOutput> {
  return aiAssistedInquiryRoutingFlow(input);
}

const projectInquiryPrompt = ai.definePrompt({
  name: 'projectInquiryPrompt',
  input: { schema: ProjectInquiryInputSchema },
  output: { schema: ProjectInquiryOutputSchema },
  prompt: `You are an intelligent assistant for PeopleFirst Studio, a human-centric web development agency. Your task is to analyze new client project inquiries and provide a structured categorization and summary to help route them to the appropriate internal team.

Here are the details of a new project inquiry:

Inquiry Details: {{{inquiryDetails}}}

Please categorize the inquiry, provide a concise summary, recommend the most suitable internal team, and explain your rationale. Ensure your output strictly adheres to the JSON schema provided. Available categories are 'Web Development', 'AI Integration', 'UX Audit', 'General Inquiry', 'Other'. Recommended teams are 'Web Dev Team', 'AI Team', 'UX Team', 'Sales Team', 'Admin Team', 'Customer Support'.`,
});

const aiAssistedInquiryRoutingFlow = ai.defineFlow(
  {
    name: 'aiAssistedInquiryRoutingFlow',
    inputSchema: ProjectInquiryInputSchema,
    outputSchema: ProjectInquiryOutputSchema,
  },
  async (input) => {
    const { output } = await projectInquiryPrompt(input);
    if (!output) {
      throw new Error('Failed to generate inquiry routing output.');
    }
    return output;
  }
);
