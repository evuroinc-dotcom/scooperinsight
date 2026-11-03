// lib/labels.ts
import type { FoodContext, MedicationContext } from "./types";

const FOOD_FORMAT_LABELS: Record<FoodContext["format"], string> = {
  dry_only: "Dry feed only",
  dry_plus_home_cooked: "Dry feed + home-cooked topper",
  wet: "Wet food",
  raw_freeze_dried: "Raw / freeze-dried",
  prescription: "Prescription diet",
  mixed_other: "Mixed / other",
};

const MEDICATION_CATEGORY_LABELS: Record<MedicationContext["category"], string> = {
  antibiotic: "Antibiotic",
  gi_medication: "Gastrointestinal medication",
  anti_inflammatory: "Anti-inflammatory / pain medication",
  parasite_treatment: "Parasite treatment",
  other_prescription: "Other prescription",
  supplement_only: "Supplement only",
};

export function foodFormatLabel(context: Pick<FoodContext, "format"> | null): string {
  if (!context) return "No feeding routine on file";
  return FOOD_FORMAT_LABELS[context.format];
}

export function medicationLabel(context: Pick<MedicationContext, "category"> | null): string {
  if (!context) return "None active";
  return MEDICATION_CATEGORY_LABELS[context.category];
}