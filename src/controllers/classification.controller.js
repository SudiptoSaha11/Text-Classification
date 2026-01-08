const aiService = require('../services/ai.service');

const classify = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || typeof text !== 'string' || text.trim().length === 0) {
            return res.status(400).json({ error: 'Invalid input. Please provide a "text" string.' });
        }

        const result = await aiService.classifyText(text);

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
};

module.exports = {
    classify
};
