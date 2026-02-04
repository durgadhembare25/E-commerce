
# OmniSuggest AI Recommender

An advanced e-commerce recommendation system built with React, Tailwind CSS, and Google's Gemini AI.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [NPM](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)

### Installation

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Install the dependencies:
   ```bash
   npm install
   ```

### Configuration

1. Create a `.env` file in the root directory.
2. Add your Google Gemini API key:
   ```env
   VITE_API_KEY=your_actual_key_here
   ```

### Running the App

Start the development server:
```bash
npm run dev
```
The app will open automatically in your browser at `http://localhost:3000`.

## Features
- **AI Recommendations**: Personalized product suggestions using Gemini 3 Flash.
- **Dynamic Analytics**: Dashboard showing Precision, Recall, and NDCG metrics.
- **Behavior Tracking**: Real-time simulation of user history influence on AI logic.
- **Responsive UI**: Built with Tailwind CSS and Lucide-React.
