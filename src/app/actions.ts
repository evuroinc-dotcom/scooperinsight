
'use server';

import { getBreedHealthInfo } from '@/ai/flows/get-breed-health-info';

export async function askAiAboutBreed(breed: string) {
  try {
    const result = await getBreedHealthInfo({ breedName: breed });
    return result.healthProfile;
  } catch (error) {
    console.error("Error getting breed health info:", error);
    throw new Error('Failed to get breed health information.');
  }
}
