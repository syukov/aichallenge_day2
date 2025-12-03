const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const cors = require('cors');
require('dotenv').config();
const {defaultSystemPrompt} = require('./src/systemPrompt');

const app = express();
app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

app.post('/api/chat', async (req, res) => {
    try {
        const {messages, system} = req.body;

        const requestParams = {
            model: 'claude-3-haiku-20240307',
            max_tokens: 4096,
            system: system || defaultSystemPrompt,
            messages: messages,
        };

        console.log('>>>');
        console.log('Model:', requestParams.model);
        console.log('Max Tokens:', requestParams.max_tokens);
        console.log('System Prompt:', requestParams.system.substring(0, 10) + '...[' + requestParams.system.length + ']');
        console.log('Messages:', JSON.stringify(messages, null, 2));

        const message = await anthropic.messages.create(requestParams);

        console.log('<<<<');
        console.log('ID:', message.id);
        console.log('Model:', message.model);
        console.log('Role:', message.role);
        // console.log('Content:', message.content[0].text);
        console.log('stop_reason:', message.stop_reason);
        console.log('Usage:', JSON.stringify(message.usage, null, 2));
        console.log('========================\n\n\n');

        res.json({
            content: message.content[0].text,
            id: message.id,
            model: message.model,
            role: message.role,
        });
    } catch (error) {
        console.error('\n=== Claude API Error ===');
        console.error('Error:', error.message);
        console.error('======================\n');
        res.status(500).json({error: error.message});
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
