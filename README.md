# Text Classification API

A Node.js microservice that uses Google's Gemini 1.5 Flash AI to classify text into categories: **Complaint**, **Query**, **Feedback**, or **Other**.

## Features
-   Fast and reliable text classification.
-   Layered architecture (Controller-Service).
-   Seamless integration with Google Gemini AI.
-   Robust error handling and JSON cleaning.

## Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd assignment-1
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Variables**:
    Create a `.env` file in the root directory and add your Gemini API Key:
    ```env
    GEMINI_API_KEY=your_api_key_here
    PORT=3000
    ```

4.  **Run the server**:
    ```bash
    npm start
    ```
    *(Note: Ensure you have "start": "node server.js" in your package.json scripts, or run `node server.js` directly)*

## API Usage

### Classify Text
-   **URL**: `/api/classify`
-   **Method**: `POST`
-   **Body**:
    ```json
    {
      "text": "The delivery was late and the box was damaged."
    }
    ```
-   **Success Response**:
    ```json
    {
      "category": "Complaint",
      "confidence": 0.98
    }
    ```

## Logic and Working
For a detailed explanation of the project logic, architecture, and data flow, please refer to the `logic_explanation.pdf` or the walkthrough provided in the repository.
