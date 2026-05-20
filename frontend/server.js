const express = require('express');
const next = require('next');
const cors = require('cors');
const multer = require('multer');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ override: true });

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const port = process.env.PORT || 3000;

app.prepare().then(() => {
  const server = express();
  
  // Middleware
  server.use(cors());
  server.use(express.json());

  // Health Check
  server.get('/api', (req, res) => res.send('Intelligence Layer Active'));

  // Supabase Setup
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  // Gemini Setup
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  // Multer Setup
  const storage = multer.memoryStorage();
  const upload = multer({ storage: storage });

  server.post('/api/detect', upload.single('image'), async (req, res) => {
    console.log('--- Incoming Detection Request ---');
    try {
      if (!req.file) {
        console.log('Error: No file found in request');
        return res.status(400).json({ error: 'No image uploaded' });
      }

      console.log(`Processing file: ${req.file.originalname} (${req.file.mimetype}, ${req.file.size} bytes)`);

      const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
      console.log('Calling Gemini AI...');

      // Prepare image for Gemini
      const imageParts = [
        {
          inlineData: {
            data: req.file.buffer.toString('base64'),
            mimeType: req.file.mimetype
          }
        }
      ];

      const prompt = `Analyze this crop/plant image. 
      1. Identify if there is a disease. 
      2. If healthy, state it is healthy.
      3. If diseased, provide:
         - Disease Name
         - Confidence (percentage)
         - Severity (High/Medium/Low)
         - Detailed Description
         - Scientific Preventive Measures (as a list)
      
      Return the response strictly in JSON format with the following keys:
      {
        "disease": "...",
        "confidence": "...",
        "severity": "...",
        "details": "...",
        "prevention": ["...", "..."]
      }`;

      const result = await model.generateContent([prompt, ...imageParts]);
      const response = await result.response;
      const text = response.text();
      
      // Parse the JSON from Gemini's response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const detectionResult = JSON.parse(jsonMatch[0]);

      // OPTIONAL: Save to Supabase (Uncomment once table is ready)
      /*
      const { data, error } = await supabase
        .from('detections')
        .insert([
          { 
            disease_name: detectionResult.disease,
            confidence: detectionResult.confidence,
            details: detectionResult.details,
            prevention: detectionResult.prevention,
            severity: detectionResult.severity
          }
        ]);
      */

      res.json(detectionResult);
    } catch (error) {
      console.error('AI Processing Error:', error);
      res.status(500).json({ error: 'Failed to analyze image' });
    }
  });

  // Next.js handles all other routes
  server.use((req, res) => {
    return handle(req, res);
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Server ready on http://localhost:${port}`);
  });
});
