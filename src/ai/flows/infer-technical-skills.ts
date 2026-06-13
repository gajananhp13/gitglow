'use server';
/**
 * @fileOverview A Genkit flow for inferring technical skills from GitHub repository data.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InferTechnicalSkillsInputSchema = z.object({
  languages: z.record(z.string(), z.number()).describe('Programming language usage map.'),
  repositoryTopics: z.array(z.string()).describe('Repository topics.'),
});
export type InferTechnicalSkillsInput = z.infer<typeof InferTechnicalSkillsInputSchema>;

const InferTechnicalSkillsOutputSchema = z.object({
  skills: z.array(z.string()).describe('List of inferred technical skills.'),
});
export type InferTechnicalSkillsOutput = z.infer<typeof InferTechnicalSkillsOutputSchema>;

const inferTechnicalSkillsPrompt = ai.definePrompt({
  name: 'inferTechnicalSkillsPrompt',
  input: { schema: InferTechnicalSkillsInputSchema },
  output: { schema: InferTechnicalSkillsOutputSchema },
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_CIVIC_INTEGRITY', threshold: 'BLOCK_NONE' },
    ],
  },
  prompt: `You are a technical recruiter. Based on the following GitHub data, infer the top 10 technical skills (languages, frameworks, libraries).

Languages:
{{#each languages}}
- {{{@key}}}: {{{this}}}
{{/each}}

Topics:
{{#each repositoryTopics}}
- {{{this}}}
{{/each}}

Output the skills as a JSON object with a 'skills' array of strings.`,
});

export async function inferTechnicalSkills(input: InferTechnicalSkillsInput): Promise<InferTechnicalSkillsOutput> {
  return inferTechnicalSkillsFlow(input);
}

const inferTechnicalSkillsFlow = ai.defineFlow(
  {
    name: 'inferTechnicalSkillsFlow',
    inputSchema: InferTechnicalSkillsInputSchema,
    outputSchema: InferTechnicalSkillsOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await inferTechnicalSkillsPrompt(input);
      if (!output) throw new Error('No output from AI');
      return output;
    } catch (error: any) {
      console.error('Skills inference failed:', error?.message || 'Unknown error');
      const fallback = [...Object.keys(input.languages), ...input.repositoryTopics].slice(0, 10);
      return {
        skills: fallback.length > 0 ? fallback : ['Full Stack Development', 'Software Engineering', 'Web Development']
      };
    }
  }
);
