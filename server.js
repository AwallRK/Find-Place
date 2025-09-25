require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;


app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint to provide Google Maps API key
app.get('/api/maps-key', (req, res) => {
    // In production, add authentication or referrer checks here
    res.json({ key: process.env.GOOGLE_MAPS_API_KEY });
});

app.post('/api/find-places', async (req, res) => {
    const userPrompt = req.body.prompt;
    if (!userPrompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    try {
        const llamaResponse = await axios.post('http://localhost:11434/api/generate', {
            model: 'llama3',
            prompt: `From the following user request, extract the main search query for Google Maps. Respond ONLY with a valid JSON object like this: {"query": "search term"}. User request: "${userPrompt}"`,
            stream: false,
            format: 'json'
        });

        const llamaResult = JSON.parse(llamaResponse.data.response);
        const searchQuery = llamaResult.query;
        console.log(`Llama 3 extracted query: ${searchQuery}`);

        const googleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY;
        const placesResponse = await axios.get('https://maps.googleapis.com/maps/api/place/textsearch/json', {
            params: {
                query: searchQuery,
                key: googleMapsApiKey
            }
        });
        console.log(`result place response`, placesResponse.data.results);

        res.json(placesResponse.data.results);

    } catch (error) {
        console.error('Error processing request:', error.message);
        res.status(500).json({ error: 'Failed to process request' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
