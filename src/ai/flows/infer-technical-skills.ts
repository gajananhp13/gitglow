'use server';
/**
 * @fileOverview A Genkit flow for inferring technical skills from GitHub repository data.
 *
 * - inferTechnicalSkills - A function that infers technical skills based on provided GitHub data.
 * - InferTechnicalSkillsInput - The input type for the inferTechnicalSkills function.
 * - InferTechnicalSkillsOutput - The return type for the inferTechnicalSkills function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InferTechnicalSkillsInputSchema = z.object({
  languages: z.record(z.string(), z.number()).describe('An object where keys are programming language names and values are their usage percentages or bytes used across repositories.'),
  repositoryTopics: z.array(z.string()).describe('A list of topics associated with the user\'s GitHub repositories.'),
});
export type InferTechnicalSkillsInput = z.infer<typeof InferTechnicalSkillsInputSchema>;

const InferTechnicalSkillsOutputSchema = z.object({
  skills: z.array(z.string()).describe('A list of inferred technical skills based on the provided GitHub data.'),
});
export type InferTechnicalSkillsOutput = z.infer<typeof InferTechnicalSkillsOutputSchema>;

const inferTechnicalSkillsPrompt = ai.definePrompt({
  name: 'inferTechnicalSkillsPrompt',
  input: { schema: InferTechnicalSkillsInputSchema },
  output: { schema: InferTechnicalSkillsOutputSchema },
  prompt: `Based on the following programming languages and repository topics from a user's GitHub profile, infer a comprehensive list of their key technical skills.

Consider the prominence of languages (indicated by percentage/bytes) and the relevance of repository topics to identify core competencies, frameworks, and tools.

Do not include generic skills like "Git" or "GitHub" unless they are part of a specialized domain (like GitHub Actions). Focus on frameworks, libraries, and specific language ecosystems.

Languages:
{{#each languages}}
- {{@key}}: {{this}}
{{/each}}

Topics:
{{#each repositoryTopics}}
- {{this}}
{{/each}}

---
Inferred Technical Skills:`,
});

const inferTechnicalSkillsFlow = ai.defineFlow(
  {
    name: 'inferTechnicalSkillsFlow',
    inputSchema: InferTechnicalSkillsInputSchema,
    outputSchema: InferTechnicalSkillsOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await inferTechnicalSkillsPrompt(input);
      if (!output) {
        return {
          skills: [...Object.keys(input.languages), ...input.repositoryTopics].slice(0, 10)
        };
      }
      return output;
    } catch (error) {
      console.error('Error inferring technical skills:', error);
      return {
        skills: [...Object.keys(input.languages), ...input.repositoryTopics].slice(0, 10)
      };
    }
  }
);

export async function inferTechnicalSkills(input: InferTechnicalSkillsInput): Promise<InferTechnicalSkillsOutput> {
  return inferTechnicalSkillsFlow(input);
}
