'use server';
/**
 * @fileOverview This file implements a Genkit flow for AI-powered resource categorization.
 * It takes a resource's title and optional content, then suggests appropriate department, year,
 * semester, resource type, category, and subject for better discoverability.
 *
 * - categorizeResource - A function that handles the AI resource categorization process.
 * - AiResourceCategorizationInput - The input type for the categorizeResource function.
 * - AiResourceCategorizationOutput - The return type for the categorizeResource function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiResourceCategorizationInputSchema = z.object({
  title: z.string().max(200).describe('The title of the academic resource.'),
  content: z.string().optional().describe('The textual content or a summary of the academic resource, if available.'),
});
export type AiResourceCategorizationInput = z.infer<typeof AiResourceCategorizationInputSchema>;

const AiResourceCategorizationOutputSchema = z.object({
  department: z.enum([
    'Computer Science',
    'Electronics and Communication',
    'Chemical Engineering',
    'Mechanical Engineering',
    'Electrical Engineering',
    'Civil Engineering'
  ]).describe('The suggested engineering department for the resource.'),
  year: z.enum(['1', '2', '3', '4']).describe('The suggested academic year for the resource (1, 2, 3, or 4).'),
  semester: z.enum(['1', '2', '3', '4', '5', '6', '7', '8']).describe('The suggested academic semester for the resource (1-8).'),
  resourceType: z.enum([
    'MST Paper',
    'End Sem Paper',
    'Notes',
    'Lab Files'
  ]).describe('The suggested type of the resource.'),
  category: z.enum([
    'Study Material',
    'Lecture Notes',
    'Resource Pack',
    'Textbook',
    'Lab Guide',
    'Slides'
  ]).describe('The suggested category of the resource.'),
  subject: z.string().max(80).describe('The suggested subject name for the resource (e.g., "Data Structures", "Thermodynamics").'),
});
export type AiResourceCategorizationOutput = z.infer<typeof AiResourceCategorizationOutputSchema>;

export async function categorizeResource(input: AiResourceCategorizationInput): Promise<AiResourceCategorizationOutput> {
  return aiResourceCategorizationFlow(input);
}

const categorizeResourcePrompt = ai.definePrompt({
  name: 'categorizeResourcePrompt',
  input: { schema: AiResourceCategorizationInputSchema },
  output: { schema: AiResourceCategorizationOutputSchema },
  prompt: `You are an expert academic resource categorizer for an engineering college platform. Your task is to analyze the provided resource title and content, and suggest the most appropriate categorization based on predefined options.\n\nThe output must be a JSON object matching the following schema. Ensure all fields are filled with the most relevant option from the allowed lists where applicable.\n\nAllowed options for 'department':\n- Computer Science\n- Electronics and Communication\n- Chemical Engineering\n- Mechanical Engineering\n- Electrical Engineering\n- Civil Engineering\n\nAllowed options for 'year':\n- 1\n- 2\n- 3\n- 4\n\nAllowed options for 'semester':\n- 1\n- 2\n- 3\n- 4\n- 5\n- 6\n- 7\n- 8\n\nAllowed options for 'resourceType':\n- MST Paper\n- End Sem Paper\n- Notes\n- Lab Files\n\nAllowed options for 'category':\n- Study Material\n- Lecture Notes\n- Resource Pack\n- Textbook\n- Lab Guide\n- Slides\n\nThe 'subject' field should be a concise, descriptive name of the subject, max 80 characters.\n\nResource Title: {{{title}}}\n{{#if content}}\nResource Content: {{{content}}}\n{{/if}}`,
});

const aiResourceCategorizationFlow = ai.defineFlow(
  {
    name: 'aiResourceCategorizationFlow',
    inputSchema: AiResourceCategorizationInputSchema,
    outputSchema: AiResourceCategorizationOutputSchema,
  },
  async (input) => {
    const { output } = await categorizeResourcePrompt(input);
    return output!;
  }
);
