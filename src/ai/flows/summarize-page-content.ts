// Summarize each page using AI, so the user can see if it interests them, before reading.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePageContentInputSchema = z.object({
  pageContent: z.string().describe('The content of the page to be summarized.'),
});
export type SummarizePageContentInput = z.infer<typeof SummarizePageContentInputSchema>;

const SummarizePageContentOutputSchema = z.object({
  summary: z.string().describe('A short summary of the page content.'),
});
export type SummarizePageContentOutput = z.infer<typeof SummarizePageContentOutputSchema>;

export async function summarizePageContent(input: SummarizePageContentInput): Promise<SummarizePageContentOutput> {
  return summarizePageContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePageContentPrompt',
  input: {schema: SummarizePageContentInputSchema},
  output: {schema: SummarizePageContentOutputSchema},
  prompt: `Summarize the following page content in a single sentence:

{{pageContent}}`,
});

const summarizePageContentFlow = ai.defineFlow(
  {
    name: 'summarizePageContentFlow',
    inputSchema: SummarizePageContentInputSchema,
    outputSchema: SummarizePageContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
