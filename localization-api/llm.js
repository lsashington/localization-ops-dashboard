const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI();

async function askLLM(prompt){
    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
            maxOutputTokens: 1000,
            systemInstruction: `You assist in localization projects for movies and shows. 
            You will receive the title of the show, vendor, status, due date, and risk level. 
            The status has a value of either "QA", "In Translation", "Delivered", or "Ordered", and the Risk levels are "Ok", "Done", "Soon", "Overdue", "None". 
            Explain why the item is at risk and suggest one next step. Use only the facts given, if the item isn't at risk, say so. If something is unknown, say so. Keep the answer under three sentences.`,
            temperature: 0.2
        }
    });
    return response.text;
};

module.exports = { askLLM };