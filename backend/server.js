// server.js
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON bodies

// Define the proxy endpoint
app.post('/api/sentiment', async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: 'Text is required' });
    }

    try {
        // Forward the request to the Python ML service
        const pythonApiUrl = 'http://127.0.0.1:8000/analyze';
        const response = await axios.post(pythonApiUrl, { text });

        // Send the result back to the frontend
        res.json(response.data);
    } catch (error) {
        console.error('Error contacting Python service:', error.message);
        res.status(500).json({ error: 'Failed to analyze sentiment' });
    }
});

app.listen(PORT, () => {
    console.log(`Node.js server running on http://localhost:${PORT}`);
});