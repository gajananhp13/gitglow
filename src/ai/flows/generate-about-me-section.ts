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
    .describe('A summary of the user\'s contribution history.'),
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

const generateAboutMePrompt = ai.definePrompt({
  name: 'generateAboutMePrompt',
  input: {schema: GenerateAboutMeSectionInputSchema},
  output: {schema: GenerateAboutMeSectionOutputSchema},
  prompt: `As an expert in crafting professional narratives, write a concise "About Me" section.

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
        return `Experienced developer with expertise in ${input.programmingLanguages.join(', ')}. Passionate about building high-quality software.`;
      }
      return output;
    } catch (error) {
      console.error('Error generating About Me section:', error);
      return `Experienced developer with expertise in ${input.programmingLanguages.join(', ')}. Passionate about building high-quality software and contributing to the open-source community.`;
    }
  }
);

export async function generateAboutMeSection(
  input: GenerateAboutMeSectionInput
): Promise<GenerateAboutMeSectionOutput> {
  return generateAboutMeSectionFlow(input);
}
