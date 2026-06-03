
'use server';

import { aiWasteSegregationGuidance } from '@/ai/flows/ai-waste-segregation-guidance';
import { evaluateRecyclingUpload } from '@/ai/flows/evaluate-recycling-uploads-for-green-points';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addComplaint, updateComplaintStatus as updateStatus, type Complaint } from '@/lib/complaints';
import { addPoints } from '@/lib/points';


const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const fileToDataURI = async (file: File) => {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
};

// State for Segregation Guidance
export type SegregationState = {
  binType: string | null;
  reasoning: string | null;
  error: string | null;
};

export async function getSegregationGuidance(prevState: SegregationState, formData: FormData): Promise<SegregationState> {
  const schema = z.object({
    photo: z
      .instanceof(File)
      .refine((file) => file.size > 0, 'Image is required.')
      .refine(
        (file) => file.size <= MAX_FILE_SIZE,
        `Max file size is 5MB.`
      )
      .refine(
        (file) => ALLOWED_FILE_TYPES.includes(file.type),
        'Only .jpg, .png, .webp, and .gif formats are supported.'
      ),
  });

  try {
    const validatedFields = schema.safeParse({ photo: formData.get('photo') });

    if (!validatedFields.success) {
      return {
        binType: null,
        reasoning: null,
        error: validatedFields.error.flatten().fieldErrors.photo?.[0] || 'Invalid input.',
      };
    }

    const { photo } = validatedFields.data;

    const photoDataUri = await fileToDataURI(photo);
    const result = await aiWasteSegregationGuidance({ photoDataUri });

    if (result === null || !result.binType || !result.reasoning) {
      return { binType: null, reasoning: null, error: 'Object not identified. Please use a different image.' };
    }
    
    revalidatePath('/segregation');
    return { binType: result.binType, reasoning: result.reasoning, error: null };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { binType: null, reasoning: null, error: errorMessage };
  }
}

// State for Rewards
export type RewardState = {
  greenPoints: number | null;
  wasteType: string | null;
  quantityEstimate: string | null;
  error: string | null;
};

export async function getRewardPoints(prevState: RewardState, formData: FormData): Promise<RewardState> {
  const schema = z.object({
    photo: z
      .instanceof(File)
      .refine((file) => file.size > 0, 'Image is required.')
      .refine((file) => file.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
      .refine(
        (file) => ALLOWED_FILE_TYPES.includes(file.type),
        'Only .jpg, .png, .webp, and .gif formats are supported.'
      ),
  });

  try {
    const validatedFields = schema.safeParse({
      photo: formData.get('photo'),
    });

    if (!validatedFields.success) {
      return {
        greenPoints: null,
        wasteType: null,
        quantityEstimate: null,
        error: validatedFields.error.flatten().fieldErrors.photo?.[0] || 'Invalid file.',
      };
    }

    const { photo } = validatedFields.data;
    
    const photoDataUri = await fileToDataURI(photo);
    const result = await evaluateRecyclingUpload({ photoDataUri });

    if (result === null) {
       return { greenPoints: null, wasteType: null, quantityEstimate: null, error: 'Object not identified. Please use a different image.' };
    }
    
    if (result.greenPoints && result.greenPoints > 0) {
        await addPoints(result.greenPoints);
    }

    revalidatePath('/rewards');
    revalidatePath('/'); // Revalidate home page to show updated points
    return { 
        greenPoints: result.greenPoints ?? 0,
        wasteType: result.wasteType ?? 'Unknown',
        quantityEstimate: result.quantityEstimate ?? 'N/A',
        error: null 
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during image evaluation.';
    return { greenPoints: null, wasteType: null, quantityEstimate: null, error: errorMessage };
  }
}


// State for Complaint Submission
type ComplaintState = {
  message: string | null;
  error: string | null;
};

export async function submitComplaint(prevState: ComplaintState, formData: FormData): Promise<ComplaintState> {
  const schema = z.object({
      description: z.string().min(10, 'Description must be at least 10 characters long.'),
      location: z.string().min(1, 'Location is required.'),
      photo: z.instanceof(File)
          .refine((file) => file.size > 0, 'Image is required.')
          .refine((file) => file.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
          .refine(
            (file) => ALLOWED_FILE_TYPES.includes(file.type),
            'Only .jpg, .png, .webp, and .gif formats are supported.'
          ),
    });

  try {
    const validatedFields = schema.safeParse({
      description: formData.get('description'),
      location: formData.get('location'),
      photo: formData.get('photo'),
    });

    if (!validatedFields.success) {
      const errors = validatedFields.error.flatten().fieldErrors;
      const errorMessages = Object.values(errors).flat();
      return {
        message: null,
        error: errorMessages[0] || 'Invalid input. Please check all fields.',
      };
    }
    
    const { photo, description, location } = validatedFields.data;

    // Convert photo to data URI and add to our mock database
    const photoDataUri = await fileToDataURI(photo);
    await addComplaint({ description, location, photoDataUri });

    // In a real app, you might trigger a notification to the relevant municipal officer.
    console.log('New Complaint Submitted and stored:', {
        description,
        location,
    });

    revalidatePath('/report');
    revalidatePath('/complaints'); // Revalidate the admin complaints page

    return { message: 'Your complaint has been successfully submitted and forwarded to the local authorities.', error: null };
  } catch (error) {
    return { message: null, error: 'An unexpected server error occurred. Please try again later.' };
  }
}

// Action to update complaint status
type UpdateStatusState = {
    message: string | null;
    error: string | null;
}

export async function updateComplaintStatus(prevState: UpdateStatusState, formData: FormData): Promise<UpdateStatusState> {
    const schema = z.object({
        id: z.string(),
        status: z.enum(['Pending', 'In Progress', 'Resolved']),
    });

    try {
        const validatedFields = schema.safeParse({
            id: formData.get('id'),
            status: formData.get('status'),
        });

        if (!validatedFields.success) {
            return { message: null, error: 'Invalid input.' };
        }

        const { id, status } = validatedFields.data;
        const updatedComplaint = await updateStatus(id, status);

        if (!updatedComplaint) {
            return { message: null, error: 'Complaint not found.' };
        }

        revalidatePath('/complaints');
        return { message: `Complaint #${id} status updated to ${status}.`, error: null };

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        return { message: null, error: errorMessage };
    }
}
