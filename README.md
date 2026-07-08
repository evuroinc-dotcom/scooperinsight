# ScooperInsight — Health Insights in Every Scoop

ScooperInsight (formerly EvuroPet) is a veterinary-grade health intelligence platform hosted at **scooperleash.com**. It utilizes Near-Infrared (NIR) technology to revolutionize pet health monitoring, simulating a device that analyzes a dog's waste to provide real-time metabolic and hydration insights.

## Official Domain
The platform is accessible at: [https://www.scooperleash.com](https://www.scooperleash.com)

## Key Features

- **Simulated NIR Scan Pipeline:** A high-fidelity animated demonstration of the 128-band NIR data flow from hardware to cloud.
- **AI-Powered Metabolic Insights:** Powered by Genkit and Gemini 2.5 Flash to generate clinical health reports based on spectral markers.
- **Nutritional Blueprint:** strictly typed macro-nutrient distribution (Protein, Fat, Carbs) visualized with technical Recharts components.
- **Downloadable Wellness Journals:** Export generated health reports as professionally formatted PDFs for veterinarians.
- **Breed-Aware Intelligence:** Specialized health profiles for over 200 dog breeds with interactive AI-assisted lookups.

## Technical Architecture

- **Domain:** scooperleash.com
- **Framework:** Next.js (App Router)
- **Data Layer:** Firebase Firestore (Real-time synchronization)
- **AI Layer:** Genkit with Gemini 2.5 Flash
- **Hardware Bridge:** Web Bluetooth (BLE) for NIR matrix capture
- **Styling:** Tailwind CSS & ShadCN UI

## Getting Started

Follow these instructions to get a local copy up and running for development.

### Prerequisites

- Node.js (version 20 or later)
- Firebase CLI (`npm install -g firebase-tools`)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/scooper-insight.git
    cd scooper-insight
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env.local` file:
    ```env
    NEXT_PUBLIC_FIREBASE_CONFIG='{...}'
    GEMINI_API_KEY="YOUR_KEY"
    ```

4.  **Run Development Server:**
    ```bash
    npm run dev
    ```

## Privacy & Safety
ScooperInsight is designed with privacy-first principles. Data is only collected during user-initiated scan events. Generated insights are informational and are not a substitute for professional veterinary advice.

---
© 2026 EVURO INC · scooperleash.com
