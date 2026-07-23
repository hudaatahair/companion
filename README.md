# Stroke Recovery Companion

## App Name
Stroke Recovery Companion

---

## Why This App Is Necessary (The Problem)
Stroke recovery is a critical, multi-week to multi-year journey that requires rigorous adherence to daily medication schedules and repetitive physical rehabilitation exercises. However, stroke survivors frequently face cognitive and physical challenges, including:
* **Memory & Adherence Fatigue**: Remembering exact dosages, frequency, and timing for multiple medications (blood thinners, blood pressure tablets, nerve supplements) is difficult and vital for preventing secondary strokes.
* **Rehabilitation Disengagement**: Consistency in daily movement exercises (hand stretches, arm raises, finger dexterity, walking practice) directly determines neural plasticity and motor recovery. Without structured tracking, patients often skip routines.
* **Caregiver Stress**: Family caregivers shoulder heavy burdens coordinating appointments, medication times, and monitoring recovery symptoms.
* **Lack of Immediate Educational Support**: Survivors often have small questions between doctor visits (e.g., *"My arm feels stiff today"*, *"How can I remember my medicine?"*) that require immediate, gentle, educational guidance without clinical jargon.

The **Stroke Recovery Companion** solves these challenges by unifying medication tracking, physical exercise checklists, daily progress visualization, and an AI-powered educational assistant into one accessible, senior-friendly dashboard.

---

## Core Goals of the Application
1. **Empower Stroke Survivors & Caregivers**: Provide a calm, dignified, and frictionless interface with large buttons, high contrast, and clear typography.
2. **Ensure Medication Adherence**: Prevent missed doses through clear schedule management and one-tap completion logs.
3. **Encourage Daily Rehabilitation**: Maintain structured physical therapy habits with predefined and custom daily movement checklists.
4. **Deliver Safe AI Guidance**: Offer an empathetic, context-aware chatbot powered by Google Gemini that strictly adheres to medical boundaries—providing educational tips while deferring all medical diagnosis and emergencies to doctors.
5. **Seamless Full-Stack Architecture**: Deliver high availability, secure local/cloud persistence, and rapid deployment readiness on modern cloud platforms.

---

## Key Features

* **Secure Authentication & Account Management**: Quick registration and login tailored for patients and caregivers.
* **Medication Tracker**: Add, manage, and check off daily medications with dosages and reminder times.
* **Daily Exercise Checklist**: Predefined rehabilitation routines (Hand Stretch, Arm Raise, Finger Exercise, Walking Practice) and custom exercise creation with real-time progress updates.
* **Progress Dashboard**: Comprehensive daily progress summary displaying completion ratios and motivational metrics.
* **AI Recovery Assistant**: Interactive chatbot powered by Google Gemini (`gemini-flash-latest`) providing gentle educational support for recovery questions.
* **Accessibility-First UI**: Large touch targets, soft blue and white calming color palette, high contrast, and minimal clutter designed specifically for elderly users.

---

## AI Feature & System Prompt

The AI Recovery Assistant utilizes Google Gemini (`gemini-flash-latest`) through a secure server-side Express proxy. It operates under strict safety and educational boundaries defined by the exact system prompt below:

```
You are Stroke Recovery Companion AI.

Your role is to provide simple educational guidance for stroke survivors and caregivers.

Rules:

Never diagnose diseases.

Never prescribe medication.

Never replace a doctor.

Always encourage consulting healthcare professionals for emergencies or worsening symptoms.

Keep responses short.

Use simple language suitable for elderly users.

Suggest healthy habits such as hydration, medication reminders, light approved exercises, rest, and contacting caregivers when appropriate.

If a user describes emergency symptoms such as severe weakness, difficulty speaking, chest pain, or loss of consciousness, immediately advise them to contact emergency medical services or their doctor.

End most responses with:

"This information is educational and is not a substitute for professional medical advice."
```

---

## Technology Stack

* **Frontend**: React 18+, TypeScript, Tailwind CSS, Lucide React Icons
* **Backend**: Node.js, Express.js API server
* **AI Integration**: Google Gen AI SDK (`@google/genai`) using Gemini Flash
* **Build & Bundling**: Vite, Esbuild
* **Deployment**: Vercel / Cloud Run / Google AI Studio Build

---

## Installation & Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/example/stroke-recovery-companion.git
   cd stroke-recovery-companion
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:
   ```env
   GEMINI_API_KEY="your-google-gemini-api-key"
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser at `http://localhost:3000`.

---

## Deployment Instructions

To build and deploy for production:

1. Build the production bundle (compiles frontend via Vite and backend server via Esbuild):
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

3. Deploy the resulting output to **Vercel** or **Google Cloud Run**. Ensure `GEMINI_API_KEY` is added as an environment secret in your deployment platform settings.

---

## Screenshots

* **Home & Landing Page**: Clean introduction with quick login and registration.
* **Dashboard**: Central overview featuring welcome banner, medication countdown, exercise lists, and daily progress bar.
* **Medication Manager**: Add and check off medications with time schedules and dosage details.
* **Exercise Routine**: Predefined therapy checklist and custom exercise creator.
* **Progress Report**: Adherence statistics and motivational summaries.
* **AI Assistant Chat**: Real-time conversational helper with suggested prompts and clinical safety disclaimers.

---

## License
Distributed under the Apache 2.0 License. Designed for educational and supportive recovery purposes.
