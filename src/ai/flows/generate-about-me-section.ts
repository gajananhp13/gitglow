'use server';
/**
 * @fileOverview This flow generates a professional "About Me" narrative.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutMeSectionInputSchema = z.object({
  githubBio: z.string().describe('The user\'s GitHub bio.'),
  programmingLanguages: z.array(z.string()).describe('Frequent programming languages.'),
  contributionHistory: z.string().describe('Summary of contribution history.'),
});
export type GenerateAboutMeSectionInput = z.infer<typeof GenerateAboutMeSectionInputSchema>;

const GenerateAboutMeSectionOutputSchema = z.object({
  aboutMe: z.string().describe('The generated "About Me" section.')
});
export type GenerateAboutMeSectionOutput = z.infer<typeof GenerateAboutMeSectionOutputSchema>;

const generateAboutMePrompt = ai.definePrompt({
  name: 'generateAboutMePrompt',
  input: {schema: GenerateAboutMeSectionInputSchema},
  output: {schema: GenerateAboutMeSectionOutputSchema},
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_CIVIC_INTEGRITY', threshold: 'BLOCK_NONE' },
    ],
  },
  prompt: `Write a professional "About Me" narrative based on these details:

Bio: {{{githubBio}}}
Languages: {{#each programmingLanguages}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Contributions: {{{contributionHistory}}}

Narrative:`,
});

export async function generateAboutMeSection(input: GenerateAboutMeSectionInput): Promise<GenerateAboutMeSectionOutput> {
  return generateAboutMeSectionFlow(input);
}

const generateAboutMeSectionFlow = ai.defineFlow(
  {
    name: 'generateAboutMeSectionFlow',
    inputSchema: GenerateAboutMeSectionInputSchema,
    outputSchema: GenerateAboutMeSectionOutputSchema,
  },
  async (input) => {
    try {
      const {output} = await generateAboutMePrompt(input);
      if (!output) throw new Error('No output from AI');
      return output;
    } catch (error) {
      console.error('About Me generation failed. Details:', JSON.stringify(error));
      return {
        aboutMe: `I am a developer with a focus on ${input.programmingLanguages.join(', ')}. I'm passionate about writing clean, efficient code and building tools that help others.`
      };
    }
  }
);
