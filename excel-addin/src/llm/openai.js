const fetch = require('node-fetch'); // Not needed if you're using Node.js v18+

const apiKey = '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'; // Replace with your actual API key
const endpoint = 'https://api.openai.com/v1/chat/completions';

async function getChatGPTResponse(prompt) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();

    if (data.choices && data.choices.length > 0) {
      console.log('ChatGPT:', data.choices[0].message.content.trim());
    } else {
      console.error('Unexpected API response:', JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error('Error fetching response from ChatGPT:', error);
  }
}

// Example usage
getChatGPTResponse("What's a simple way to learn JavaScript?");
