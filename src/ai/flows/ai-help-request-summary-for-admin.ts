'use server';
/**
 * @fileOverview This file implements a Genkit flow for summarizing help requests for administrators.
 *
 * - aiHelpRequestSummaryForAdmin - A function that generates a concise summary of a help request.
 * - AiHelpRequestSummaryForAdminInput - The input type for the aiHelpRequestSummaryForAdmin function.
 * - AiHelpRequestSummaryForAdminOutput - The return type for the aiHelpRequestSummaryForAdmin function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiHelpRequestSummaryForAdminInputSchema = z.object({
  subject: z.string().describe("The subject of the help request."),
  details: z.string().optional().describe("The detailed description of the help request."),
});
export type AiHelpRequestSummaryForAdminInput = z.infer<typeof AiHelpRequestSummaryForAdminInputSchema>;

const AiHelpRequestSummaryForAdminOutputSchema = z.object({
  summary: z.string().describe("A concise summary of the help request, highlighting the core issue."),
});
export type AiHelpRequestSummaryForAdminOutput = z.infer<typeof AiHelpRequestSummaryForAdminOutputSchema>;

export async function aiHelpRequestSummaryForAdmin(
  input: AiHelpRequestSummaryForAdminInput
): Promise<AiHelpRequestSummaryForAdminOutput> {
  return aiHelpRequestSummaryForAdminFlow(input);
}

const summarizeHelpRequestPrompt = ai.definePrompt({
  name: 'summarizeHelpRequestPrompt',
  input: { schema: AiHelpRequestSummaryForAdminInputSchema },
  output: { schema: AiHelpRequestSummaryForAdminOutputSchema },
  prompt: `You are an AI assistant designed to summarize help requests for administrators.
Given the subject and details of a help request, provide a concise summary that highlights the core issue.

Subject: {{{subject}}}
Details: {{{details}}}

Provide the summary in the specified JSON format.`,
});

const aiHelpRequestSummaryForAdminFlow = ai.defineFlow(
  {
    name: 'aiHelpRequestSummaryForAdminFlow',
    inputSchema: AiHelpRequestSummaryForAdminInputSchema,
    outputSchema: AiHelpRequestSummaryForAdminOutputSchema,
  },
  async (input) => {
    const { output } = await summarizeHelpRequestPrompt(input);
    return output!;
  }
);
