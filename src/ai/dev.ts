'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-health-insights.ts';
import '@/ai/flows/get-breed-health-info.ts';
