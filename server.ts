import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// ES Module filename/dirname helpers
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy Initialization of GoogleGenAI Client
  let aiInstance: GoogleGenAI | null = null;
  function getGeminiClient() {
    if (!aiInstance) {
      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        throw new Error('GEMINI_API_KEY environment variable is not defined.');
      }
      aiInstance = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
    return aiInstance;
  }

  // API Endpoint: Dynamic content generation proxy
  app.post('/api/gemini/generate', async (req, res) => {
    try {
      const { prompt, context, tone = 'viral' } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Missing prompt parameter.' });
      }

      // Safe fallback if key is missing/undefined (avoids server crash)
      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          text: `⚠️ **[Simulated AI Response]** (Gemini Key not configured in Settings > Secrets)\n\n"Hey connections! 🚀 Let's talk about **${prompt}**.\n\nModern sales operators understand that outbound is no longer a volume play—it's a precision play. By blending LinkedIn engagement loops, targeted whatsapp touchpoints, and verified SMTP emails, conversions scale automatically.\n\nHow is your team optimizing multi-channel outreach this quarter? Let's talk below! 👇"`,
        });
      }

      const client = getGeminiClient();

      const systemInstruction = `You are LeagenJ AI Content Architect, an elite copywriter and SaaS growth strategist. Craft engaging, highly readable, viral-style LinkedIn or twitter posts or outreach messages optimized for high CTR and CTR-boosting interactions. Use clean, spacious formatting (line breaks between every 1-2 sentences), bold headings where relevant, bullet points, and dynamic hooks. Avoid robotic jargon or generic greetings. Keep the tone '${tone}' and write around ${tone === 'story' ? '200' : tone === 'casual' ? '120' : '150'} words. Input is: "${prompt}". Additional context constraint: ${context || 'None'}.`;

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.85,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Gemini proxy error:', error);
      res.status(500).json({ error: error.message || 'Error occurred inside Gemini generation step.' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite reverse proxy loaded in development mode.');
  } else {
    // Static production paths
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production bundles statically from dist/.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LeagenJ Server boots successfully on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Server failed to start:', error);
});
