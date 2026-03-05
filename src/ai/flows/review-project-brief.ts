'use server';
/**
 * @fileOverview A project brief review AI agent.
 *
 * - reviewProjectBrief - A function that interprets the project brief into professional pillars.
 * - ReviewBriefInput - The input type for the reviewProjectBrief function.
 * - ReviewBriefOutput - The return type for the reviewProjectBrief function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ReviewBriefInputSchema = z.object({
  projectBrief: z.string().describe('The raw project brief provided by the user.'),
  budget: z.string().describe('The estimated budget range.'),
});
export type ReviewBriefInput = z.infer<typeof ReviewBriefInputSchema>;

const ReviewBriefOutputSchema = z.object({
  coreObjective: z.string().describe('The main goal of the project.'),
  technicalRequirements: z.string().describe('Key technical needs or constraints identified.'),
  valueProposition: z.string().describe('The value this project brings to the user or business.'),
  confirmationQuestion: z.string().describe('A question asking the user if this represents their needs.'),
});
export type ReviewBriefOutput = z.infer<typeof ReviewBriefOutputSchema>;

export async function reviewProjectBrief(input: ReviewBriefInput): Promise<ReviewBriefOutput> {
  // Sanitize input: ensure it's a clean string
  const sanitizedInput = {
    projectBrief: String(input.projectBrief || '').trim(),
    budget: String(input.budget || '').trim(),
  };
  
  try {
    return await reviewProjectBriefFlow(sanitizedInput);
  } catch (error: any) {
    console.error(`AI Flow Execution Error [${error.code || 'UNKNOWN'}]:`, error.message);
    throw error;
  }
}

const reviewBriefPrompt = ai.definePrompt({
  name: 'reviewBriefPrompt',
  input: { schema: ReviewBriefInputSchema },
  output: { schema: ReviewBriefOutputSchema },
  prompt: `Act as a Senior Project Manager for PeopleFirst, a human-centric web development studio. 
Review the following project details and summarize them into three professional pillars: Core Objective, Technical Requirements, and Value Proposition.

Project Brief: {{{projectBrief}}}
Budget: {{{budget}}}

Ensure the summary is professional, empathetic, and clear. After the summary, ask the user if this interpretation accurately represents their needs.`,
});

const reviewProjectBriefFlow = ai.defineFlow(
  {
    name: 'reviewProjectBriefFlow',
    inputSchema: ReviewBriefInputSchema,
    outputSchema: ReviewBriefOutputSchema,
  },
  async (input) => {
    const { output } = await reviewBriefPrompt(input);
    if (!output) throw new Error('AI failed to generate a structured output for the project brief.');
    return output;
  }
);
