const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ override: true });

async function listAllModels() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // In some versions, listModels is available on the genAI object or via a different sub-property
    // However, the simplest way is to fetch from the endpoint directly if possible or check docs.
    // Let's use the SDK's internal method if we can find it, or just a known good model.
    
    console.log("Attempting to list models using the SDK...");
    // The SDK version 0.24.x might have a different way.
    // Let's try to get a model and see if we can call a method on it.
    
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Listing Error:", error);
  }
}

listAllModels();
