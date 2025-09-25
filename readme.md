# LLM-Powered Place Finder Chatbot

A web-based chatbot that uses a locally-run Large Language Model (Llama 3 via Ollama) to understand natural language requests for places and displays results on an interactive Google Map.

---

## Overview

This project demonstrates how to combine a local LLM with external APIs to build an intelligent application. Users can enter queries like:

The chatbot parses the request, extracts a structured search query, finds relevant locations using the Google Maps API, and presents them in the chat interface with an interactive map.

---

## Features

- Natural language understanding with Llama 3 (via Ollama)
- Interactive map display with Google Maps
- Each result shows its own map and detailed info (name, address, rating, open status)
- Responsive chat interface (HTML, CSS, JavaScript)
- Secure backend (Node.js) for API calls and key management
- Local LLM processing for privacy

---

## Architecture

The app uses a client-server model:

1. **Frontend:** User sends a message, which is sent to the backend.
2. **Backend:** Receives the prompt, uses Ollama (Llama 3) to extract a search query, calls Google Maps Places API, and returns results.
3. **Frontend:** Displays results with an interactive map and markers.

---

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **LLM:** Llama 3 (via Ollama)
- **APIs:** Google Maps JavaScript API, Google Maps Places API
- **Dependencies:** axios, dotenv, express

---

## Getting Started

### Prerequisites

- Node.js: [Download](https://nodejs.org/)
- Ollama: [Download](https://ollama.com/)

### 1. Set Up Llama 3

```sh
ollama run llama3
```

### 2. Clone the Repository

```sh
git clone https://github.com/your-username/llm-maps-project.git
cd llm-maps-project
```

### 3. Install Dependencies

```sh
npm install
```

### 4. Configure Environment Variables

- Get a Google Maps API key ([instructions](https://developers.google.com/maps/documentation/javascript/get-api-key)).
- Enable Maps JavaScript API and Places API.
- Create a `.env` file:

    ```

    GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY
    PORT=3030 # or your preferred port
    ```

**You no longer need to add your API key to the HTML.**
The Google Maps API key is now securely loaded from the backend. The frontend fetches the key and injects the Maps script dynamically.

### 5. Run the Server

```sh
node server.js
```

Visit [http://localhost:3030](http://localhost:3030) (or your configured port) to start chatting.

---

## Assumptions & Key Decisions

- Ollama is used for local LLM hosting.
- API keys are managed via `.env` and served securely from the backend (never exposed in HTML).
- Simple architecture with Vanilla JS and minimal Node.js server.

---

## UI Improvements

- Each place result now displays its own map and details for better clarity.
- Location details are always visible with improved text color for readability.
