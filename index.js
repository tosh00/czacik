require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const port = process.env.PORT || 3003;

// Initialize the Gemini client
// Note: We're using API_KEY to match the .env file
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'statics')));

// System instruction (Context for the chatbot)
const instructionsPath = path.join(__dirname, 'system_instructions.txt');
const SYSTEM_INSTRUCTION = fs.readFileSync(instructionsPath, 'utf8');

app.get('/', (req, res) => {
    // serve static main.html file
    res.sendFile(path.join(__dirname, 'statics/main.html'));
});

// Chat Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { history } = req.body;

        if (!history || !Array.isArray(history)) {
            return res.status(400).json({ error: 'History array is required' });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: history,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION
            }
        });

        res.json({
            reply: response.text
        });
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        // res.status(500).json({ error: 'Internal server error while processing your request.' });
        res.json({ reply: 'Przepraszamy, wystąpił błąd przy przetwarzaniu Twojej wiadomości. Prosimy spróbować ponownie.' });
    }
});

app.get('/api/ping', (req, res) => {
    res.json({ message: 'Pong!' });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
