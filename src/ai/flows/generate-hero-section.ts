'use server';
/**
 * @fileOverview This file defines a Genkit flow to generate a compelling developer headline and a professional summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RepositorySchema = z.object({
  name: z.string().describe('The name of the repository.'),
  description: z.string().nullable().describe('A brief description of the repository.'),
  topics: z.array(z.string()).describe('List of topics associated with the repository.'),
});

const AiGeneratedHeroSectionInputSchema = z.object({
  name: z.string().describe("The user's full name."),
  bio: z.string().nullable().describe("The user's bio."),
  company: z.string().nullable().describe("The user's company."),
  location: z.string().nullable().describe("The user's location."),
  website: z.string().nullable().describe("The user's website URL."),
  email: z.string().nullable().describe("The user's email address."),
  repositories: z.array(RepositorySchema).describe("List of public repositories."),
});
export type AiGeneratedHeroSectionInput = z.infer<typeof AiGeneratedHeroSectionInputSchema>;

const AiGeneratedHeroSectionOutputSchema = z.object({
  headline: z.string().describe('A compelling, concise developer headline.'),
  summary: z.string().describe('A concise, professional summary highlighting skills. Max 3 sentences.'),
});
export type AiGeneratedHeroSectionOutput = z.infer<typeof AiGeneratedHeroSectionOutputSchema>;

const aiGeneratedHeroSectionPrompt = ai.definePrompt({
  name: 'aiGeneratedHeroSectionPrompt',
  input: {schema: AiGeneratedHeroSectionInputSchema},
  output: {schema: AiGeneratedHeroSectionOutputSchema},
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_CIVIC_INTEGRITY', threshold: 'BLOCK_NONE' },
    ],
  },
  prompt: `You are an expert copywriter for developers. Create a headline and summary based on this profile:

Name: {{{name}}}
{{#if bio}}Bio: {{{bio}}}{{/if}}
{{#if company}}Company: {{{company}}}{{/if}}
{{#if location}}Location: {{{location}}}{{/if}}
{{#if website}}Website: {{{website}}}{{/if}}
{{#if email}}Email: {{{email}}}{{/if}}

Key Repositories:
{{#each repositories}}
- {{{name}}}: {{{description}}}
{{/each}}

Return a JSON object with a 'headline' and a 'summary'.`,
});

export async function generateHeroSection(input: AiGeneratedHeroSectionInput): Promise<AiGeneratedHeroSectionOutput> {
  return generateHeroSectionFlow(input);
}

const generateHeroSectionFlow = ai.defineFlow(
  {
    name: 'generateHeroSectionFlow',
    inputSchema: AiGeneratedHeroSectionInputSchema,
    outputSchema: AiGeneratedHeroSectionOutputSchema,
  },
  async (input) => {
    try {
      const {output} = await aiGeneratedHeroSectionPrompt(input);
      if (!output) throw new Error('No output from AI');
      return output;
    } catch (error: any) {
      console.error('Hero generation failed:', error?.message || 'Unknown error');
      return {
        headline: `${input.name} | Software Engineer`,
        summary: `Passionate developer committed to building scalable applications and contributing to the global developer community.`
      };
    }
  }
);
