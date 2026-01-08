const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const classifyText = async (text) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
        Classify the following text into one of these categories: "Complaint", "Query", "Feedback", "Other".
        Also provide a confidence score between 0 and 1.
        
        Text: "${text}"
        
        Return the result strictly as a JSON object with keys "category" and "confidence". 
        Do not include any markdown formatting or backticks.
        Example: {"category": "Complaint", "confidence": 0.95}
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textResponse = response.text();

        // Clean up the response if it contains markdown code blocks
        const cleanedResponse = textResponse.replace(/^```json/i, '').replace(/```$/, '').trim();

        try {
            return JSON.parse(cleanedResponse);
        } catch (parseError) {
            console.error("Failed to parse AI response:", textResponse);
            // Fallback if parsing fails, or return Other with low confidence
            return { category: "Other", confidence: 0.0 };
        }

    } catch (error) {
        console.error("AI Service Error:", error);
        throw new Error("Failed to classify text");
    }
};

module.exports = {
    classifyText
};
