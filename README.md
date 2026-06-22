# GreenVerse 🌍

🚀 **Live Deployment:** [https://incomparable-travesseiro-e322f7.netlify.app](https://incomparable-travesseiro-e322f7.netlify.app)

> A premium voxel-style sustainability platform built to help users Understand, Track, and Reduce their carbon footprint through gamified personalized insights.

![GreenVerse Architecture](./architecture.png) *Placeholder for Architecture Diagram*

## 💡 Problem Statement

The challenge was to answer four critical questions for users regarding sustainability:
1. What is my footprint?
2. Why is it high?
3. How can I reduce it?
4. Am I improving?

GreenVerse solves this by tracking carbon data, breaking it down visually, providing dynamic AI-driven recommendations based directly on the user's highest emissions, and allowing users to simulate future impact before taking action.

---

## 🛠️ Features & Hackathon Criteria Alignment

### 1. Smart Assistant Logic & Recommendation Engine
Our AI Recommendation Engine (`src/services/recommendationEngine.ts`) processes the user's specific footprint profile. Instead of random generic advice, it triggers logical thresholds:
- **IF** Transport > 30% **THEN** recommend Public Transit.
- **IF** Food > 20% **THEN** recommend Plant-Based Meals.

Each recommendation explains the *Reason*, *Impact Score*, *Difficulty*, and *Quantifiable Estimated Savings* (e.g., "Switching to transit saves 22kg CO2").

### 2. Gamification: Daily Quests & World Evolution
- **Daily Eco Quest Widget:** Dynamically generates a quest for the user based on their highest emission category (e.g., if Food is high, quest = "Have a plant-based lunch").
- **World Evolution:** The voxel interface grows from "Bare Earth" to "Green Paradise" as users achieve their carbon reduction goals.

### 3. Security & Validation
Built with strict typed input validation using `Zod` (`src/utils/validation.ts`) to ensure data integrity. Handled edge cases where calculations could potentially return `NaN` or negative emissions. 

### 4. Code Quality & Architecture
- Structured completely in **TypeScript**.
- Reusable UI Components (`StatCard`, `Badge`, `GoalTracker`).
- Dedicated `features/`, `services/`, and `tests/` directories.
- Highly optimized using `React.memo`, `useMemo`, and Route-level `React.lazy()` Code Splitting.

### 5. Robust Testing Suite
Configured with **Vitest** and **React Testing Library**. Unit tests verify the math of the Carbon Calculator and the logic thresholds of the Recommendation Engine.

### 6. Accessibility (A11y)
Fully accessible UI components including:
- Complete keyboard navigation with high-contrast `focus:ring-4` states.
- Semantic HTML (`<main>`, `<aside>`).
- Comprehensive `aria-label` and `aria-current` tagging.
- Accessible color contrast ratios.

---

## 🏗️ Architecture Flow

```mermaid
graph TD;
    A[User Inputs] -->|Validated via Zod| B(Carbon Calculator);
    B --> C{Recommendation Engine};
    B --> D[Dashboard Analytics];
    C -->|Calculates highest impact| E[Personalized Daily Quests];
    C -->|Provides logic/reasoning| F[EcoBot AI Advisor];
    F --> G[Simulator];
    G -->|Project future savings| H[World Evolution Unlock];
```

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Run the Vitest test suite
npm run test

# Start the application
npm run dev
```

Built with ❤️ for a greener future.
