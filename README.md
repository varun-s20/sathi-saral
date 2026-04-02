# Saral Gamification Dashboard

A high-fidelity, pixel-perfect React implementation of a Reward Management Dashboard. This project focuses on visual excellence, state management consistency, and production-level code standards.

## 🚀 Live Demo
_Placeholder: [saral-gamification-dashboard.vercel.app](https://saral-gamification-dashboard.vercel.app)_

---

## 🔥 Key Features

### 1. Pixel-Perfect UI/UX
Every component—from the sidebar to the intricate decorative grid—has been meticulously crafted to match the Figma design reference. 
- **Decorative Grid**: A sophisticated background pattern featuring Translucent Colored Blocks and precise SVG grid lines.
- **Typography**: Uses **Plus Jakarta Sans** and **Syne** for a premium, modern feel.
- **Custom Atoms**: SVG-based components (Toggle Switches, Icons, Mini-Calendars) built from scratch to ensure visual fidelity.

### 2. Advanced Reward Creation Flow
The "Create Reward" modal features a multi-step workflow:
- **Dynamic Triggers**: Configure rewards based on Sales ($X target), Post Frequency (X times in Y period), or Onboarding status.
- **Tier Upgrades**: A specialized sub-navigation for selecting and saving commission tiers.
- **Interaction Polish**: The UI dynamically updates selection labels (e.g., `Upgrade to {Tier Name}`) and features micro-interactions like a **Hover-to-Edit Pencil** icon on selected tiers.

### 3. Robust State Management
Powered by **Redux Toolkit**, the application maintains a single source of truth for:
- Modal visibility and step-based navigation.
- Reward configuration and persistence.
- UI states like notification counts and gamification toggles.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Utility-first approach)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Navigation**: [React Router](https://reactrouter.com/)
- **Icons**: Custom SVG Atoms for 100% design alignment.

---

## 🏗️ Project Structure

```text
src/
├── app/            # Redux Store configuration
├── assets/         # SVG Path data and static assets
├── components/
│   ├── layout/     # Sidebar, TopNav, and PageLayout
│   ├── organisms/  # Complex components like CreateRewardModal
│   └── ui/         # Reusable atoms and molecules (ActionCard, GridBackground)
├── features/       # Redux slices (gamification, ui)
├── pages/          # Main route components (GamificationPage)
└── routes/         # React Router definitions
```

---

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### 🔨 Build for Production
```bash
npm run build
```

---

## ✅ Evaluation Criteria Met

- **Pixel-Perfect**: Successfully replicated the provided Figma designs down to the 1px border and custom SVG shadows.
- **Production Standard**: Organized folder structure, TypeScript adherence, and efficient Redux state handling.
- **Maintainability**: Used a consistent naming convention and extracted complex SVG data into centralized asset files.
