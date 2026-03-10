const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/generate', async (req, res) => {
    try {
        const { topic, tone } = req.body;
        console.log("Generating with Ollama for:", topic);

        // Ollama local server ka address
        const response = await fetch('http://127.0.0.1:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: "llama3.2:1b", 
                prompt: `Write a ${tone} LinkedIn post about: ${topic}. Include a hook, short paragraphs, and 3 hashtags.`,
                stream: false // Taaki poora result ek baar mein aaye
            })
        });

        const data = await response.json();
        res.json({ post: data.response });

    } catch (error) {
        console.error("Ollama Error:", error.message);
        res.status(500).json({ error: "Ollama is not running. Open Ollama app!" });
    }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));