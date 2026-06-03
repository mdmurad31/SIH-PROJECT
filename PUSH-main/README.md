# Swachh Sahayak

This is a Next.js project for Swachh Sahayak, a smart waste management solution for Indian cities.

## Running Locally

To get started with the project on your local machine, follow these steps:

### 1. Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### 2. Set up Environment Variables

The project uses Genkit for its AI features, which requires an API key for Google's Gemini models.

1.  Create a new file named `.env` in the root of the project.
2.  Add your API key to the `.env` file like this:

    ```
    GEMINI_API_KEY=your_api_key_here
    ```

    You can obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 3. Install Dependencies

Open your terminal in the project's root directory and run the following command to install all the necessary packages:

```bash
npm install
```

### 4. Run the Development Server

Once the installation is complete, you can start the local development server:

```bash
npm run dev
```

This will start the application, and you can view it in your browser at [http://localhost:9002](http://localhost:9002).

The app will automatically reload if you make any changes to the code.
