# 🚀 Modern Developer Portfolio Template

A sleek, high-performance, and fully customizable portfolio template designed for developers. Built with **React**, **TypeScript**, **Tailwind CSS**, and powered by **Google Gemini AI** for an interactive chatbot experience.

## ✨ Features

- **🎨 Modern UI/UX**: Clean, responsive design with a dark theme and smooth animations.
- **🤖 AI Chatbot**: Integrated Gemini AI assistant ("DevBot") that answers questions about your skills and experience.
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and production builds.
- **📱 Fully Responsive**: Looks great on mobile, tablet, and desktop.
- **📊 Data Visualization**: Interactive skills chart using Recharts.
- **📝 Easy Customization**: All content is centralized in a single configuration file.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **AI**: Google Generative AI SDK (Gemini)
- **Charts**: Recharts

## 🚀 Getting Started

Follow these steps to get your portfolio up and running locally.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Google Gemini API Key (Get one [here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nigelberewere/developer-portfolio-website.git
   cd developer-portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## ⚙️ Customization

You can personalize the entire portfolio by editing a single file: `constants.ts`.

1. Open `constants.ts`.
2. Update the following sections with your own data:
   - **`HERO_STRINGS`**: Your titles (e.g., "Full Stack Dev", "UI Designer").
   - **`PROJECTS`**: Add your own projects with images and links.
   - **`EXPERIENCE`**: Your work history.
   - **`SKILLS_DATA`**: Adjust the values for the skills chart.
   - **`SYSTEM_INSTRUCTION`**: Customize the AI persona and the context it knows about you (change "Alex Doe" to your name!).

## 📦 Deployment

This project is optimized for deployment on platforms like **Vercel**, **Netlify**, or **GitHub Pages**.

### Build for production
```bash
npm run build
```

## 📄 License

This project is licensed under the MIT License - feel free to use it for your own portfolio!
