# Welcome to MyProject

## How can I edit this code?

There are several ways of editing your application.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## AI recommendation feature

The app now includes a serverless AI recommendation flow for design patterns.

- Provider: Google Gemini
- Purpose: analyze a user's software problem description and recommend one of the existing design patterns already available in the app
- Flow: the frontend sends the problem to the Netlify function at /.netlify/functions/recommendPattern, which calls Gemini and validates the returned pattern ID against the local design pattern dataset
- Fallback: if the AI request fails, times out, or returns an invalid pattern, the existing rule-based keyword matcher is used
- Required environment variable: GEMINI_API_KEY

To run locally with the AI feature enabled, add GEMINI_API_KEY to your environment before starting Netlify Dev or deploying the app.
