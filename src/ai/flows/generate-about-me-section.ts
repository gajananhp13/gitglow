'use server';
/**
 * @fileOverview This flow generates an "About Me" section for a portfolio based on GitHub profile data.
 *
 * - generateAboutMeSection - A function that handles the generation of the "About Me" section.
 * - GenerateAboutMeSectionInput - The input type for the generateAboutMeSection function.
 * - GenerateAboutMeSectionOutput - The return type for the generateAboutMeSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutMeSectionInputSchema = z.object({
  githubBio: z.string().describe('The user\'s GitHub bio.'),
  programmingLanguages: z
    .array(z.string())
    .describe('A list of programming languages the user frequently uses.'),
  contributionHistory: z
    .string()
    .describe('A summary of the user\'s contribution history, e.g., "1000 commits in the last year, maintained 5 open-source projects."'),
});
export type GenerateAboutMeSectionInput = z.infer<
  typeof GenerateAboutMeSectionInputSchema
>;

const GenerateAboutMeSectionOutputSchema = z
  .string()
  .describe('The generated "About Me" section.');
export type GenerateAboutMeSectionOutput = z.infer<
  typeof GenerateAboutMeSectionOutputSchema
>;

export async function generateAboutMeSection(
  input: GenerateAboutMeSectionInput
): Promise<GenerateAboutMeSectionOutput> {
  return generateAboutMeSectionFlow(input);
}

const generateAboutMePrompt = ai.definePrompt({
  name: 'generateAboutMePrompt',
  input: {schema: GenerateAboutMeSectionInputSchema},
  output: {schema: GenerateAboutMeSectionOutputSchema},
  prompt: `As an expert in crafting compelling professional narratives, your task is to write a concise and engaging "About Me" section for a developer's portfolio.

Combine the provided GitHub bio, main programming languages, and a summary of contribution history into a single, flowing paragraph. Highlight key skills and achievements naturally.

GitHub Bio: {{{githubBio}}}
Programming Languages: {{#each programmingLanguages}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Contribution History: {{{contributionHistory}}}

---

About Me:`,
});

const generateAboutMeSectionFlow = ai.defineFlow(
  {
    name: 'generateAboutMeSectionFlow',
    inputSchema: GenerateAboutMeSectionInputSchema,
    outputSchema: GenerateAboutMeSectionOutputSchema,
  },
  async (input) => {
    try {
      const {output} = await generateAboutMePrompt(input);
      if (!output) {
        return `Experienced developer with expertise in ${input.programmingLanguages.join(', ')}. Active contributor with a background in building impactful projects as seen on my GitHub profile: ${input.githubBio}`;
      }
      return output;
    } catch (error) {
      console.error('Error generating About Me section:', error);
      return `Experienced developer with expertise in ${input.programmingLanguages.join(', ')}. Passionate about building high-quality software and contributing to the open-source community.`;
    }
  }
);
