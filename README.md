# Powiat Tucholski AI Assistant - Backend

A lightweight Node.js/Express backend that serves as an AI chatbot for the tucholski.pl website, using the Gemini API.

## Features
- **Express Server**: Fast and minimal web API.
- **Gemini API Integration**: Uses `@google/genai` with the `gemini-2.5-flash-lite` model.
- **System Instructions**: Behavior loaded from `system_instructions.txt` to keep the assistant focused strictly on Powiat Tucholski topics.
- **Stateless Chat**: Processes individual messages out-of-the-box (conversation history can be added on the frontend by sending previous context).

## Requirements
- Node.js (v18+)
- A Gemini API key

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Make sure you have a `.env` file in the root directory containing:
   ```env
   PORT=3003
   API_KEY=your_gemini_api_key_here
   ```

3. **Start the server:**
   ```bash
   node index.js
   ```
   The server will start at `http://localhost:3003` (or the port defined in `.env`).

## API Endpoints

### 1. Chat
- **URL**: `/api/chat`
- **Method**: `POST`
- **Description**: Sends a user message to the Gemini API and returns the generated content.
- **Request Body (JSON):**
  ```json
  {
    "message": "W jakich godzinach pracuje Starostwo Powiatowe?"
  }
  ```
- **Response (JSON):**
  ```json
  {
    "reply": "Godziny otwarcia Starostwa Powiatowego:\n\nPoniedziałek: 7:30 – 16:30\nWtorek – Czwartek: 7:30 – 15:30\nPiątek: 7:30 – 14:30\n\nSzczegóły: https://bip.tucholski.pl/artykuly/starostwo-powiatowe"
  }
  ```

### 2. Ping Healthcheck
- **URL**: `/api/ping`
- **Method**: `GET`
- **Description**: Simple ping endpoint to verify the server is running.
- **Response (JSON):**
  ```json
  {
    "message": "Pong!"
  }
  ```
