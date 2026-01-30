# Rate My CV

Rate My CV is an AI-powered application that helps job seekers optimize their resumes. By uploading a CV and a target job description, users receive a detailed analysis and actionable feedback powered by Google's Gemini AI.

## Features

- **AI Analysis**: Uses Google Gemini to analyze resumes against job descriptions.
- **Score & Feedback**: Provides a compatibility score and specific suggestions for improvement.
- **Modern UI**: built with Next.js and Tailwind CSS for a responsive and clean experience.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Engine**: [Google Gemini](https://deepmind.google/technologies/gemini/)
- **PDF Parsing**: `pdf-parse`

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- A Google Cloud Project with the Gemini API enabled

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd rate-my-cv
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```bash
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1. Paste or upload your CV content.
2. Paste the job description you are applying for.
3. Click "Analyze" to get your compatibility score and feedback.

## License

This project is open-source and available under the [MIT License](LICENSE).
