# 🚀 CodeLens AI – Intelligent AI-Powered Code Reviewer

CodeLens AI is an AI-powered code review web application that uses **Google Gemini AI** to analyze source code, detect bugs, identify potential security vulnerabilities, and suggest code optimizations. It provides real-time streaming feedback to help developers write cleaner, safer, and more efficient code.

## ✨ Features

- **Multi-Language Support:** Supports Python, Java, C, C++, JavaScript, TypeScript, Go, and SQL.
- **Bug Detection:** Identifies logical errors, coding mistakes, and potential runtime issues.
- **Security Analysis:** Highlights potential security vulnerabilities.
- **Code Optimization:** Suggests improvements in performance and readability.
- **Corrected Code:** Generates improved code with explanations.
- **Streaming Responses:** Displays AI-generated reviews progressively.
- **Input Validation:** Enforces a 20,000-character input limit.
- **Error Handling:** Provides visible feedback for API errors and invalid inputs.
- **Secure API Integration:** Keeps the Gemini API key on the backend.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React-based web framework |
| React.js | Frontend development |
| TypeScript | Type-safe development |
| Tailwind CSS | UI styling |
| Google Gemini API | AI-powered code analysis |
| Next.js API Routes | Backend integration |
| Server-Sent Events | Streaming AI responses |
| Vercel | Deployment |

## 🏗️ Project Structure

```text
codelens-ai/
│
├── public/
│
├── src/
│   └── app/
│       ├── api/
│       │   └── review/
│       │       └── route.ts
│       │
│       ├── page.tsx
│       ├── layout.tsx
│       └── globals.css
│
├── .env.local
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd codelens-ai
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Gemini API Key

Obtain an API key from [Google AI Studio](https://aistudio.google.com/api-keys).

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

**Important:** Never expose your API key in frontend code or commit `.env.local` to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## 🔄 Application Workflow

1. Select a programming language.
2. Paste your source code into the editor.
3. Click the **Review My Code** button.
4. The frontend sends the code to the Next.js backend.
5. The backend securely communicates with Google Gemini.
6. Gemini analyzes the submitted code.
7. The AI-generated review is streamed into the report panel.

## 📊 AI Code Review Analysis

CodeLens AI provides the following analysis:

- Code Summary
- Bugs and Correctness Issues
- Security Analysis
- Performance Optimization
- Code Quality and Readability
- Suggested Corrected Code

## 🚀 Deployment

The application can be deployed using **Vercel**.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure `GEMINI_API_KEY` and `GEMINI_MODEL` in environment variables.
4. Deploy the application.
5. Test the deployed application using real source code.

## 🔮 Future Enhancements

- Syntax-highlighted code editor.
- Downloadable code review reports.
- Multiple AI model support.
- Code quality scoring.
- Review history and user authentication.
- Automated code correction.

## 👩‍💻 Author

**Hanash Wanis A F**

B.Tech – Information Technology

## 📄 License

This project is developed for educational and learning purposes.
