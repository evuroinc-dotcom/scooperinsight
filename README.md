# EvuroPet - Health Insights in Every Scoop

EvuroPet is a conceptual web application demonstrating how Near-Infrared (NIR) technology could revolutionize pet health monitoring. This Next.js application simulates a device that analyzes a dog's waste to provide real-time, veterinary-grade health insights. The project showcases features like AI-generated PDF journals, breed-aware insights, historical trend analysis, and downloadable reports, all while prioritizing user privacy.

## Key Features

- **Simulated NIR Scan:** A multi-stage animated demonstration showing the process from scooping to analysis and insight generation.
- **AI-Powered Health Insights:** Uses Genkit and the Gemini API to generate a detailed health report based on simulated scan data, including breed-aware insights and historical trends.
- **Downloadable PDF Reports:** Export generated health reports as PDFs to easily share with a veterinarian.
- **Simulated Portals:** Mockups of a Pet Owner portal for managing jobs and a Dog Walker portal for viewing schedules.
- **AI Breed Information:** An interactive feature allowing users to ask an AI for health information on over 200 dog breeds, with information sourced from dogtime.com.
- **Modern Tech Stack:** Built with Next.js, React, TypeScript, Tailwind CSS, and ShadCN UI for a responsive and modern user experience.

## Privacy & Safety by Design

- **No Continuous Monitoring:** Data is collected only during discrete, user-initiated scan events.
- **Local-First Option:** A local-only mode is supported, and cloud sync is optional.
- **Informational Reports:** Generated insights are for informational purposes and are not a substitute for professional medical advice.

## Feature Tiers

This application demonstrates features that could be offered across two subscription tiers:

### Free Tier
- Handle display
- App dashboard
- Basic metrics

### Premium Tier
- AI-generated PDF journals
- Breed-aware insights
- Historical trends analysis
- Browser-downloadable reports

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit) (with Google's Gemini model)
- **Deployment:** Ready for Vercel, Netlify, or [Firebase App Hosting](https://firebase.google.com/docs/app-hosting)

---

## Getting Started

Follow these instructions to get a local copy up and running for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or later)
- `npm` or `yarn`

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/evuro-pet.git
    cd evuro-pet
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    - Create a new file named `.env.local` in the root of the project.
    - Add your Gemini API key to the `.env.local` file.

    ```env
    # .env.local

    # Gemini API Key (for Genkit)
    # Get one from Google AI Studio: https://aistudio.google.com/app/apikey
    GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
    ```

### Running the Application

Once the setup is complete, you can run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
