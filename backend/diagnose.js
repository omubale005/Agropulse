const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ override: true });

async function listModels() {
  try {
    const key = process.env.GEMINI_API_KEY;
    console.log(`API Key starts with: ${key ? key.substring(0, 7) : 'NULL'}`);
    const genAI = new GoogleGenerativeAI(key);
    
    // Listing models to see what is available
    console.log("Listing available models...");
    
    // Using v1 endpoint instead of v1beta might help, or listing
    // Note: The SDK doesn't expose listModels directly on the genAI object in all versions
    // But we can try to find a model that works.
    
    const possibleModels = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro-vision", "gemini-pro"];
    
    for (const modelName of possibleModels) {
      try {
        console.log(`Checking ${modelName}...`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hi");
        console.log(`✅ ${modelName} is AVAILABLE!`);
        return;
      } catch (err) {
        console.log(`❌ ${modelName} failed: ${err.message}`);
      }
    }
  } catch (error) {
    console.error("Diagnostic Error:", error);
  }
}

listModels();
