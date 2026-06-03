'use server';
/**
 * @fileOverview An AI agent that helps users identify the correct waste bin for a photo of waste.
 *
 * - aiWasteSegregationGuidance - A function that handles the waste segregation process.
 * - AiWasteSegregationGuidanceInput - The input type for the aiWasteSegregationGuidance function.
 * - AiWasteSegregationGuidanceOutput - The return type for the aiWasteSegregationGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiWasteSegregationGuidanceInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of waste, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiWasteSegregationGuidanceInput = z.infer<typeof AiWasteSegregationGuidanceInputSchema>;

const AiWasteSegregationGuidanceOutputSchema = z.object({
  binType: z
    .string()
    .describe(
      'The type of waste bin to use, according to Swachh Bharat guidelines (Wet, Dry, or E-waste).'
    ),
  reasoning: z
    .string()
    .describe('The reasoning behind the bin type classification.'),
});
export type AiWasteSegregationGuidanceOutput = z.infer<typeof AiWasteSegregationGuidanceOutputSchema>;

// Simulated Image Search Tool
const imageSearchTool = ai.defineTool(
  {
    name: 'imageSearch',
    description: 'Search the web for information about an image.',
    inputSchema: z.object({
      image: z.string().describe('The image data URI to search for.'),
    }),
    outputSchema: z.object({
      description: z.string().describe('A description of the item found.'),
      material: z.string().describe('The primary material of the item.'),
    }),
  },
  async input => {
    // In a real application, this would use a real image search API.
    // For this demo, we'll return a simulated result.
    console.log('Simulating image search for:', input.image.substring(0, 50) + '...');
    return {
      description:
        'This appears to be a disposable coffee cup with a plastic lid.',
      material: 'Paper and Plastic',
    };
  }
);

export async function aiWasteSegregationGuidance(
  input: AiWasteSegregationGuidanceInput
): Promise<AiWasteSegregationGuidanceOutput | null> {
  return aiWasteSegregationGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiWasteSegregationGuidancePrompt',
  input: {schema: AiWasteSegregationGuidanceInputSchema},
  output: {schema: AiWasteSegregationGuidanceOutputSchema},
  tools: [imageSearchTool],
  prompt: `You are an AI assistant that helps users identify the correct waste bin for disposal, according to Swachh Bharat guidelines.

  First, use the imageSearchTool to identify the object in the photo and its material composition.
  
  Then, using the information from the search, classify the waste into one of the following categories: Wet, Dry, or E-waste.

  Explain your reasoning for the classification. Be brief.

  Here is the photo of the waste:
  {{media url=photoDataUri}}
  `,
});

const aiWasteSegregationGuidanceFlow = ai.defineFlow(
  {
    name: 'aiWasteSegregationGuidanceFlow',
    inputSchema: AiWasteSegregationGuidanceInputSchema,
    outputSchema: z.union([AiWasteSegregationGuidanceOutputSchema, z.null()]),
  },
  async input => {
    try {
      const {output} = await prompt(input);
      // The output is automatically validated against the output schema by Genkit.
      // If it's invalid, Genkit throws an error which will be caught below.
      return output;
    } catch (error) {
      console.error('Error in aiWasteSegregationGuidanceFlow:', error);
      // Return null on any error to ensure the server action can handle it gracefully.
      return null;
    }
  }
);
