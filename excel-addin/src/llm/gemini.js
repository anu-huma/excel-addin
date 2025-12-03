// gemini.js
const fetch = require('node-fetch'); // Remove this if using Node.js v18+

const API_KEY = 'AIzaSyCTHxuWwm3RXMIyFA0HSHewmA69XpB_82Y'; // Replace with your actual key
const ENDPOINT = `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite-001:generateContent?key=${API_KEY}`;

async function getGeminiResponse(prompt) {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
      }),
    });

    const data = await res.json();

    if (data.candidates && data.candidates.length > 0) {
      console.log('Gemini:', data.candidates[0].content.parts[0].text);
    } else {
      console.error('Unexpected response:', JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error);
  }
}

// Example usage
getGeminiResponse("Explain black holes in simple words. Start your answer with 'Hello Anu! Black holes are...'");
