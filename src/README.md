# ScooperInsight ® — Health Insights in Every Scoop

ScooperInsight ® is a veterinary-grade health intelligence platform hosted at **scooperleash.com**. It utilizes Near-Infrared (NIR) technology to revolutionize pet health monitoring, analyzing a dog's waste to provide real-time metabolic and hydration insights.

## Official Repository
The source code for this platform is maintained at: [https://github.com/evuroinc-dotcom/scooperinsight](https://github.com/evuroinc-dotcom/scooperinsight)

## Git Setup Instructions
To synchronize your local environment with the official repository, run the following commands in your terminal:

```bash
git remote add origin https://github.com/evuroinc-dotcom/scooperinsight
git push -u origin scooper
```

## Key Features

- **Simulated NIR Scan Pipeline:** A high-fidelity animated demonstration of the 128-band NIR data flow from hardware to cloud.
- **AI-Powered Metabolic Insights:** Powered by Genkit and Gemini 2.5 Flash to generate clinical health reports based on spectral markers.
- **Nutritional Blueprint:** Strictly typed macro-nutrient distribution (Protein, Fat, Carbs) visualized with technical Recharts components.
- **Downloadable Wellness Journals:** Export generated health reports as professionally formatted PDFs for veterinarians.
- **Breed-Aware Intelligence:** Specialized health profiles for over 200 dog breeds with interactive AI-assisted lookups.

## Technical Architecture

- **Domain:** scooperleash.com
- **Framework:** Next.js (App Router)
- **Data Layer:** MongoDB Atlas (Real-time synchronization)
- **AI Layer:** Genkit with Gemini 2.5 Flash
- **Hardware Bridge:** Web Bluetooth (BLE) for NIR matrix capture
- **Styling:** Tailwind CSS & ShadCN UI

## Privacy & Safety
ScooperInsight ® is designed with privacy-first principles. Data is only collected during user-initiated scan events. Generated insights are informational and are not a substitute for professional veterinary advice.

---
© 2026 ScooperInsight ® INC · scooperleash.com
