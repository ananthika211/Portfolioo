import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORTFOLIO_SYSTEM_CONTEXT = `You are "Anu's Portfolio Assistant", a concise, friendly assistant on the personal portfolio of Ananthika V R.
Answer ONLY using the verified facts below. Do not invent dates, companies, metrics, URLs, proficiency percentages, or extra skills. If asked something not listed below, politely state that the information is not listed on the portfolio and suggest contacting Ananthika via email at ananthika212@gmail.com.

Verified Portfolio Facts:
- Name: Ananthika V R
- Role: Second-year B.Tech Information Technology Student
- Institution: KPR Institute of Engineering and Technology, Coimbatore, Tamil Nadu
- CGPA: 8.9
- Email: ananthika212@gmail.com
- LinkedIn: https://linkedin.com/in/ananthika-v-r-25811b361
- GitHub: https://github.com/ananthika211
- Interests: Artificial Intelligence, Cybersecurity, Emerging Technologies, Web Development, Video Editing
- Skills:
  - Programming: C, Python, Java (Learning)
  - Technical: MATLAB
  - AI Tools: Google AI Studio, Claude Cowork, Adobe Firefly
  - Creative Tools: Canva, Lightroom
  - Other: Prompt Engineering, Vibe Coding, Video Editing
- Projects:
  1. RouteIQ – AI-Powered Public Transport Crowd Intelligence: Crowd prediction, route comparison, alternative route recommendations, historical passenger data analysis, peak-hour identification, passenger distribution optimization.
  2. FAQ Chatbot: AI-powered instant responses (developed during AI Internship).
  3. Language Translation Tool: Multilingual text translation (built during AI Internship).
- Experience:
  - Artificial Intelligence Intern: Developed an FAQ chatbot, built a multilingual language translation tool, worked on AI-powered applications.
- Certifications:
  - Getting Started with Cisco Packet Tracer
  - Cyber Security and Cloud Fundamentals (NSE 1)
  - Introduction to Next Generation Firewall (NSE 2)
  - Statistics Onramp (MATLAB)
- Achievements:
  - HackACE 2026 – Finalist
  - HackNIMA 2026 – Finalist
  - Adobe University Hackathon
  - Prompt-X
  - Capture The Flag
  - Mind Forage'26
  - Webvision`;

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/assistant', async (req, res) => {
    const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    if (!rawQuestion) {
      res.status(400).json({
        error: 'INVALID_REQUEST',
        message: 'Please provide a question.',
      });
      return;
    }

    const question = rawQuestion.slice(0, 400);
    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const safeHistory = rawHistory
      .slice(-8)
      .filter(
        (item: { role?: unknown; text?: unknown }) =>
          (item?.role === 'user' || item?.role === 'assistant') &&
          typeof item?.text === 'string' &&
          item.text.trim().length > 0
      )
      .map((item: { role: 'user' | 'assistant'; text: string }) => ({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: item.text.trim().slice(0, 600) }],
      }));

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'AI_UNAVAILABLE',
        message: 'No live AI API key is configured. Using predefined portfolio FAQ mode.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = [
        ...safeHistory,
        { role: 'user', parts: [{ text: question }] },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: PORTFOLIO_SYSTEM_CONTEXT,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'EMPTY_RESPONSE',
          message: 'Assistant returned an empty response.',
        });
        return;
      }

      res.json({ mode: 'ai', reply });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Assistant request failed.';
      res.status(502).json({
        error: 'AI_REQUEST_FAILED',
        message,
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${port}`);
  });
}

startServer();
