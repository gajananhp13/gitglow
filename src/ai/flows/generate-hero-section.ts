'use server';
/**
 * @fileOverview This file defines a Genkit flow to generate a compelling developer headline and a concise professional summary for a user's portfolio hero section.
 *
 * - generateHeroSection - A function that handles the AI generation process for the hero section.
 * - AiGeneratedHeroSectionInput - The input type for the generateHeroSection function.
 * - AiGeneratedHeroSectionOutput - The return type for the generateHeroSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RepositorySchema = z.object({
  name: z.string().describe('The name of the repository.'),
  description: z.string().nullable().describe('A brief description of the repository.'),
  topics: z.array(z.string()).describe('List of topics associated with the repository.'),
  languages: z.record(z.number()).describe('Languages used in the repository with byte counts.'),
});

const AiGeneratedHeroSectionInputSchema = z.object({
  name: z.string().describe("The user's full name from GitHub."),
  bio: z.string().nullable().describe("The user's GitHub bio."),
  company: z.string().nullable().describe("The user's GitHub company."),
  location: z.string().nullable().describe("The user's GitHub location."),
  website: z.string().nullable().describe("The user's personal website URL."),
  email: z.string().nullable().describe("The user's public email address."),
  repositories: z.array(RepositorySchema).describe("A list of the user's public repositories, including their names, descriptions, and topics."),
});
export type AiGeneratedHeroSectionInput = z.infer<typeof AiGeneratedHeroSectionInputSchema>;

const AiGeneratedHeroSectionOutputSchema = z.object({
  headline: z.string().describe('A compelling, concise developer headline.'),
  summary: z.string().describe('A concise, professional summary highlighting skills. Max 3-4 sentences.'),
});
export type AiGeneratedHeroSectionOutput = z.infer<typeof AiGeneratedHeroSectionOutputSchema>;

const aiGeneratedHeroSectionPrompt = ai.definePrompt({
  name: 'aiGeneratedHeroSectionPrompt',
  input: {schema: AiGeneratedHeroSectionInputSchema},
  output: {schema: AiGeneratedHeroSectionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling personal branding for developers.

---
GitHub Profile Information:

Name: {{{name}}}
{{#if bio}}Bio: {{{bio}}}{{/if}}
{{#if company}}Company: {{{company}}}{{/if}}
{{#if location}}Location: {{{location}}}{{/if}}
{{#if website}}Website: {{{website}}}{{/if}}
{{#if email}}Email: {{{email}}}{{/if}}

Key Public Repositories:
{{#each repositories}}
- Name: {{{name}}}
{{#if description}}  Description: {{{description}}}{{/if}}
{{#if topics}}  Topics: {{#each topics}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}
{{/each}}

---
Generate a developer headline and summary.`,
});

const aiGeneratedHeroSectionFlow = ai.defineFlow(
  {
    name: 'aiGeneratedHeroSectionFlow',
    inputSchema: AiGeneratedHeroSectionInputSchema,
    outputSchema: AiGeneratedHeroSectionOutputSchema,
  },
  async (input) => {
    try {
      const {output} = await aiGeneratedHeroSectionPrompt(input);
      if (!output) {
        return {
          headline: `${input.name} | Software Engineer`,
          summary: `Highly motivated developer specializing in building modern web applications. Passionate about open source and continuous learning.`
        };
      }
      return output;
    } catch (error) {
      console.error('Error generating Hero section:', error);
      return {
        headline: `${input.name} | Software Engineer`,
        summary: `Highly motivated developer specializing in building modern web applications. Passionate about open source and continuous learning.`
      };
    }
  }
);

export async function generateHeroSection(input: AiGeneratedHeroSectionInput): Promise<AiGeneratedHeroSectionOutput> {
  return aiGeneratedHeroSectionFlow(input);
}
